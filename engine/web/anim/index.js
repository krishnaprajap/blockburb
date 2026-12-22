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
// Many objects: track([{ y: 9 }, { y: 9 }, ...], (tl, all) => tl.to(all, { y: 0, stagger: 0.05 })) returns an array.
// Animate plain numbers and copy them onto the object: the engine resets characters and props every frame.
// Two tweens on the SAME property at the same time: the one that starts later wins. To add motions up, use two properties (y + hop).
const bare = ({ _gsap, ...v }) => v;   // GSAP keeps its cache on every object it animates: it never leaves this file
export function track(state, build) {
  const many = Array.isArray(state), s = many ? state.map((o) => ({ ...o })) : { ...state };   // a copy: two tracks can start from the same object
  const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });
  build(tl, s);
  tl.progress(1, true).progress(0, true);   // every tween records its start value in order
  gsap.globalTimeline.remove(tl);           // off GSAP's clock, and free to be garbage collected
  const len = tl.totalDuration();
  const at = (t) => {   // always from 0 forward: the value depends on t only, never on which frame was drawn before
    tl.totalTime(0, true).totalTime(Math.min(Math.max(t, 0), len), true);
    return many ? s.map(bare) : bare(s);
  };
  at.duration = len; return at;
}

// A Motion spring read by time (seconds): springAt(t, 0, 1, { stiffness: 200, damping: 12 })
const springs = new Map();
export function springAt(t, from, to, opts = {}) {
  const k = JSON.stringify([from, to, opts]);
  if (!springs.has(k)) { if (springs.size > 500) springs.clear();   // a moving target makes a new spring every frame
    springs.set(k, Motion.spring({ keyframes: [from, to], stiffness: 200, damping: 12, mass: 1, ...opts })); }
  return t <= 0 ? from : springs.get(k).next(t * 1000).value;
}
