// /anim/index.js: GSAP + Motion for story.js.   import { track, springAt, gsap } from "/anim/index.js";
// Frames are drawn in ANY order (stills "0,900,40", the gate every 2nd frame), so nothing here may run on the clock:
// always ask for the value at a time. Never gsap.to() / Motion.animate() that plays by itself, never gsap "random()".
// Source = engine/anim/index.js (npm run build copies it to web/anim + flat/anim).
import { gsap } from "./gsap/index.js";
import { CustomEase } from "./gsap/CustomEase.js";
import { CustomBounce } from "./gsap/CustomBounce.js";
import { CustomWiggle } from "./gsap/CustomWiggle.js";
import { EasePack } from "./gsap/EasePack.js";
import { MotionPathPlugin } from "./gsap/MotionPathPlugin.js";
import "./motion.js";   // UMD build: sets globalThis.Motion

gsap.registerPlugin(CustomEase, CustomBounce, CustomWiggle, EasePack, MotionPathPlugin);
export const Motion = globalThis.Motion;
export { gsap, CustomEase, CustomBounce, CustomWiggle, MotionPathPlugin };

// A GSAP timeline read by time. Make it ONCE at the top of story.js, read it in the shot (t = seconds since the shot started):
//   const drop = track({ y: 20, sy: 1 }, (tl, s) => tl.to(s, { y: 0, duration: 0.6, ease: "bounce.out" }).to(s, { sy: 0.8, duration: 0.1, yoyo: true, repeat: 1 }));
//   const s = drop((f - 60) / 30); prop.position.y = s.y;
// Animate the plain numbers and copy them onto the object: the engine resets characters and props every frame.
export function track(state, build) {
  const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });
  build(tl, state);
  tl.progress(1, true).progress(0, true);   // every tween records its start value in order, so jumping around gives the same numbers
  return (t) => { tl.totalTime(Math.min(Math.max(t, 0), tl.totalDuration()), true); const { _gsap, ...now } = state; return now; };   // without GSAP's own cache on the object
}

// A Motion spring read by time (seconds): springAt(t, 0, 1, { stiffness: 200, damping: 12 })
const springs = new Map();
export function springAt(t, from, to, opts = {}) {
  const k = JSON.stringify([from, to, opts]);
  if (!springs.has(k)) springs.set(k, Motion.spring({ keyframes: [from, to], stiffness: 200, damping: 12, mass: 1, ...opts }));
  return t <= 0 ? from : springs.get(k).next(t * 1000).value;
}
