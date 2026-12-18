/* =========================================================================
   core.js  -  loaded BEFORE script.js

   1. The cipher (freeThem)
   2. AO3 link parsing
   3. Fetching a page through CORS proxies, with fallbacks + retries
   4. Pulling the story out of the page with a real HTML parser (formatting
      is kept; only the text is encrypted)
   5. Google Drive audio helpers
   ========================================================================= */


/* ---------- 0. Settings you may want to change ---------------------------- */

// Optional: your own proxy (see worker/ao3-proxy.js). Leave "" to skip it.
// Example: "https://ao3-proxy.YOURNAME.workers.dev/"
var CUSTOM_PROXY = "";

// Public proxies, tried in order. If one is down/rate limited the next is used.
var PROXIES = [
  function(u) { return "https://api.codetabs.com/v1/proxy?quest=" + u; },
  function(u) { return "https://api.allorigins.win/raw?url=" + encodeURIComponent(u); },
  function(u) { return "https://corsproxy.io/?url=" + encodeURIComponent(u); }
];
if (CUSTOM_PROXY) {
  PROXIES.unshift(function(u) { return CUSTOM_PROXY + "?url=" + encodeURIComponent(u); });
}

var FETCH_TIMEOUT_MS = 15000;
var RETRY_ROUNDS = 2; // extra passes over every proxy after the first one

// Ways to ask Google Drive for the same file. The first is the share-link format
// you asked for; if a browser can't play it (it is a web page, not a media
// file) or Google throttles it, the next one is tried automatically.
var DRIVE_VARIANTS = [
  function(id) { return "https://drive.google.com/file/d/" + id + "/view?usp=share_link"; },
  function(id) { return "https://docs.google.com/uc?export=open&id=" + id; },
  function(id) { return "https://drive.usercontent.google.com/download?id=" + id + "&export=download"; },
  function(id) { return "https://drive.google.com/uc?export=download&id=" + id; }
];

// Last-resort tracks hosted with the site itself (always available).
var LOCAL_TRACKS = ["key.mp3", "AsAboveSoBelow.mp3", "WindiestOcean.mp3"];


/* ---------- 1. Cipher ------------------------------------------------------
   Same substitution as before (letters <-> symbols, output upper-case), but:
   - it is built once, instead of rebuilding arrays for every call
   - curly quotes, dashes, ellipses and accented letters (é -> e) are converted to plain
     equivalents first, so they are encrypted too instead of silently vanishing
   - anything it still doesn't know (emoji, other alphabets) passes through
     unchanged instead of being deleted                                      */

var alpha$one = ["+", "[", "{", "]", "}", "\\", "|", ";", ":", "'", '"', ",", ".", "=", "_", "-", ")", "(", "*", "&", "^", "%", "$", "#", "@", "!", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "?", "/", "þ", "î", "ĉ", "ǩ", "ľ", "ê", "ď", "ȓ", "ŝ", "ô", "~", "\n"];
var alpha$two = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "+", "[", "{", "]", "}", "\\", "|", ";", ":", "'", '"', ",", ".", "=", "_", "-", ")", "(", "*", "&", "^", "%", "$", "#", "@", "!", " ", "?", "/", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "~", "\n"];

var CIPHER_MAP = (function() {
  var map = {};
  // Exactly the old rule: look the (lower-cased) character up in alpha$one first,
  // and if it isn't there, in alpha$two.
  var chars = alpha$one.concat(alpha$two);
  for (var i = 0; i < chars.length; i++) {
    var c = chars[i].toLocaleLowerCase();
    if (c in map) continue;
    var a = alpha$one.indexOf(c);
    if (a !== -1) {
      map[c] = alpha$two[a];
    } else {
      var b = alpha$two.indexOf(c);
      if (b !== -1) map[c] = alpha$one[b];
    }
  }
  return map;
})();

