//window.open("https://www.fanfiction.net/s/7982622/2/Hinata-s-Problem", "Why?", "width=800,height=600,scrollbars=yes,resizable=yes");

//https://drive.google.com/file/d/10OwRRe88RW0yTYGWfUWUk8XH5Urq0cmh/view?usp=sharing
//https://drive.google.com/file/d/1g4UOY2b_O-fEzy7l8NeuSlOM3rQRHNjL/view?usp=share_link
//https://drive.google.com/file/d/1g4UOY2b_O-fEzy7l8NeuSlOM3rQRHNjL/view?usp=sharing

//window.close("Why?");

//https://youtu.be/uOCvpB8nNOM

//setInterval("console.clear();", 2000);

function download(filename, text) {
  var element = document.createElement('a');
  document.body.appendChild(element);
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
  element.setAttribute('download', filename);

  element.style.display = 'none';
  document.body.appendChild(element);

  element.click();

  document.body.removeChild(element);
}

function merica() {
  var cname = prompt("Please enter the name of the cookie you want to download.", "currenturl");
  //console.clear();
  switch (cname) {
    case "":
      //console.clear();
      //console.error(`cname is an empty string.    ${getCookie(1)}`);
      document.getElementById("AH").innerText = decodeURIComponent(document.cookie);
      var list = getCookie(1);
      download(list[0], list[1]);
      break;
    case ">|<":
      //var all = document.cookie.split(";");
      var all = (document.cookie === "") ? "null" : document.cookie.split(";");
      switch (typeof all) {
        case "string":
          var me = Object.keys(localStorage);
          me.forEach(function(value, index) {
            if (value.includes("eruda") === true) {
              null;
            } else {
              localStorage.removeItem(value);
            }
            //console.log(value);
          });
          me = Object.keys(sessionStorage);
          me.forEach(function(value, index) {
            sessionStorage.removeItem(value);
          });
          break;
        default:
          var all = (document.cookie === "") ? "null" : document.cookie.split(";");
          switch (typeof all) {
            case "string":
              var me = Object.keys(localStorage);
              me.forEach(function(value, index) {
                if (value.includes("eruda") === true) {
                  null;
                } else {
                  localStorage.removeItem(value);
                }
              });
              me = Object.keys(sessionStorage);
              document.getElementById("AH").innerText = " ";
              me.forEach(function(value, index) {
                document.getElementById("AH").innerText += `   ${value}`;
                console.log(value);
              });
              break;
          }
          //alert(all);
          break;
      }
      //console.clear();
      //console.log(typeof all);
      //alert(`The type of all is ${typeof all} and all is ${all}`);
      break;
    case null:
      return;
    default:
      console.log("This is where we search for the cookie.");
      break;
  }
  //console.clear();
  //console.log(typeof 1);
}

function mouse(event) {
  //console.log(Math.round((event.x + event.y) / 2));
  //Here, TO-DO
  var box = document.getElementById("AH");
  var offsetWidth = box.clientWidth;
  var offsetHeight = box.clientHeight;
  box.style.left = `${event.x - Math.round(offsetWidth / 2)}px`;
  box.style.top = `${event.y - Math.round(offsetHeight / 2)}px`;
  //console.log(offsetHeight);
  console.log(document.getElementsByTagName("link"));
}

var eins = "https://archiveofourown.org/works/41675589";
var zwei = "https://archiveofourown.org/works/16186436/chapters/37824113?view_adult=true.html";
var drei = "https://archiveofourown.org/works/41675589?view_adult=true.html";
var vier = "https://archiveofourown.org/works/45360106/chapters/114123340?view_adult=true.html";

var wonly = ["41675589", ""];
var wundch = ["16186436", "37824113"];
var bot = [eins, zwei, drei, vier];


//var somee = setInterval("cheeburbur(bot[Math.round(Math.random() * bot.length)]);", 1000);

setTimeout("cheeburbur(bot[3]);", 5000);
setTimeout(`broadcastMessage("NULL", "${getCookie('origlink')}");`, 6000);

function cheeburbur(value) {
  try {
    //console.clear();
    //console.log(value);
    var vum = value.split("/");
    var eh = [vum[vum.indexOf("works") + 1], vum[vum.indexOf("chapters") + 1]];
    if (eh[1].includes("?") === true) {
      //console.log("A");
      eh[1] = eh[1].split("?")[0];
    } else if (eh[1].includes("https:") === true) {
      //console.log("AA");
      eh[1] = "";
      if (eh[0].includes("?") === true) {
        //console.log("AAA");
        eh[0] = eh[0].split("?")[0];
      } else {
        //console.log("AAAA");
        null;
      }
    } else {
      //console.log("AAAAA");
      if (eh[0].includes("?") === true) {
        //console.log("AAAAAA");
        //console.log(eh[0].split("?")[0]);
        null;
      } else {
        //console.log("AAAAAAA");
        null;
      }
    }
    //console.error(eh);
    return eh;
  } catch (error) {
    console.log(error);
    console.log(value);
  }
  /*
  console.clear();
  var vum = value.split("/");
  var vim = value.split("?");
  var eh$ = [vum[vum.indexOf("works") + 1], vim[0].split("/")[vim[0].split("/").length - 1]];
  console.log(vum[vum.indexOf("works") + 1]);
  console.log(vim[0].split("/")[vim[0].split("/").length - 1]);
  console.log(`eh[0]: ${eh$[0]}   eh[1]: ${eh$[1]}`);
  console.log(eh$[0] === eh$[1]);
  */
}

function broadcastMessage(channelname, message) {
  var channel = new BroadcastChannel(channelname);
  channel.postMessage(message);
  //console.log(channelname + "     " + message);
}

var frfr = new BroadcastChannel("NULL");
frfr.onmessage = function(event) {
  console.log(`Channel NULL Message: ${event.data}`);
}

var sut = new BroadcastChannel("setCookie");
sut.onmessage = function(event) {
  var name = event.data.split("||>||");
  //document.getElementById("giant").innerText = `setCookie broadcastChannel cname: ${name[0]}     value: ${name[1]}`;
  localStorage.setItem(name[0], name[1]);
  sessionStorage.setItem(name[0], name[1]);
  document.cookie = `${name[0]}=${encodeURIComponent(name[1])}`;
};

var gut = new BroadcastChannel("getCookie");
gut.onmessage = function(event) {
  //document.getElementById("giant").style.backgroundColor = "red";
  //document.getElementById("AH").innerText = event.data;
  //console.clear();
  //console.error(event.data + "   " + new Date().toLocaleTimeString());
  console.log(event.data);
};

var alpha$input;
var alpha$array;
var cipher$text = new Array();
var gu;
var gg;
var gt;
var gi;




var cipher$num = new Array();
var alpha$num;
var alpha$array$num;



var x;
var cow = false;

