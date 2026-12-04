const $=id=>document.getElementById(id);let state="Standby";
function log(message){const li=document.createElement("li");const t=document.createElement("time");t.textContent="Now";li.append(t,document.createTextNode(message));$("log").prepend(li)}
function setState(s){state=s;$("botStatus").textContent=s;log("Preview state changed to "+s+". No broker order was sent.")}
$("start").onclick=()=>setState("Demo preview running");
$("pause").onclick=()=>setState("Paused");
$("stop").onclick=()=>setState("Stopped");
$("clear").onclick=()=>$("log").replaceChildren();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
