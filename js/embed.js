import { startClock } from "./ui.js";
import { initControl } from "./control.js";
import { initViewer } from "./live/viewer.js";
import { initCamera } from "./live/camera.js";
import { initDemo } from "./features/demo.js";
import { initModel } from "./features/model.js";

const live = document.body.classList.contains("embed-live");

if (live) {
  startClock();
  initControl();
  initViewer();
  initCamera();
  initDemo();
} else {
  initModel();
}

const send = () => {
  const h = Math.ceil(document.documentElement.getBoundingClientRect().height);
  parent.postMessage({ bobEmbed: live ? "live" : "model", height: h }, location.origin);
};

if (parent !== window) {
  new ResizeObserver(send).observe(document.body);
  addEventListener("load", send);
}
