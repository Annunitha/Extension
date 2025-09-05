console.log("[Content Script] Loaded!");
var mal_link = [];
var sus_link = [];
safety = "";

let suspiciousWords = ["verify", "update", "free", "win", "secure"];
var links = document.links;
for(var i=0; i<links.length; i++) {
    let href = links[i].href;
    if (href.includes("https://www.google.com/") || href.includes("https://accounts.google.com/") || href.includes("yahoo") || href.includes("org")) {
        continue;
      }
    isMalicious = false
    let url = new URL(href);
    let path = url.pathname.toLowerCase();
    let domainParts = url.hostname.split(".");
      
      if (href.length > 150) {
        isMalicious = true;
      } 
      else if (domainParts.length > 5) {
        isMalicious = true;
      }
      else if (!href.startsWith("https://")) {
        isMalicious = true;
      }
      suspiciousWords.forEach(function(word) {
        if (path.includes(word)) {
            isMalicious = true;
        }
    });
    if (isMalicious) {
        mal_link.push(href);
    }
}
if (mal_link.length===0) {
    safety = "This site seems to be safe! :D";
}
else {
    safety = "Uh oh! This site seems to have some malicious links! D:";
}
console.log("Malicious links:", mal_link);
console.log("Safety status:", safety);

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getSafetyStatus") {
    sendResponse({ safety });
  }
});