//adds event listener to the file uploader button
document.querySelector("#upload-button").addEventListener("click", () => {
  //clicks on the file input
  cow = true;
  document.querySelector("#hidden-upload").click();
});

//adds event listener on the hidden file input to listen for any changes
document.querySelector("#hidden-upload").addEventListener("change", (event) => {
  //gets the file name
  document.querySelector("#upload-name").value = event.target.files[0].name;
  var reader = new FileReader();
  reader.onload = function(progressEvent) {
    var yikes = this.result;
    //x = this.result;
    var crossed = "Works";
    if (crossed === "Works") {
      doit(yikes);
    } else if (crossed === "Search") {
      dont(yikes);
    } else {
      console.error("Neither???");
    }
    //Make a variable to check whether or not the user is searching.
    //doit(x);
  };
  reader.readAsText(event.target.files[0]);
});

function dont(data) {
  var one = data.indexOf("<!--main content-->");
  var two = data.indexOf("<!--/main-->");
  var three = data.slice(one, two);

  document.getElementById("demo").innerHTML = three;
  slavery();
}

function slavery() {
  var trim = document.getElementById("demo").children;
  for (let r = 0; r < trim.length; r++) {
    if (trim[r].tagName === "SCRIPT") {
      null;
    } else {
      soundproof(trim[r]);
    }
  }
}

var gun = 0;

function soundproof(r) {
  var tumtum = r.children.length;
  if (tumtum > 0) {
    console.log(r.children);
  } else {
    null;
  }
  /*
  for(let u = 0; u < tumtum; u++) {
    console.log(r.children[tumtum]);
  }
  */
  //console.log(tumtum[gun]);
}

/*<!--/chapter--><!--chapter content-->*/
var doing = ["<!--main content-->", "<!--/main-->"];
var it = ["<!--chapter content-->", "<!--/chapter-->"];
var done = [doing, it];
var type = 0;




/*
function textNodesUnder(node){
  var all = [];
  for(node = node.firstChild; node; node = node.nextSibling) {
    if(node.nodeType === 3) {
      all.push(node);
    } else {
      all = all.concat(textNodesUnder(node));
    }
  }
  return all;
}
*/




// Rebuild the link under the title from the selected chapter id.
// ?view_adult=true skips AO3's adult-content notice.
function updateChapterLink() {
  var sel = document.getElementById("test");
  var work = currentWorkId();
  var x = String(sel.value);
  if (!work || !/^\d+$/.test(x)) return false;
  setCookie("origlink", shower([work, x]));
  return true;
}

function neg(x) {
  if (!updateChapterLink()) return;
  loadStory({ work: currentWorkId(), chapter: String(x) });
}

// Keep the link in step with the drop-down however it is used
// (opening it, clicking, arrow keys, picking an option).
["input", "change", "click", "focus", "keyup"].forEach(function(evt) {
  document.getElementById("test").addEventListener(evt, updateChapterLink);
});

//console.log(gemt(bot[Math.round(Math.random() * (bot.length - 1))]));

function gemt(link) {
  var ref = parseAo3Link(link);
  return ref ? shower([ref.work, ref.chapter]) : "";
}

function rl(x) {
  loadStory(x);
}
//var gf = true;
//var km = flipflop(gf, "1", "0");


function flipflop(variable, t, f) {
  //flip(variable, t, f);
  if (variable === t) {
    return variable = f;
  } else if (variable === f) {
    return variable = t;
  } else {
    var pick = Math.round(Math.random());
    if (pick === 0) {
      return variable = f;
    } else {
      return variable = t;
    }
  }
}

//var ddd = flip(gf, true, false);
//var yxz = flip(gf, true, false);
//console.log(yxz);
//var jjk = setInterval("gf = flip(gf, true, false);", 1000);
//var tio = setInterval("console.log(gf);", 100);

function flip(variable, t, f) {
  switch (variable) {
    case t:
      return f;
    case f:
      return t;
    default:
      return t;
  }
}

var linky = getCookie("origlink");
var tryMe;

if (!parseAo3Link(linky)) {
  tryMe = prompt("Please insert the first chapter of the work you want to read. Ex: ", "https://archiveofourown.org/works/16186436/chapters/37824113?view_adult=true.html");
  if (parseAo3Link(tryMe)) {
    setCookie("origlink", gemt(tryMe));
    loadStory(tryMe);
  }
} else {
  loadStory(linky);
}

var curl = getCookie("cu");

switch (curl) {
  case "":
    curl = setCookie("cu", document.getElementById("output").src);
    break;
  default:
    document.getElementById("output").setAttribute("src", upgradeAudioUrl(getCookie("cu")));
    break;
}

/*
var parts = [
  new Blob(['If you are reading this, then please help me!'], {type: 'text/plain'}),
  " I can't stand being in here anymore..."
];

var two = [new Blob(["Why me?"], {type: "text/plain"}), "Hallo?"];

var em = [new Blob([whynow(false, "https://cipherexperiment.philipkeesee.repl.co/key.mp3")], {type: "audio/mp3"})];

console.log(em[0].type);

// Construct a file
var file = new File(em, Math.round(Math.random() * 100) + '.mp3', {
    lastModified: new Date(0), // optional - default = now
    type: "overide/mimetype"
});

var element = document.createElement("a");
element.href = URL.createObjectURL(file);
element.download = file.name;
element.innerText = "Download";
document.getElementById("demo").appendChild(element);

//getty("https://cipherexperiment.philipkeesee.repl.co/Sunburn.mp3");
*/

function getty(url) {
  /*
  var xhr = new XMLHttpRequest();
  xhr.open('GET', url, true);
  xhr.responseType = 'blob';
  xhr.onload = function() {
    var runner = new FileReader();
    runner.readAsDataURL(xhr.response);
    runner.onload = function(e) {
      var hhh = document.getElementsByTagName("a")[1];
      var content$blob = e.target.result.toString().split("text/xml").join("text/plain");
      var juny = new File([content$blob], Math.round(Math.random() * 100) + ".txt", {lastModified: new Date(0), type: "text/plain"});
      hhh.href = URL.createObjectURL(juny);
      hhh.download = juny.name;
    };
  };
  xhr.send();
  */
  var hhh = document.getElementsByTagName("a")[1];
  var yyy = [new Blob([whynow(false, url)], { type: "audio/mp3" })];
  var hunny = new File(yyy, Math.round(Math.random() * 100) + ".mp3", { lastModified: new Date(0), type: "overide/mimetype" });
  hhh.href = URL.createObjectURL(hunny);
  hhh.download = hunny.name;
}


/*
var get = new XMLHttpRequest();
  get.open('GET', audio$url, true);
  get.responseType = 'blob';
*/








//Okay, it should get each element and do a check that reiterates to see if something has children and if they have children.

function hasChildren(item) {
  var chil = item.children;
  return chil;
}

function up(element) {
  return freeThem(element);
}



