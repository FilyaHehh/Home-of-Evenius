import React from "react";
import { createRoot } from "react-dom/client";
import "./legacy.js";
import Timeline from "./Timeline";

const timelineRoot = document.getElementById("react-timeline");
if (timelineRoot) {
  createRoot(timelineRoot).render(<Timeline />);
}
