
const $ = id => document.getElementById(id);

let state = "Standby";

function log(message) {
  const list = $("log");
  if (!list) return;

  const item = document.createElement("li");
  const time = document.createElement("time");

  time.textContent = new Date().toLocaleTimeString();
  item.append(time, document.createTextNode(message));
  list.prepend(item);
}

function setState(newState, message) {
  state = newState;

  if ($("botStatus")) {
    $("botStatus").textContent = newState;
  }

  log(message);
}

$("start").addEventListener("click", () => {
  if (state === "Demo preview running") {
    log("AUREUS demo preview is already running.");
    return;
  }

  setState(
    "Demo preview running",
    "START pressed. Demo preview started. No XM trade was placed."
  );
});

$("pause").addEventListener("click", () => {
  setState(
    "Paused",
    "PAUSE pressed. Demo preview paused. No XM trade was placed."
  );
});

$("stop").addEventListener("click", () => {
  setState(
    "Stopped",
    "STOP pressed. Demo preview stopped. No XM trade was placed."
  );
});

$("clear").addEventListener("click", () => {
  $("log").replaceChildren();
  log("Activity history cleared.");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("Service worker error:", error);
    });
  });
}

log("AUREUS dashboard initialized. Broker disconnected; preview only.");