//Looked for the Id story content on fanfiction.com




//console.log(showed(wonly[0], wonly[1]));
//console.log(showed(wundch[0], wundch[1]));

function shower(value) {
  var base = "https://archiveofourown.org/works/";
  var chpbase = "/chapters/";
  var closer = "?view_adult=true.html";
  var a = document.getElementById("link");
  if (value[1] === "") {
    a.href = base + value[0] + closer;
    a.download = "/works/" + value[0] + closer;
    a.innerText = value[0];
    return base + value[0] + closer;
  } else {
    a.href = base + value[0] + chpbase + value[1] + closer;
    a.download = "/works/" + value[0] + chpbase + value[1] + closer;
    a.innerText = value[1];
    return base + value[0] + chpbase + value[1] + closer;
  }
}

function showed(work, chapter) {
  //console.log(`Showed #1. Work: ${work}   Chapter: ${chapter}`);
  var tuy = getCookie("origlink");
  //console.log("Showed after tuy is set");
  if (tuy === "") {
    //console.log("Showed right after tuy = ''");
    if (chapter === "") {
      //console.log("Showed right after chapter  = ''");
      //Code to handle just the works.
      var jon = document.getElementById("link");
      jon.href = "https://archiveofourown.org/works/" + work + "?view_adult=true.html";
      jon.download = "/works/" + work + "?view_adult=true.html";
      jon.innerText = work;
      type = 1;
      return jon.href;
    } else {
      //console.log("Showed when chapter is not = ''");
      //Code to handle the link normally.
      var chris = document.getElementById("link");
      chris.href = "https://archiveofourown.org/works/" + work + "/chapters/" + chapter + "?view_adult=true.html";
      chris.download = "/works/" + work + "/chapters/" + chapter + "?view_adult=true.html";
      chris.innerText = chapter;
      type = 0;
      return chris.href;
    }
  } else {
    //console.log("Showed when tuy is something, before the next if");
    if (chapter === "") {
      //console.log("Showed when tuy is something and chapter is ''");
      //Code to handle just the work again.
      var conner = document.getElementById("link");
      conner.href = "https://archiveofourown.org/works/" + work + "?view_adult=true.html";
      conner.download = "/works/" + work + "?view_adult=true.html";
      conner.innerText = work;
      type = 1;
      return conner.href;
    } else {
      //console.log("Showed when tuy is something and chapter is something");
      //Code to handle the link normally... Again.
      var adam = document.getElementById("link");
      adam.href = "https://archiveofourown.org/works/" + work + "/chapters/" + chapter + "?view_adult=true.html";
      adam.download = "/works/" + work + "/chapters/" + chapter + "?view_adult=true.html";
      adam.innerText = chapter;
      type = 0;
      return adam.href;
    }
  }
}

function getCookie(cname) {
  if (typeof cname === "number") {
    if (document.cookie === "") {
      var lems = [];
      var wendy = Object.keys(localStorage);
      wendy.forEach(function(value, index) {
        //console.log(localStorage.getItem(value));
        lems.push(`{ ${value}: "${localStorage.getItem(value)}" }`);
      });
      //console.clear();
      //console.log(lems.join(", "));
      return ["LocalStorage", lems.join(", ")];
    } else {
      return ["Cookies", document.cookie];
    }
    //console.log(document.cookie);
    //return document.cookie;
  } else {
    null;
  }
  var ss = sessionStorage.getItem(cname);
  var ls = localStorage.getItem(cname);
  let name = cname + "=";
  let ca = document.cookie.split(";");
  for (i = 0; i < ca.length; i++) {
    c = ca[i];
    while (c.charAt(0) == " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return decodeURIComponent(c.substring(name.length, c.length));
    }
  }
  if (typeof ls === "object") {
    if (typeof ss === "object") {
      return "";
    } else {
      return ss;
    }
  } else {
    return ls;
  }
}

function setCookie(cname, value) {
  //console.count(cname);
  localStorage.setItem(cname, value);
  sessionStorage.setItem(cname, value);
  document.cookie = cname + "=" + encodeURIComponent(value);
  document.getElementById("hm").innerText = value;
  broadcastMessage("setCookie", `${cname}||>||${value}`);
  return value;
}

function addToCookie(cname, value, spacer) {
  console.log(value);
  localStorage.setItem(cname, localStorage.getItem(cname) + spacer + value);
  sessionStorage.setItem(cname, sessionStorage.getItem(cname) + spacer + value);
  document.cookie = cname + "=" + getCookie(cname) + encodeURIComponent(spacer) + encodeURIComponent(value);
  return getCookie(cname);
}

function checkCookie(cname) {
  var isThere = getCookie(cname);
  if (isThere === "") {
    return false;
  } else {
    return true;
  }
}

function deleteCookie(cname) {
  localStorage.removeItem(cname);
  sessionStorage.removeItem(cname);
  document.cookie = cname + " =; Max-Age=-99999999;";
  return 1;
}

function removeFromCookie(cname, vtr) {
  //console.log(localStorage.getItem(cname).split(vtr));
  //alert(localStorage.getItem(cname).split(vtr).join(""));
  localStorage.setItem(cname, localStorage.getItem(cname).split(vtr).join(""));
  sessionStorage.setItem(cname, sessionStorage.getItem(cname).split(vtr).join(""));
  document.cookie = cname + "=" + getCookie(cname).split(vtr).join("");
  return getCookie(cname);
}

var rump = getCookie("rl").split("  ");

for (let v = 0; v < rump.length; v++) {
  rump[v] = rump[v].replace(" ", "").replace("[", "").replace("]", "").split("||");
  if (rump[v][1] === "") {
    var opt = document.createElement("option");
    document.getElementById("readingList").appendChild(opt);
    opt.value = `https://archiveofourown.org/works/${rump[v][0]}?view_adult=true.html`;
    opt.innerText = rump[v][0];
  } else {
    var opt = document.createElement("option");
    document.getElementById("readingList").appendChild(opt);
    opt.value = `https://archiveofourown.org/works/${rump[v][0]}/chapters/${rump[v][1]}?view_adult=true.html`;
    opt.innerText = rump[v][1];
  }
}

function createP(value) {
  var p = document.createElement("p");
  document.getElementById("demo").insertAdjacentElement("afterbegin", p);
  p.innerText = value;
}

if (getCookie("done") != "2") {
  null;
} else {
  document.getElementById("giant").innerText = freeThem("Read below.");
}

