/* =========================================================
   SEO SCHEDULER — AUTO RUNNER
========================================================= */

import { runSeoPipeline } from "./seoPipeline";
import { Property, BlogPost } from "../../types";

let timer: any;

/* ========================================================= */

export function startSeoScheduler(
  properties: Property[],
  blogs: BlogPost[],
  intervalMs = 1000 * 60 * 30
) {
  stopSeoScheduler();

  timer = setInterval(() => {
    runSeoPipeline(properties, blogs);
  }, intervalMs);
}

export function stopSeoScheduler() {
  if (timer) {
    clearInterval(timer);
    timer = undefined;
  }
}