function normalizeForCipher(s) {
  return String(s)
    .replace(/[\u2018\u2019\u201A\u201B\u2032\u00B4`]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F\u2033]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[\u00A0\u2000-\u200A\u202F\u205F\u3000\t\r\f]/g, " ")
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, "");
}

// e -> e, é -> e (but the cipher's own special characters, like ê, are left alone)
function baseLetter(ch) {
  return ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function freeThem(f) {
  var chars = Array.from(normalizeForCipher(f));
  var out = "";
  for (var i = 0; i < chars.length; i++) {
    var c = chars[i].toLocaleLowerCase();
    if (!(c in CIPHER_MAP)) {
      var base = baseLetter(c);
      if (base in CIPHER_MAP) c = base;
    }
    out += (c in CIPHER_MAP) ? CIPHER_MAP[c] : chars[i];
  }
  return out.toUpperCase();
}


/* ---------- 2. Links ------------------------------------------------------- */

// Accepts any of the link styles you have used (with or without ?view_adult...,
// with or without /chapters/..., ao3 mirrors, or just the work number).
function parseAo3Link(str) {
  if (str === null || str === undefined) return null;
  str = String(str).trim();
  if (/^\d+$/.test(str)) return { work: str, chapter: "" };
  var m = str.match(/works\/?(\d+)(?:\/chapters\/(\d+))?/);
  if (!m) return null;
  return { work: m[1], chapter: m[2] || "" };
}

function canonicalUrl(ref) {
  return "https://archiveofourown.org/works/" + ref.work +
    (ref.chapter ? "/chapters/" + ref.chapter : "") + "?view_adult=true";
}


/* ---------- 3. Fetching ---------------------------------------------------- */

var htmlCache = {};
var currentWork = ""; // work id of the story on screen
var lastGoodProxy = 0;
var loadToken = 0;

function showStatus(msg, isError) {
  var el = document.getElementById("status");
  if (!el) {
    el = document.createElement("div");
    el.id = "status";
    var demo = document.getElementById("demo");
    demo.parentNode.insertBefore(el, demo);
  }
  el.textContent = msg || "";
  el.className = isError ? "error" : "";
}

function delay(ms) {
  return new Promise(function(r) { setTimeout(r, ms); });
}

function looksLikeWork(text) {
  return /id="workskin"|id="chapters"|id="work"|class="userstuff/.test(text);
}

function classifyResponse(text) {
  if (looksLikeWork(text)) return null;
  var e;
  if (/only available to registered users|This work is only available/i.test(text)) {
    e = new Error("This work is restricted to logged-in AO3 users, so it can't be loaded here. Save the page from your own logged-in browser and use the upload button instead.");
    e.fatal = true;
    return e;
  }
  if (/<title>[^<]*(Error 404|Page Not Found)|couldn't find the page|does not exist/i.test(text)) {
    e = new Error("AO3 says that work or chapter doesn't exist. Check the link.");
    e.fatal = true;
    return e;
  }
  if (/Retry later|too many requests|rate limit/i.test(text)) {
    e = new Error("AO3 is rate limiting requests right now.");
    e.slow = true;
    return e;
  }
  if (/adult content/i.test(text)) {
    return new Error("AO3 showed its adult-content notice instead of the story.");
  }
  return new Error("The proxy returned something that isn't an AO3 story page.");
}

function fetchVia(makeUrl, url) {
  var ctl = (typeof AbortController !== "undefined") ? new AbortController() : null;
  var timer = ctl ? setTimeout(function() { ctl.abort(); }, FETCH_TIMEOUT_MS) : null;
  return fetch(makeUrl(url), ctl ? { signal: ctl.signal } : {})
    .then(function(res) {
      return res.text().then(function(text) {
        if (timer) clearTimeout(timer);
        var bad = classifyResponse(text);
        if (!bad) return text;
        if (!res.ok && !bad.fatal) bad.message += " (HTTP " + res.status + ")";
        throw bad;
      });
    })
    .catch(function(err) {
      if (timer) clearTimeout(timer);
      if (err && err.name === "AbortError") err = new Error("Timed out.");
      throw err;
    });
}

function fetchHtml(url) {
  if (htmlCache[url]) return Promise.resolve(htmlCache[url]);
  var order = [];
  for (var i = 0; i < PROXIES.length; i++) order.push((lastGoodProxy + i) % PROXIES.length);
  var round = 0;
  var sawSlow = false;

  function pass() {
    var errors = [];
    var chain = order.reduce(function(p, idx) {
      return p.then(function(found) {
        if (found) return found;
        return fetchVia(PROXIES[idx], url).then(function(html) {
          lastGoodProxy = idx;
          return html;
        }, function(e) {
          if (e && e.fatal) throw e;
          if (e && e.slow) sawSlow = true;
          errors.push(e && e.message ? e.message : String(e));
          return null;
        });
      });
    }, Promise.resolve(null));

    return chain.then(function(html) {
      if (html) {
        htmlCache[url] = html;
        return html;
      }
      if (round < RETRY_ROUNDS) {
        round++;
        return delay((sawSlow ? 4000 : 1500) * round).then(pass);
      }
      throw new Error("Couldn't load that page from any proxy. Last problem: " +
        (errors[errors.length - 1] || "unknown") + " Try again in a minute.");
    });
  }
  return pass();
}


/* ---------- 4. Extracting + encrypting the story ---------------------------- */

var DROP_TAGS = { script: 1, style: 1, iframe: 1, object: 1, embed: 1, link: 1, meta: 1, form: 1, input: 1, button: 1, select: 1, textarea: 1, noscript: 1, template: 1, svg: 1, canvas: 1, audio: 1, video: 1, img: 1, picture: 1, source: 1, base: 1 };
var KEEP_ATTRS = { a: ["href"], td: ["colspan", "rowspan"], th: ["colspan", "rowspan"], ol: ["start"], li: ["value"] };
var BLOCK = { ADDRESS: 1, BLOCKQUOTE: 1, CENTER: 1, DD: 1, DIV: 1, DL: 1, DT: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, HR: 1, LI: 1, OL: 1, P: 1, PRE: 1, TABLE: 1, TBODY: 1, TD: 1, TFOOT: 1, TH: 1, THEAD: 1, TR: 1, UL: 1 };

function isBlock(node) {
  return !!node && node.nodeType === 1 && BLOCK[node.tagName] === 1;
}

// Remove anything that could run code or load remote stuff, but keep every
// formatting tag (em, strong, u, s, blockquote, hr, br, lists, tables, ...).
function cleanNode(node) {
  var kids = Array.prototype.slice.call(node.childNodes);
  kids.forEach(function(c) {
    if (c.nodeType === 8) { node.removeChild(c); return; } // comment
    if (c.nodeType !== 1) return;
    var tag = c.tagName.toLowerCase();
    if (DROP_TAGS[tag]) { node.removeChild(c); return; }

    var cls = c.getAttribute("class") || "";
    var style = c.getAttribute("style") || "";
    var align = (c.getAttribute("align") || "").toLowerCase();
    var where = "";
    if (tag === "center" || align === "center" || /(^|\s)center(ed)?(\s|$)/i.test(cls) || /text-align:\s*center/i.test(style)) where = "center";
    else if (align === "right" || /(^|\s)right(\s|$)/i.test(cls) || /text-align:\s*right/i.test(style)) where = "right";

    var keep = KEEP_ATTRS[tag] || [];
    Array.prototype.slice.call(c.attributes).forEach(function(a) {
      if (keep.indexOf(a.name) === -1) c.removeAttribute(a.name);
    });
    if (where) c.setAttribute("data-align", where);

    if (tag === "a") {
      var safe = "";
      try {
        var u = new URL(c.getAttribute("href") || "", "https://archiveofourown.org");
        if (u.protocol === "http:" || u.protocol === "https:") safe = u.href;
      } catch (e) { /* ignore */ }
      if (safe) {
        c.setAttribute("href", safe);
        c.setAttribute("target", "_blank");
        c.setAttribute("rel", "noopener noreferrer");
      } else {
        c.removeAttribute("href");
      }
    }
    cleanNode(c);
  });
}

function inPre(node) {
  for (var n = node.parentNode; n && n.nodeType === 1; n = n.parentNode) {
    if (n.tagName === "PRE") return true;
  }
  return false;
}

// Collapse the source's line breaks / indentation into normal HTML whitespace,
// drop whitespace-only gaps between blocks, then encrypt every text node.
function encryptTree(root) {
  var walker = root.ownerDocument.createTreeWalker(root, 4, null);
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(function(t) {
    var s = t.nodeValue;
    if (!inPre(t)) {
      s = s.replace(/[ \t\r\n\f\u00A0]+/g, " ");
      var prev = t.previousSibling, next = t.nextSibling;
      var parentIsBlock = isBlock(t.parentNode) || t.parentNode === root;
      var startsLine = (!prev && parentIsBlock) || !!(prev && (prev.nodeName === "BR" || isBlock(prev)));
      var endsLine = (!next && parentIsBlock) || !!(next && (next.nodeName === "BR" || isBlock(next)));
      if (startsLine) s = s.replace(/^ /, "");
      if (endsLine) s = s.replace(/ $/, "");
      if (s === "") { t.parentNode.removeChild(t); return; }
    }
    t.nodeValue = freeThem(s);
  });
  return root;
}

// Returns { root, title, chapters:[{value,label,selected}], work, chapter }
function extractWork(html) {
  var doc = new DOMParser().parseFromString(html, "text/html");
  var info = { root: null, title: doc.title || "", chapters: [], work: "", chapter: "" };

  // Where is the story text?  AO3 puts a heading with id="work" at the start
  // of the text container; everything after it is the story.
  var story = doc.createElement("div");
  story.id = "story";
  var marker = doc.getElementById("work");
  var container = null, startAfter = null;
  if (marker && marker.parentNode) {
    container = marker.parentNode;
    startAfter = marker;
  } else {
    container = doc.querySelector("#chapters .userstuff") ||
      doc.querySelector("#workskin .userstuff.module") ||
      doc.querySelector("#chapters") ||
      doc.querySelector("div.userstuff");
  }
  if (container) {
    var copy = container.cloneNode(true);
    if (startAfter) {
      // drop the heading and anything that came before it
      var kids = Array.prototype.slice.call(copy.childNodes);
      var seen = false;
      kids.forEach(function(k) {
        if (!seen) {
          if (k.nodeType === 1 && k.id === "work") seen = true;
          copy.removeChild(k);
        }
      });
    }
    while (copy.firstChild) story.appendChild(copy.firstChild);
  }
  cleanNode(story);
  if (story.textContent.trim() !== "") info.root = encryptTree(story);

  // Chapter list
  var sel = doc.getElementById("selected_id");
  if (sel) {
    Array.prototype.forEach.call(sel.querySelectorAll("option"), function(o) {
      info.chapters.push({ value: o.getAttribute("value") || "", label: o.textContent.trim(), selected: o.hasAttribute("selected") });
      if (o.hasAttribute("selected")) info.chapter = o.getAttribute("value") || "";
    });
  }

  // Work id (the "Share" link is the most reliable spot)
  var m = html.match(/\/works\/(\d+)\/share/) ||
    html.match(/rel="canonical"[^>]*\/works\/(\d+)/) ||
    html.match(/\/works\/(\d+)\/(?:navigate|bookmarks|kudos)/) ||
    html.match(/\/works\/(\d+)/);
  if (m) info.work = m[1];
  return info;
}

var FONT_TAGS = ["p", "em", "strong", "b", "i"];

function renderWork(info, ref) {
  if (!info.root) {
    showStatus("Couldn't find any story text on that page. (Locked works and some very new pages can't be read this way.)", true);
    return false;
  }
  var demo = document.getElementById("demo");
  demo.innerHTML = "";
  demo.appendChild(info.root);
  document.title = freeThem(info.title || "AO3");

  // Chapter drop-down
  var test = document.getElementById("test");
  if (info.chapters.length > 0) {
    test.innerHTML = "";
    info.chapters.forEach(function(c) {
      var o = document.createElement("option");
      o.value = c.value;
      o.textContent = freeThem(c.label);
      if (c.selected) o.selected = true;
      test.appendChild(o);
    });
    test.style.display = "";
  } else {
    test.style.display = "none";
  }

  // Remember which work/chapter this is (neg() and reload use it)
  var work = info.work || (ref && ref.work) || "";
  var chapter = (ref && ref.chapter) || info.chapter || ""; // what you asked for wins
  if (work) {
    currentWork = work;
    setCookie("origlink", shower([work, chapter]));
  }
  if (chapter) {
    for (var k = 0; k < test.options.length; k++) {
      if (test.options[k].value === chapter) test.selectedIndex = k;
    }
  }

  // Font settings
  var fs = getCookie("fs");
  FONT_TAGS.forEach(function(t) { fontAttribute(t, fs); });
  var ws = getCookie("ws");
  demo.setAttribute("style", fs + (ws ? " word-spacing: " + ws + "px;" : ""));

  // Bookmark (index among everything inside #demo, same as first() saves)
  var bm = parseInt(getCookie("bm"), 10);
  var all = demo.querySelectorAll("*");
  if (bm >= 0 && bm < all.length) {
    all[bm].id = "bookmark";
    document.getElementById("hm").innerText = String(all[bm]);
    scrollIntoView("#bookmark");
  } else {
    window.scrollTo(0, 0);
  }
  showStatus("");
  return true;
}

// Called by the upload button (a saved AO3 page).
function doit(html) {
  var info = extractWork(html);
  return renderWork(info, null);
}

// Called for links: reading list, chapter drop-down, startup, giant().
function loadStory(link) {
  var ref = (typeof link === "string") ? parseAo3Link(link) : link;
  if (!ref) {
    showStatus("That doesn't look like an AO3 work link.", true);
    return Promise.resolve(false);
  }
  var mine = ++loadToken;
  cow = false;
  showStatus("Loading...");
  return fetchHtml(canonicalUrl(ref)).then(function(html) {
    if (mine !== loadToken) return false; // a newer request replaced this one
    return renderWork(extractWork(html), ref);
  }).catch(function(err) {
    if (mine !== loadToken) return false;
    showStatus(err && err.message ? err.message : "Couldn't load the story.", true);
    return false;
  });
}


/* ---------- 5. Google Drive audio ------------------------------------------ */

function driveIdFromUrl(src) {
  var m = String(src).match(/[?&]id=([\w-]{10,})/) || String(src).match(/\/d\/([\w-]{10,})/);
  return m ? m[1] : "";
}

function driveUrl(id) {
  return DRIVE_VARIANTS[0](id);
}

// A saved url from before (docs.google.com/uc?...) becomes the new format.
function upgradeAudioUrl(src) {
  var id = driveIdFromUrl(src);
  return (id && driveVariantOf(src) === 1) ? driveUrl(id) : src;
}

// Which DRIVE_VARIANTS entry produced this url? (-1 = none)
function driveVariantOf(src) {
  var id = driveIdFromUrl(src);
  if (!id) return -1;
  for (var i = 0; i < DRIVE_VARIANTS.length; i++) {
    if (String(src).indexOf(DRIVE_VARIANTS[i](id)) === 0) return i;
  }
  return -1;
}


// Work id for the story on screen (falls back to the saved link).
function currentWorkId() {
  if (currentWork) return currentWork;
  var ref = parseAo3Link(getCookie("origlink"));
  return ref ? ref.work : "";
}