function giant() {
  var done = getCookie("done");
  switch (done) {
    case "":
      alert("First right click the link and save the link, then click the upload button and click on the file you just downloaded.");
      setCookie("done", "1");
      break;
    case "1":
      alert("Click the big text to change the link! :D");
      setCookie("done", "2");
      document.getElementById("giant").innerText = freeThem("Read below.");
      break;
    case "2":
      var prom = prompt("Please insert the first chapter of the work you want to read. Ex: ", "https://archiveofourown.org/works/16186436/chapters/37824113?view_adult=true.html");
      if (prom === null || prom === "") {
        return;
      } else {
        null;
      }
      var ref = parseAo3Link(prom);
      if (!ref) {
        alert("That doesn't look like an AO3 work link. Example: https://archiveofourown.org/works/16186436/chapters/37824113");
        return;
      }
      setCookie("origlink", gemt(prom));
      loadStory(ref);
      document.getElementById("giant").innerText = freeThem("Read below.");
      //console.clear();
      //Debugging Start.
      //var fer = gemt(prom);
      //console.error(fer);
      //console.log(gemt(prom));
      //Debugging End.
      //fetch(`https://api.codeTabs.com/v1/proxy?quest=${gemt(prom)}`)
      /*
      var ehm = new XMLHttpRequest();
      ehm.open("GET", `https://api.codetabs.com/v1/proxy?quest=${setCookie("origlink" ,gemt(prom))}`, true);
      ehm.onload = function() {
        //Debugging Start.
        //console.log(set(ehm.responseText));
        var fur = set(ehm.responseText);
        //Debugging End.
      };
      ehm.send();
      */
      broadcastMessage("getCookie", prom + "   chang link mit gi");
      break;
  }
  /*
    loadStory(aahc);
  */
  //https://archiveofourown.org/works/20479226/chapters/48594686
  //alert(`Done is ${done} from the function 'Giant'.`);
  //Spedicey
  //https://archiveofourown.org/works/41675589?view_adult=true.html
}

function instruct() {
  giant();
  //This is going to be the one time use alert instructions.
  var done = getCookie("done");
  if (done === "") {
    alert("First right click the link and save the link, then click the upload button and click on the file you just downloaded.");
    setCookie("done", "1");
    //document.cookie = "done=1";
  } else {
    var juny = getCookie("done");
    if (juny === "1") {
      alert("Click the big text to change the link! :D");
      setCookie("done", "2");
      //document.cookie = "done=2";
      var imp = "Read below.";
      document.getElementById("giant").innerText = freeThem(imp);
    } else {
      var oriky = "https://archiveofourown.org/works/16186436/chapters/37824113?view_adult=true.html";
      var ross = prompt("Please insert the first chapter of the work you want to read. Ex: ", oriky);
      //console.log(ross);
      //console.log(typeof ross);
      if (ross === null) {
        return;
      } else if (ross === "") {
        return;
      } else {
        //var orel = setlink(ross).split(" ");
        //console.log(orel);
        //https://archiveofourown.org/works/41675589
        //https://archiveofourown.org/works/16186436/chapters/37824113?view_adult=true.html
        setCookie("origlink", ross);
        //document.cookie = "origlink=" + ross;
        //var emi = setlink(ross).split(" ");
        //console.log(emi);
        //showed(emi[0], emi[1]);
        var aahc = setlink(ross);
        console.log(aahc);
        cow = false;
        loadStory(aahc);
        document.getElementById("giant").innerText = freeThem("Read below.");
      }
      /*
      document.cookie = "origlink=" + ross;
      var emi = setlink(ross).split(" ");
      showed(emi[0], emi[1]);
      document.getElementById("giant").innerText = freeThem("Read below.");
      */
    }
  }
}



function scrape(l) {
  var tum = document.getElementById(l);
  for (let q = 0; q < tum.children.length; q++) {
    tum.children[q].textContent = freeThem(tum.children[q].textContent);
  }
}

console.log(bot[0].slice(bot[0].search("/")));

function inputlink(x, s, e, r, q) {
  return x.slice(x.search(s) + r, x.search(e) + q);
}


function setlink(b) {
  var ref = parseAo3Link(b);
  return ref ? canonicalUrl(ref) : "";
}

function OnlyW(x) {
  var work = x.slice(x.search("s/") + 2);
  return work;
}

function WandQ(x) {
  var work = inputlink(x, "s/", "vie", 2, -1);
  return work;
}

function WandC(x) {
  var work = inputlink(x, "s/", "/c", 2, 0);
  var chapters = x.slice(x.search("rs/") + 3);
  return work + " " + chapters;
}

function WandCQ(x) {
  var work = inputlink(x, "s/", "/c", 2, 0);
  var chapters = inputlink(x, "rs/", "vie", 3, -1);
  return work + " " + chapters;
}

document.getElementById("readingListForm").style.display = "block";

//setInterval(truth, 1000);

