import { startClock } from "./ui.js";
import { initControl } from "./control.js";
import { initViewer } from "./live/viewer.js";
import { initCamera } from "./live/camera.js";
import { initDemo } from "./features/demo.js";
import { reportHeight } from "./embed-size.js";

startClock();
initControl();
initViewer();
initCamera();
initDemo();
reportHeight("live");