function truth(x) {
  if (x === "v") {
    document.getElementById("pause").value = document.getElementById("pause").innerText;
  } else if (x === "i") {
    document.getElementById("pause").innerText = document.getElementById("pause").value;
  }
}
//https://drive.google.com/file/d/1xyAPUFcbAynnk1o4qxlpqHh9XtMVtN8M/view?usp=share_link
// Share-link prefix (a viewer page, not playable). Playable urls come from driveUrl(id) in core.js.
var basedocs = "https://drive.google.com/file/d/";
//var idk = getCookie("currenturl");
var idk = (checkCookie("currenturl") === false) ? setCookie("currenturl", `${driveUrl("1-p9p996lJi18sxqDk8H12BKBT1L7_Ybg")}`) : getCookie("currenturl");
switch (idk) {
  case "":
    //console.clear();
    alert("idk is a blank string");
    break;
  default:
    document.getElementById("AH").innerText = idk;
    break;
}
//document.getElementById("AH").innerText = idk;
var scanner = ["1kEAtRAUGybomeRgXEPbha4l5TFLlKHLP", "1hp_akrKzFkGzUvag9tIrGz2tZnds4gZS"];
var kalm = ["1xyAPUFcbAynnk1o4qxlpqHh9XtMVtN8M", "1WsB_hknNIXfMxg3cK13UbbwF7exc5bud", "11O2RSKbWaWX0sa9wyl99YEUD23PIeB8y"];
var chance = new Number(1000000);
var sus = ["1KAR7r8O3NiOWWZ8ZWjB_jwsfBCGgK5mb", "1pXz9AO10qg0M3ZsI-b3VkBT_F4Wgahll", "1xRvfxh8YrlL6DMhloqkVxr3o4i0Cgyx4", "1Zv1mU6dgQtjWLCJZVfSs_nBfGcELXdEz", "1zAlJBM7ZSFjWlkgc2O-fCtvEsmVcSfHq", "1heWfCO8EWN7LcbG_5vIhsdv_Qi-zaniD", "1AXiFSbqmqbDg_2QLHALYhQl1esjWmBGl", "1vCRQjlLNFWjqdpDizo9i4jGeMLkBDWLT", "12RfYPx7aVG8pM-skm2g6BFSzerrZRzsZ", "1NDTllOZo8qN7vzfNq36TsvhL1DvodMXa", "1Nl-_792P56X1AfgIkjPrQsytB7Q8jc3_", "1l5GOovy_oWKHuwsO3LysWTDY_0MvLHta", "1jTtxH7amZNKOMsCRfY9xQLedWtP1U0B5", "13fCu2oyS9PQgQvI1B4KDfhdoSv7uTVey", "1kY71I2Y2xwg9VUXhAgbJ1-nRVHo4h_tV", "104THNj5J1CPLMiYU2lM_ei33UoSk9lST", "1JHhaVy8Yp-37LbBk_oH3NFMty3PfPPi6", "1iFi0L9RCBWH2eC4xQMwIKrwCGnFI3LAM", "1zAHNesSnPGR91BtXC1svDB4d57JMQYlx", "1jdHCC5SOtTfdS9wxmqyHUAgvTMHMgf3s"];
var id;
var arrayid = [scanner, kalm, sus, "10OwRRe88RW0yTYGWfUWUk8XH5Urq0cmh", "1-YwhGVeegVPtyoN3JIs6Tq87B_qzETjP", "10I_FJFAvgQVZ9bLhp_QdsivPc4gyFl8Y", "1-gXLEOP4ZQS2-1ILbhSgyX1MPWtS-zSZ", "1-e9BFaOBdHn_DWUetPwZRoNhMe9Il_sk", "106qBLv1OKDgSi9EsDprJue7Igr2AuFpX", "1-m1Cfnf0fkotTosupDmvCGVZZAWjXG88", "10Vpgwi19mmOhBltScPtNBkKNbT-14NLH", "104GaIJJ-Jz6MSUI9zV8QML3kBQaphKkd", "1-lkPXxK36-fhtKYHtS6ZizMyzvlMV63S", "1-Jtj6Sx4gUDArCNbXZI03J4f9nxYpoft", "1-wcVJHkLNz3NDjozDuR5MpzvRue5rry2", "1-q07WM3S865cBQDL6UNqp1KLOJAYn3h5", "1-PaJgZ7k1APFkv5lYfFqPni4eeTsfN3Q", "10-SGkKCxj6dATnoIFBA76fCYNhH-iM2Q", "1-ownL8pS-7hpeEDLSvBQDE8k2aSEWMIL", "1-Ivh-kc8L-MKwTlbaJnBVKeJOsp2xvOa", "1-rggC7wDbs9sm33IUvG61vrD4SXOwllU", "1-p9p996lJi18sxqDk8H12BKBT1L7_Ybg"];//hum
var mult = arrayid.length - 1;
var chose = Math.round(Math.random() * mult);
var gulp = Math.round(Math.random() * chance);

if (chose === 0) {
  MY_URL = basedocs + arrayid[1];
} else if (chose === 2) {
  gulp = Math.round(Math.random() * chance);
  if (gulp === 69) {
    MY_URL = driveUrl(sus[Math.round(Math.random() * (sus.length - 1))]);
  } else {
    if (getCookie("cu") != "") {
      MY_URL = getCookie("cu");
    } else {
      MY_URL = randomize();
    }
  }
} else {
  if (getCookie("cu") != "") {
    MY_URL = getCookie("cu");
  } else {
    MY_URL = basedocs + arrayid[chose];
  }
}
//Maybe get rid of this? #TO-DO
if (idk === "") {
  document.cookie = "currenturl=" + MY_URL;
} else {
  idk = getCookie("currenturl");
  if (idk === "") {
    idk = MY_URL;
  } else {
    idk = getCookie("currenturl");
  }
}

//alert(MY_URL);

document.getElementById("output").setAttribute("src", MY_URL);

var mut = (checkCookie("muted") === false) ? setCookie("muted", "false") : getCookie("muted");
document.getElementById("output").setAttribute("data-muted", mut);
switch (mut) {
  case "true":
    var pl = document.getElementById("output");
    pl.volume = 0;
    v = 0;
    until = 0;
    break;
  case "false":
    var pl = document.getElementById("output");
    pl.volume = 0.5;
    v = 5;
    until = 0;
    break;
  default:
    var pl = document.getElementById("output");
    pl.volume = 0.5;
    v = 5;
    until = 0;
    break;
}
//document.getElementById("giant").innerText = mut;


var v = 5;
var flood;
var until = 0;
var huh;

function ff(x) {
  //console.clear();
  console.log("It is working btw.");
  clearInterval(flood);
  var player = document.getElementById("output");
  switch (x) {
    case "play":
      player.play();
      ch = true;
      break;
    case "pause":
      player.pause();
      ch = false;
      break;
    case "stop":
      player.pause();
      player.currentTime = 0;
      ch = false;
    case "volume up":
      v++;
      if (v < 10) {
        player.volume = v / 10;
      } else {
        v--;
        player.volume = v / 10;
      }
    case "volume down":
      v--;
      if (v > 0) {
        player.volume = v / 10;
      } else {
        v++;
        player.volume = v / 10;
      }
    case "reset":
      player.pause();
      player.volume = 0.5;
      v = 5;
      player.src = getCookie("cu");
    case "forward":
      player.currentTime += 5;
      break;
    case "backward":
      player.currentTime -= 5;
      break;
    case "mute":
      mut = player.getAttribute("data-muted");
      switch (mut) {
        case "false":
          player.volume = 0;
          v = 0;
          until = 0;
          player.setAttribute("data-muted", setCookie("muted", "true"));
          break;
        case "true":
          player.volume = 0.5;
          v = 5;
          until = 0;
          player.setAttribute("data-muted", setCookie("muted", "false"));
          break;
        default:
          player.volume = 0.5;
          v = 5;
          until = 0;
          player.setAttribute("data-muted", setCookie("muted", "false"));
          break;
      }
      break;
    case "randomize":
      player.src = setCookie("cu", rand());
      player.play();
    case "loop":
      var att = player.getAttribute("loop");
      if (att === null) {
        player.setAttribute("loop", "");
      } else {
        player.removeAttribute("loop");
      }
      break;
    default:
      until = 0;
      break;
  }
}
/*
  } else if(x === "loop") {
    var att = player.getAttribute("loop");
    if(att === null) {
      player.setAttribute("loop", "");
    } else {
      player.removeAttribute("loop");
    }
  } else if(x === 49) {
    player.src = rand();
  } else {
    console.log("AAAAAAAAAAAAAAAAAAAAAAAAA");
    until = 0;
  }
*/

function play(x) {
  clearInterval(flood);
  var player = document.getElementById("output");
  console.log(x);
  if (x === "play") {
    player.play();
    ch = true;
  } else if (x === "pause") {
    player.pause();
    ch = false;
  } else if (x === "stop") {
    player.pause();
    player.currentTime = 0;
    ch = false;
    until = 0;
  } else if (x === "volume up") {
    v++;
    if (v < 10) {
      player.volume = v / 10;
    } else {
      v--;
      player.volume = v / 10;
    }
    until = 0;
  } else if (x === "volume down") {
    v--;
    if (v > 0) {
      player.volume = v / 10;
    } else {
      v++;
      player.volume = v / 10;
    }
    until = 0;
  } else if (x === "reset") {
    player.pause();
    player.currentTime = 0;
    player.volume = 0.5;
    v = 5;
    player.src = "";
    until = 0;
  } else if (x === "forward") {
    player.currentTime += 5;
  } else if (x === "backward") {
    player.currentTime -= 5;
  } else if (x === "mute") {
    mut = player.getAttribute("data-muted");
    switch (mut) {
      case "false":
        player.volume = 0;
        v = 0;
        until = 0;
        player.setAttribute("data-muted", setCookie("muted", "true"));
        break;
      case "true":
        player.volume = 0.5;
        v = 5;
        until = 0;
        player.setAttribute("data-muted", setCookie("muted", "false"));
        break;
      default:
        player.volume = 0.5;
        v = 5;
        until = 0;
        player.setAttribute("data-muted", setCookie("muted", "false"));
        break;
    }
    //player.volume = 0;
    //v = 0;
    //until = 0;
  } else if (x === "randomize") {
    //console.clear();
    document.getElementById("output").setAttribute("src", randomize());
    until = 0;
    firstiter(document.getElementById("output").src).then(success, failure).catch(catcherror).finally(ever);
    //Make a function that the button references whenever double clicked to see if the user wants shortcuts
  } else if (x === "loop") {
    var att = player.getAttribute("loop");
    if (att === null) {
      player.setAttribute("loop", "");
    } else {
      player.removeAttribute("loop");
    }
  } else if (x === 49) {
    player.src = rand();
    player.play();
  } else {
    console.log("AAAAAAAAAAAAAAAAAAAAAAAAA");
    until = 0;
  }
}

var one = 0;
var don = true;

function pause(z) {
  var button = document.getElementById("pause");
  //console.clear();
  //console.log(z.key);
  if (z.which === 13) {
    play("play");
    button.value = "";
    truth("i");
  } else if (z.which === 16) {
    console.error(z.key);
    play("pause");
    button.value = "";
    truth("i");
  } else if (z.which === 8) {
    console.error(z.key);
    play("stop");
    button.value = "";
    truth("i");
  } else if (z.which === 219) {
    play("volume up");
    button.value = "";
    truth("i");
  } else if (z.which === 221) {
    play("volume down");
    button.value = "";
    truth("i");
  } else if (z.which === 192) {
    play("reset");
    button.value = "";
    truth("i");
  } else if (z.which === 222) {
    play("forward");
    button.value = "";
    truth("i");
  } else if (z.which === 186) {
    play("backward");
    button.value = "";
    truth("i");
  } else if (z.which === 77) {
    console.log(z.key);
    play("mute");
    button.value = "";
    truth("i");
  } else if (z.which === 82) {
    ff("randomize");
    button.value = "";
    truth("i");
  } else if (z.which === 187) {
    play("load");
    button.value = "";
    truth("i");
  } else if (z.which === 76) {
    play("loop");
    button.value = "";
    truth("i");
  } else if (z.which === 189) {
    until++;
    //console.log(until);
    switch (until) {
      case 50:
        document.getElementById("output").setAttribute("data-which", "s");

        document.getElementById("output").setAttribute("src", driveUrl(sus[Math.round(Math.random() * (sus.length - 1))]));
        until--;
        break;
      default:
        null;
        break;
    }
    button.value = "";
    truth("i");
  } else if (z.which === 220) {
    document.getElementById("output").currentTime = (document.getElementById("output").duration - 2);
    button.value = "";
    truth("i");
  } else if (z.which === 67) {
    var prompt = window.prompt("Please enter a value.", "10");
    switch (prompt) {
      case null:
        prompt = new Number(getCookie("ws"));
        break;
      case "":
        prompt = new Number(getCookie("ws"));
        break;
      case "0":
        prompt = new Number(10);
        break;
      default:
        null;
    }
    var word = document.getElementById("demo").getAttribute("style");
    var demo = document.getElementById("demo");
    if (word.includes("font-size") === true && word.includes("word-spacing") === false) {
      demo.setAttribute("style", word + " word-spacing: " + new Number(prompt) + "px;");
    } else if (word.includes("word-spacing") === true && word.includes("font-size") === false) {
      demo.setAttribute("style", getCookie("fs") + " " + word);
    } else if (word.includes("font-size") === false && word.includes("word-spacing") === false) {
      demo.setAttribute("style", getCookie("fs") + " word-spacing: " + new Number(prompt) + "px;");
    } else {
      demo.setAttribute("style", word.split(";")[0] + "; " + word.split(";")[1].slice(1, word.split(";")[1].indexOf(":")) + ": " + new Number(prompt) + "px;");
    }
    setCookie("ws", prompt);
  } else if (z.which === 40) {
    scrollIntoView("#bookmark");
    button.value = "";
    truth("i");
  } else if (z.which === 49) {
    play(49);
    button.value = "";
    truth("i");
  } else if (z.which === 57) {
    ff("randomize");
    button.value = "";
    truth("i");
  } else {
    don = false;
    until = 0;
    console.log(z.which);
  }
}

document.querySelector("#output").setAttribute("ontimeupdate", "put();");

function put() {
  setCookie("cu", document.getElementById("output").src);
}

//var chum = setInterval("how();", 500);
var ch = false;

function how() {
  new Promise(check).then(ful, rej).finally(under);
  if (don === true) {
    //document.getElementById("pause").setAttribute("title", document.getElementById("output").getAttribute("data-which")  + "\n" + document.getElementById("output").src);
    one = 0;
  } else {
    if (one > 0) {
      null;
    } else {
      //console.clear();
      one = 1;
    }
  }
  /*Start Multi-line
  var et = document.getElementById("output").getAttribute("src");
  if(et == "undefined") {
    console.error("undefined");
    play("randomize");
  } else {
    null;
  }
  End Multi-line*/
}

function check(resolve, reject) {
  var player = document.getElementById("output");
  var seek$one = player.currentSrc;
  var seek$two = getCookie("currenturl");
  if (seek$two === "") {
    document.cookie = "currenturl=" + document.getElementById("mark").innerText;
  } else {
    if (seek$one !== seek$two) {
      reject(seek$one);
    } else {
      resolve(seek$one);
    }
  }
}

function rej(value) {
  return value;
}

function ful(value) {
  clearInterval(chum);
  return value;
}

function under(value) {
  return value;
}


var eh;



var currentTrackId = "";
var audioFailures = 0;

// Pick a Google Drive file id. Same odds as before: the "sus" pool is a rare
// easter egg, everything else is chosen group-by-group.
function pickTrackId() {
  var out = document.getElementById("output");
  if (Math.floor(Math.random() * chance) === 69) {
    out.setAttribute("data-which", "s");
    return sus[Math.floor(Math.random() * sus.length)];
  }
  out.setAttribute("data-which", "n");
  var groups = [];
  for (var i = 0; i < arrayid.length; i++) {
    if (i !== 2) groups.push(arrayid[i]);
  }
  var entry = groups[Math.floor(Math.random() * groups.length)];
  return Array.isArray(entry) ? entry[Math.floor(Math.random() * entry.length)] : entry;
}

// Always returns a usable url (the old version could return "undefined" or a
// comma-joined list of ids).
function randomize() {
  if (audioFailures >= 3) {
    // Drive keeps failing: fall back to a track hosted with the site.
    return LOCAL_TRACKS[Math.floor(Math.random() * LOCAL_TRACKS.length)];
  }
  currentTrackId = pickTrackId();
  return DRIVE_VARIANTS[0](currentTrackId);
}

function rand() {
  return randomize();
}

function playSafely(el) {
  var p = el.play();
  if (p && p.catch) p.catch(function() {}); // autoplay blocked / interrupted: ignore
}

document.getElementById("output").addEventListener("playing", function() {
  audioFailures = 0;
});

// If a track can't load: try the same file another way, then another track.
document.getElementById("output").addEventListener("error", function() {
  var out = document.getElementById("output");
  var src = out.getAttribute("src") || "";
  if (!src) return;
  var id = driveIdFromUrl(src);
  var v = driveVariantOf(src);
  if (id && v !== -1 && v + 1 < DRIVE_VARIANTS.length) {
    out.setAttribute("src", DRIVE_VARIANTS[v + 1](id));
    return;
  }
  audioFailures++;
  if (audioFailures > 8) {
    showStatus("Audio isn't loading right now.", true);
    return;
  }
  out.setAttribute("src", randomize());
});


//GET RID OF THE DEV VARIABLE AND THE LOGICAL AND OPERATOR IN WAIT()!!!
//var dev = true;

function wait(x) {
  var audio$tag = document.getElementById("output");
  if (x === true) {
    playSafely(audio$tag);
    wait(null);
  } else if (x === false) {
    playSafely(audio$tag);
    wait(true);
  } else {
    setCookie("cu", document.getElementById("output").src);
  }
}

function hi(x) {
  console.log(x);
}

function hum(x) {
  var attribute = x;
  if (attribute === null) {
    var gummy = document.getElementById("output").getAttribute("data-which");
    switch (gummy) {
      case "n":
        document.getElementById("output").setAttribute("src", randomize());
        until = 0;
        wait(true);
        break;
      case "s":
        document.getElementById("output").setAttribute("src", driveUrl(sus[Math.round(Math.random() * (sus.length - 1))]));
        until = 49;
        wait(true);
        break;
      default:
        document.getElementById("output").setAttribute("src", randomize());
        until = 0;
        wait(true);
        break;
    }
  } else {
    document.getElementById("output").currentTime = 0;
    wait(true);
    console.error(attribute);
  }
}

var gg = document.getElementById("demo").getAttribute("style");

switch (gg) {
  case "null":
    biggen();
    break;
  default:
    null;
    break;
}

var yeye = getCookie("fs");

switch (yeye) {
  case "":
    setCookie("fs", "font-size: medium;");
    break;
  default:
    yeye = "font-size: medium;";
    break;
}

function biggen() {
  gg = document.getElementById("demo").getAttribute("style").split(";")[0] + ";";
  gg = setFontSize();
  document.getElementById("demo").setAttribute("style", gg + " word-spacing: " + getCookie("ws") + "px;");
  var which = "p"
  for (let h = 0; h < 5; h++) {
    switch (h) {
      case 0:
        which = "p";
        break;
      case 1:
        which = "em";
        break;
      case 2:
        which = "strong";
        break;
      case 3:
        which = "b";
        break;
      case 4:
        which = "i";
        break;
      default:
        which = "p";
        break;
    }
    fontAttribute(which, gg);
  }
  scrollIntoView("#bookmark");
  setCookie("fs", gg);
}

function fontAttribute(which, size) {
  var chil = document.getElementById("demo").getElementsByTagName(which);
  for (let a = 0; a < chil.length; a++) {
    chil[a].setAttribute("style", size);
  }
  setCookie("fs", size);
  //Make it to where both the word spacing and the font-size can exist at the same time.
}

function scrollIntoView(selector, offset = 0) {
  var el = document.querySelector(selector);
  if (!el) return;
  window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - offset);
}

function first(element) {
  var id = document.getElementById("bookmark");
  try {
    id.removeAttribute("id");
  } catch (error) {
    console.error(error);
    //console.clear();
  }
  element.target.id = "bookmark";
  var allElements = document.getElementById("demo").querySelectorAll("*");
  var selectedId = document.getElementById("demo").querySelectorAll("[id]");
  for (let g = 0; g < allElements.length; g++) {
    var td = 0;
    if (allElements[g].getAttribute("id") != "bookmark") {
      var mmm = Math.round(Math.random() * 100000);
      if (mmm === 69) {
        console.error(g);
      } else {
        null;
      }
      //console.error(g);
      td = g;
    } else {
      td = new Number(g);
      setCookie("bm", td);
    }
  }
  //console.log(selectedId[0]);
  //aaah("testy");
}

function aaah(value) {
  alert(getCookie(value));
}

/*
xx-small
x-small
small
smaller
medium
large
larger
x-large
xx-large
*/


var two = ["xx-small;", "x-small;", "small;", "smaller;", "medium;", "large;", "larger;", "x-large;", "xx-large;"];
var fff = two[Math.round(Math.random() * (two.length - 1))];
var huuu = "font-size: ";

var ggg = huuu + two[0];

function setFontSize() {
  switch (gg) {
    case (huuu + two[0]):
      return (huuu + two[1]);
    case (huuu + two[1]):
      return (huuu + two[2]);
    case (huuu + two[2]):
      return (huuu + two[3]);
    case (huuu + two[3]):
      return (huuu + two[4]);
    case (huuu + two[4]):
      return (huuu + two[5]);
    case (huuu + two[5]):
      return (huuu + two[6]);
    case (huuu + two[6]):
      return (huuu + two[7]);
    case (huuu + two[7]):
      return (huuu + two[8]);
    case (huuu + two[8]):
      return (huuu + two[0]);
    default:
      //ggg = huuu + two[4];
      console.log(gg);
      return (huuu + two[4]);
  }
}

var why = setInterval("title();", 100);

function title() {
  document.getElementById("iframe").innerText = document.getElementById("output").currentTime.toString().split(".")[0] + " : " + document.getElementById("output").duration.toString().split(".")[0];
}


//var again = firstiter(Math.round(Math.random() * arrayid.length)).then(success, failure).finally(ever);

function firstiter(value) {
  var channel = new BroadcastChannel("example-channel");
  channel.postMessage(value);
  console.log("Play('randomize'), firstiter().");
  switch (document.getElementById("output").src.includes("undefined")) {
    case true:
      console.log("Play('randomize'), firstiter(), src.includes = true, huh = " + huh + " , src = " + document.getElementById("output").src + " ;");
      return Promise.reject(value);
    case false:
      console.log("Play('randomize'), firstiter(), src.includes = false, huh = " + huh + ";");
      return Promise.resolve(value);
    default:
      console.log("null");
      break;
  }
}

function success(value) {
  wait(true);
  console.log("Play('randomize'), firstiter(), success, value = " + value + " , huh = " + huh + ";");
  //return Promise.resolve(value);
}

function failure(value) {
  console.log("Play('randomize'), firstiter(), failure, value = " + value + " , huh = " + huh + ";");
  throw new Error(value);
  //return Promise.reject(value);
}

function ever() {
  console.log("Play('randomize'), firstiter(), ever.");
  switch (document.getElementById("output").src.includes("undefined")) {
    case true:
      console.error("Play('randomize'), firstiter(), ever, includes = true, huh = " + huh + ", src = " + document.getElementById("output").src + " ;");
      break;
    case false:
      console.log("Play('randomize'), firstiter(), ever, includes = false, huh = " + huh + ";");
      break;
    default:
      console.log("Idk man.");
      break;
  }
}

function catcherror(error) {
  console.error(error);
  play("randomize");
}
/*
for(let y = 0; y < arrayid.length; y++) {
  play("randomize");
}


var times = setInterval("huy();", 100);

function huy() {
  console.log(huh + " <= huh  eh => " + eh);
}
*/




//What I'll have to do is, make the promise be the randomizer and have it do certain code when it gets an undefined value for the link.

/*
function randomize() {
  var eh = Math.round(Math.random() * mult);
  if(eh === 0) {
    var tryy = Math.round(Math.random());
    //Remember to make a Scanner Sombre folder and add functionality for it lol.
    return basedocs + arrayid[5];
  } else if (eh === 2) {
    gulp = Math.round(Math.random() * chance);
    if(gulp === 69) {
      document.getElementById("output").setAttribute("data-which", "s");
      return driveUrl(sus[Math.round(Math.random() * (sus.length - 1))]);
    } else {
      randomize();
    }
  } else {
    eh = Math.round(Math.random() * mult);
    document.getElementById("output").setAttribute("data-which", "n");
    if(eh === 2) {
      //hi(basedocs + arrayid[eh]);
      return basedocs + arrayid[(eh + (Math.round(Math.random()) + 1))];
    } else {
      //hi(basedocs + arrayid[eh]);
      return basedocs + arrayid[eh];
    }
  }
}

*/
/*
fetch("https://api.codetabs.com/v1/proxy?quest=https://archiveofourown.org/works/35514337?view_adult=true.html").then((response) => response.text()).then((text) => console.log(text[0]));
*/
/*
fetch('https://api.codetabs.com/v1/proxy?quest=https://archiveofourown.org/works/35514337?view_adult=true.html').then((response) => response.text()).then((text) => console.log(text.slice(0, 10)));
*/
/*
fetch("https://api.codetabs.com/v1/proxy?quest=google.com").then((response) => response.text()).then((text) => console.log(text));
*/


function modRL(link, which) {
  switch (which) {
    case "1":
      switch (checkCookie("rl")) {
        case true:
          break;
        case false:
          setCookie("rl", "");
          break;
      }
      var richu;
      var zelda = link.split("https://archiveofourown.org");
      var ganon = [];
      for (let i = 0; i < zelda.length; i++) {
        if (zelda[i] === "") {
          null;
        } else {
          zelda[i] = zelda[i].split("/");
          ganon.push({
            work: zelda[i][zelda[i].indexOf("works") + 1].replaceAll(" ", "").replaceAll("?view_adult=true", "").replaceAll("?view_adult=true.html", "").replaceAll(".html", ""),
            chapter: zelda[i][zelda[i].indexOf("chapters") + 1].replaceAll(" ", "").replaceAll("?view_adult=true", "").replaceAll("?view_adult=true.html", "").replaceAll(".html", "")
          });
          richu = addToCookie("rl", `[${zelda[i][zelda[i].indexOf("works") + 1].replaceAll(" ", "").replaceAll("?view_adult=true", "").replaceAll("?view_adult=true.html", "").replaceAll(".html", "")}||${zelda[i][zelda[i].indexOf("chapters") + 1].replaceAll(" ", "").replaceAll("?view_adult=true", "").replaceAll("?view_adult=true.html", "").replaceAll(".html", "")}]`, "  ");
        }
        //zelda[i] = zelda[i].split("/");
      }
      for (let i = 0; i < ganon.length; i++) {
        if (ganon[i].chapter === "") {
          var opt = document.createElement("option");
          document.getElementById("readingList").appendChild(opt);
          opt.value = `https://archiveofourown.org/works/${ganon[i].work}?view_adult=true.html`;
          opt.innerText = ganon[i].work;
        } else {
          var opt = document.createElement("option");
          document.getElementById("readingList").appendChild(opt);
          opt.value = `https://archiveofourown.org/works/${ganon[i].work}/chapters/${ganon[i].chapter}?view_adult.html`;
          opt.innerText = ganon[i].chapter;
        }
      }
      //console.log(getCookie("rl").split("  "));
      //alert("Add");
      break;
    case "0":
      var huyi = "[" + cheeburbur(link).join("||") + "]";
      //alert(huyi);
      var finny = removeFromCookie("rl", huyi).split("  ");
      document.getElementById("readingList").replaceChildren();
      for (let b = 0; b < finny.length; b++) {
        finny[b] = finny[b].replace("[", "").replace("]", "").split("||");
        if (finny[b][1] === "") {
          var opt = document.createElement("option");
          document.getElementById("readingList").appendChild(opt);
          opt.value = `https://archiveofourown.org/works/${finny[b][0]}?view_adult=true.html`;
          opt.innerText = finny[b][0];
        } else {
          var opt = document.createElement("option");
          document.getElementById("readingList").appendChild(opt);
          opt.value = `https://archiveofourown.org/works/${finny[b][0]}/chapters/${finny[b][1]}?view_adult=true.html`;
          opt.innerText = finny[b][1];
        }
      }
      //alert(finny.split("  ").join("  AAAAAAA  "));
      //Mr.Man
      break;
    case "2":
      deleteCookie("rl");
      document.getElementById("readingList").replaceChildren();
      break;
    default:
      break;
  }
  document.getElementById("input").value = "";
  //alert(link + "     " + which);
  //console.log(link + "     " + which);
  return false;
}

function me() {
  var fornow = document.getElementById("div").getElementsByTagName('*');
  console.clear();
  console.log(fornow);
}












































//https://chyoa.com/chapter/Since-he's-already-hard.526239

//https://archiveofourown.org/works/search/mha
