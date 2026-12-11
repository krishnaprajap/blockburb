// Blocky look test: PBR "smooth plastic" world, soft shadows, screen-space AO, ACES grade, optional depth of field, UI overlay.
import * as THREE from "./three.module.js";
import { makeChar, makeShadow, OUTFITS, POSES, addPose, mixPose, EXPRESSIONS, VISEMES, blinkAt } from "./blocky.js";
import { buildWorld, W, drawSkyPanel, drawRoomPanel } from "./world.js";
import { paintPanel, rr } from "./ui.js";
import { buildShowcase, SHOW } from "./showcase.js";
import { motion } from "./motion.js";
import { physics, CHAR_BOX } from "./physics.js";
import * as PR from "./props.js";
import { buildSets, SETS } from "./sets.js";
await document.fonts.load("80px Anton");
let EP = null; try { EP = await import("/ep/story.js"); } catch { EP = null; }   // an episode's own shots (optional; v1.01 uses the built-in story)

const q = new URLSearchParams(location.search);
const SC = Number(q.get("scale") || 1);
const WIDTH = Math.round(1080 * SC), HEIGHT = Math.round(1920 * SC);
const canvas = document.createElement("canvas"); document.body.appendChild(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(WIDTH, HEIGHT, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), uiScene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfeaf6, 220, 900);
const camera = new THREE.PerspectiveCamera(50, WIDTH / HEIGHT, 0.2, 3000); scene.add(camera);

// sky + environment
const SKY = { top: new THREE.Color("#3f86e0"), hor: new THREE.Color("#dfeaf6"), ground: new THREE.Color("#9aa38f") };
const skyMat = new THREE.ShaderMaterial({
  uniforms: { top: { value: SKY.top }, hor: { value: SKY.hor }, ground: { value: SKY.ground }, sunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz - cameraPosition; gl_Position = projectionMatrix*viewMatrix*w; gl_Position.z = gl_Position.w*0.99999; }`,
  fragmentShader: `uniform vec3 top, hor, ground, sunDir; varying vec3 vW;
    void main(){ vec3 d = normalize(vW); vec3 c = d.y > 0. ? mix(hor, top, pow(d.y, 0.5)) : mix(hor, ground, pow(-d.y, 0.4));
      float s = max(dot(d, sunDir), 0.); c += vec3(1.,0.95,0.85)*(smoothstep(0.9992,0.9996,s)*2.0 + pow(s, 80.)*0.25);
      gl_FragColor = linearToOutputTexel(vec4(c,1.)); }`,
  side: THREE.BackSide, depthWrite: false, fog: false,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(2500, 32, 16), skyMat); sky.userData.nd = "hide"; sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
{ // PMREM environment from a soft gradient dome (no sun disc) -> plastic highlights + ambient
  const envScene = new THREE.Scene();
  const envMat = skyMat.clone(); envMat.fragmentShader = envMat.fragmentShader.replace("gl_FragColor = linearToOutputTexel(vec4(c,1.));", "gl_FragColor = vec4(c,1.);");
  envMat.uniforms = { top: { value: SKY.top }, hor: { value: new THREE.Color("#f2f6fb") }, ground: { value: new THREE.Color("#7d8a6f") }, sunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() } };
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), envMat));
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(envScene, 0.04).texture;
}
const envDay = scene.environment;
function makeEnv(top, hor, ground) {
  const es = new THREE.Scene(), m = skyMat.clone();
  m.fragmentShader = m.fragmentShader.replace("gl_FragColor = linearToOutputTexel(vec4(c,1.));", "gl_FragColor = vec4(c,1.);");
  m.uniforms = { top: { value: new THREE.Color(top) }, hor: { value: new THREE.Color(hor) }, ground: { value: new THREE.Color(ground) }, sunDir: { value: new THREE.Vector3(0, -1, 0) } };
  es.add(new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), m));
  return new THREE.PMREMGenerator(renderer).fromScene(es, 0.04).texture;
}
const envNight = makeEnv("#1a2550", "#2a3766", "#0c0e16"), envDusk = makeEnv("#d98a62", "#ffd6a0", "#5a4a3a"), envDev = makeEnv("#2a1d4a", "#3a3060", "#101018");
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8a7d66, 0.35); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3.0); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

buildWorld(scene, uiScene);
buildShowcase(scene);
buildSets(scene, W);
{ const g = W.clock.g; g.fillStyle = "#111"; g.fillRect(0, 0, 400, 200); g.fillStyle = "#ff4040"; g.font = "bold 150px 'DejaVu Sans Mono', monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("12:07", 200, 106); W.clock.tex.needsUpdate = true; }
// ---- photo studio (x = -2000): warm seamless backdrop for character sheets
const SX = -2000;
{
  const bg = new THREE.CanvasTexture((() => { const c = document.createElement("canvas"); c.width = 8; c.height = 256; const g = c.getContext("2d"); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#f7ead2"); gr.addColorStop(1, "#e3cfac"); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); return c; })());
  bg.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: bg, roughness: 0.95, envMapIntensity: 0.3 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), m); floor.rotation.x = -Math.PI / 2; floor.position.set(SX, 0.02, -10); floor.receiveShadow = true; scene.add(floor);
  // curved cyclorama wall (quarter pipe) so there is no visible floor/wall seam
  const cyc = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, 200, 32, 1, true, Math.PI, Math.PI / 2), m.clone()); cyc.material.side = THREE.BackSide;
  cyc.rotation.z = Math.PI / 2; cyc.position.set(SX, 14, -26); cyc.receiveShadow = true; scene.add(cyc);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), m); wall.position.set(SX, 114, -40); scene.add(wall);
}
// extra lights used per shot: rim (back light) and fill (soft front light, no shadows)
const rim = new THREE.DirectionalLight(0xdfe9ff, 0); scene.add(rim); scene.add(rim.target);
const fill = new THREE.DirectionalLight(0xffeedd, 0); scene.add(fill); scene.add(fill.target);
const CH = { grandpa: makeChar(OUTFITS.grandpa), dev: makeChar(OUTFITS.dev), shadow: makeShadow(OUTFITS.grandpa), kid: makeChar(OUTFITS.patch), patch: makeChar(OUTFITS.patch), max: makeChar(OUTFITS.max), ava: makeChar(OUTFITS.ava), boss: makeChar(OUTFITS.boss), sam: makeChar(OUTFITS.sam), hex: makeChar(OUTFITS.hex) };
for (const c of Object.values(CH)) scene.add(c.root);
CH.kid.root.scale.setScalar(0.72); window.CH = CH;

// ---------------- render targets + passes
const rtColor = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true });   // stencil: episode portals (TOWN ep03 puddles, 7 Dec 2026)
const rtND = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtPost = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType });
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsQuad.frustumCulled = false; fsScene.add(fsQuad);
const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const ndWorld = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vZ; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vZ = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vZ; void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*0.5+0.5, vZ); }`,
  side: THREE.DoubleSide,
});
const compMat = new THREE.ShaderMaterial({
  uniforms: { tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, res: { value: new THREE.Vector2(WIDTH, HEIGHT) }, tanHalf: { value: 0.4 }, aspect: { value: WIDTH / HEIGHT },
    aoR: { value: 1.6 }, aoK: { value: 1.0 }, expo: { value: 1.0 }, sat: { value: 1.08 }, vig: { value: 0.18 }, tint: { value: new THREE.Vector3(1, 1, 1) } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol, tND; uniform vec2 res; uniform float tanHalf, aspect, aoR, aoK, expo, sat, vig; uniform vec3 tint; varying vec2 vUv;
    vec3 posAt(vec2 uv, float d){ vec2 n = uv*2.-1.; return vec3(n.x*tanHalf*aspect*d, n.y*tanHalf*d, -d); }
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0., 1.); }
    void main(){
      vec3 col = texture2D(tCol, vUv).rgb;
      vec4 c = texture2D(tND, vUv); float ao = 1.;
      if (dot(c.rgb, c.rgb) > 0.01 && c.a < 1500.) {
        float d = c.a; vec3 P = posAt(vUv, d); vec3 N = normalize(c.rgb*2.-1.);
        float rad = aoR / (2.*d*tanHalf); float occ = 0.;
        float rot = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))*6.2831;
        for (int i = 0; i < 20; i++) {
          float fi = float(i)+0.5; float r = sqrt(fi/20.)*rad; float a = fi*2.39996 + rot;
          vec2 suv = vUv + vec2(cos(a)/aspect, sin(a))*r;
          vec4 s = texture2D(tND, suv); if (dot(s.rgb, s.rgb) < 0.01) continue;
          vec3 v = posAt(suv, s.a) - P; float vv = dot(v, v);
          occ += max(0., dot(N, v) - 0.015*d) / (vv + 0.05) * (1. - smoothstep(aoR*0.6, aoR*1.6, sqrt(vv)));
        }
        ao = clamp(1. - aoK*occ/20.*1.6, 0.35, 1.);
      }
      col *= ao * expo;
      col = aces(col) * tint;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722)); col = mix(vec3(l), col, sat);
      vec2 qv = (vUv-0.5)*vec2(1.0, 0.7); col *= 1. - vig*dot(qv, qv)*2.2;
      gl_FragColor = vec4(col, 1.);
    }`,
  depthTest: false, depthWrite: false,
});
const dofMat = new THREE.ShaderMaterial({
  uniforms: { tCol: { value: rtPost.texture }, tND: { value: rtND.texture }, res: { value: new THREE.Vector2(WIDTH, HEIGHT) }, cInf: { value: 0 }, focus: { value: 10 }, maxR: { value: 12 } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol, tND; uniform vec2 res; uniform float cInf, focus, maxR; varying vec2 vUv;
    float coc(float z){ return min(cInf*abs(z-focus)/max(z, 0.05), maxR); }
    void main(){
      float zc = texture2D(tND, vUv).a; float cc = coc(zc);
      vec3 acc = texture2D(tCol, vUv).rgb; float ws = 1.;
      if (cInf > 0.3) for (int i = 0; i < 44; i++) {
        float fi = float(i) + 0.5; float r = sqrt(fi/44.)*maxR; float a = fi*2.39996;
        vec2 uv = vUv + vec2(cos(a), sin(a))*r/res;
        float zt = texture2D(tND, uv).a; float ct = coc(zt);
        float w = smoothstep(r-1., r+0.5, ct);
        if (zt > zc + 0.05) w *= smoothstep(r-1., r+0.5, cc);
        acc += texture2D(tCol, uv).rgb*w; ws += w;
      }
      gl_FragColor = linearToOutputTexel(vec4(acc/ws, 1.));
    }`,
  depthTest: false, depthWrite: false,
});
// the composite already applied ACES in display space: treat it as linear for the sRGB encode
function pass(mat, target) { fsQuad.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }
// glow (bloom) for lights, windows, the moon (style 2, hq/STYLE-GUIDE.md): S.bloom = strength (0 = off, the old look), S.bloomT = threshold
const rtDof = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType });
const qW = Math.max(1, Math.round(WIDTH / 4)), qH = Math.max(1, Math.round(HEIGHT / 4));
const rtB1 = new THREE.WebGLRenderTarget(qW, qH, { type: THREE.HalfFloatType }), rtB2 = new THREE.WebGLRenderTarget(qW, qH, { type: THREE.HalfFloatType });
const brightMat = new THREE.ShaderMaterial({ uniforms: { tCol: { value: rtDof.texture }, px: { value: new THREE.Vector2(1 / WIDTH, 1 / HEIGHT) }, thr: { value: 0.72 } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol; uniform vec2 px; uniform float thr; varying vec2 vUv;
    void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 o = vec2(float(i - (i / 2) * 2) - 0.5, float(i / 2) - 0.5) * px * 2.; c += texture2D(tCol, vUv + o).rgb; } c *= 0.25;
      float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(thr, thr + 0.2, l), 1.); }`, depthTest: false, depthWrite: false });
const blurMat = new THREE.ShaderMaterial({ uniforms: { tCol: { value: null }, dir: { value: new THREE.Vector2(1 / qW, 0) } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol; uniform vec2 dir; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tCol, vUv).rgb * 0.2270; float w[4]; w[0] = 0.1945; w[1] = 0.1216; w[2] = 0.0540; w[3] = 0.0162;
      for (int i = 0; i < 4; i++) { vec2 o = dir * float(i + 1) * 1.6; c += (texture2D(tCol, vUv + o).rgb + texture2D(tCol, vUv - o).rgb) * w[i]; } gl_FragColor = vec4(c, 1.); }`, depthTest: false, depthWrite: false });
const glowMat = new THREE.ShaderMaterial({ uniforms: { tCol: { value: rtDof.texture }, tB: { value: rtB1.texture }, k: { value: 0 } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol, tB; uniform float k; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tCol, vUv).rgb, b = texture2D(tB, vUv).rgb; gl_FragColor = linearToOutputTexel(vec4(1. - (1. - c) * (1. - clamp(b * k, 0., 1.)), 1.)); }`, depthTest: false, depthWrite: false });
function glowPass(S) {
  brightMat.uniforms.thr.value = S.bloomT ?? 0.72;   // threshold in linear light (the dof pass writes linear into rtDof)
  pass(brightMat, rtB1);
  for (let it = 0; it < 2; it++) { blurMat.uniforms.tCol.value = rtB1.texture; blurMat.uniforms.dir.value.set((1 + it) / qW, 0); pass(blurMat, rtB2);
    blurMat.uniforms.tCol.value = rtB2.texture; blurMat.uniforms.dir.value.set(0, (1 + it) / qH); pass(blurMat, rtB1); }
  glowMat.uniforms.k.value = S.bloom; pass(glowMat, null);
}

// ---------------- shots
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const L3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const BX = 1000;
function placeChar(c, pos, ry, pose, face, blink = 0, mouth = null) { c.root.visible = true; c.root.position.set(...pos); c.root.rotation.y = ry; c.pose(pose); c.setFace(face, blink, mouth); }

function studioShot(f) {
  for (const c of Object.values(CH)) c.root.visible = false;
  W.skyPanel.visible = false; W.roomPanel.visible = false;
  const S = { sunFrom: [-70, 95, 60], center: [0, 0, -20], shadowR: 45, dof: [0, 10] };
  if (f >= 910 && f < 920) { // lineup: grandpa, dev, shadow, kid + patch
    const v = f - 910; S.cam = null;
    placeChar(CH.grandpa, [SX - 9, 0, -10], 0.15, POSES.idle(0), "smile");
    placeChar(CH.dev, [SX - 3, 0, -10], 0.05, POSES.idle(0), "smug");
    placeChar(CH.shadow, [SX + 3, 0, -10], -0.05, POSES.idle(0), "smile");
    placeChar(CH.patch, [SX + 8.5, 0, -10], -0.15, POSES.idle(0), "smile");
    placeChar(CH.kid, [SX + 11.8, 0, -10], -0.2, POSES.idle(0), "grin");
    S.cam = v === 0 ? { pos: [SX + 1.5, 6, 40], look: [SX + 1.5, 3.6, -10], fov: 34 } : { pos: [SX - 7.5, 5.8, -3.5], look: [SX - 8.4, 5.2, -10], fov: 34 };
    S.dof = [0, 10]; S.studio = true; S.center = [SX, 0, -10]; S.shadowR = 22; S.sunFrom = [-35, 50, 40]; S.hemiI = 0.22;
  } else if (f >= 900 && f < 910) { // Patch turnaround in the studio
    const v = f - 900, ry = [0.0, 0.6, Math.PI, 0.12, 0.75][v];
    const pz = v === 1 ? addPose(POSES.idle(0), POSES.wave(3)) : POSES.idle(0);
    placeChar(CH.patch, [SX, 0, -10], ry, pz, v === 1 ? "grin" : "smile");
    S.cam = v >= 3 ? { pos: [SX, 5.0, -4.0], look: [SX, 4.6, -10], fov: 30 } : { pos: [SX, 4.4, 8], look: [SX, 3.6, -10], fov: 30 };
    S.dof = [0, 10]; S.studio = true; S.center = [SX, 0, -10]; S.shadowR = 14; S.sunFrom = [-35, 50, 40]; S.hemiI = 0.22;
  } else if (f === 0) { // street wide
    placeChar(CH.max, [15.2, 0.5, -1], -0.12, { walk: 1.2, walkAmt: 1 }, "smile");
    placeChar(CH.ava, [-16.5, 0.5, -30], 0.2, { walk: 2.6, walkAmt: 1, phone: true, headPitch: 0.35 }, "smug");
    placeChar(CH.boss, [18.5, 0.5, -44], Math.PI, { walk: 0.4, walkAmt: 1 }, "smile");
    placeChar(CH.sam, [19.5, 0.7, -16], 0, { sit: true, armL: { x: -0.2 }, phone: true, headPitch: 0.3 }, "grin");
    W.skyPanel.visible = true; drawSkyPanel("install", 0.64);
    S.cam = { pos: [13.5, 4.6, 14.5], look: [12, 30, -120], fov: 58 }; S.center = [8, 0, -10]; S.shadowR = 40;
  } else if (f === 1) { // bedroom
    placeChar(CH.max, [BX + 6.2, 2.35, -4.2], -0.2, { sit: true, phone: true, headPitch: 0.12, armL: { x: -0.4, z: -0.35 } }, "shock");
    W.roomPanel.visible = true; drawRoomPanel(); W.roomPanel.position.set(BX + 5.0, 11.7, -4); W.roomPanel.scale.setScalar(0.55);
    S.cam = { pos: [BX + 2.5, 7.6, 11.5], look: [BX + 4.6, 6.6, -6], fov: 50 }; S.center = [BX + 2, 0, -6]; S.shadowR = 20; S.sunFrom = [-40, 70, 60];
  } else if (f >= 5 && f <= 8) { // cast portraits
    const [k, fc] = [["max", "grin"], ["ava", "smug"], ["boss", "smile"], ["sam", "grin"]][f - 5];
    placeChar(CH[k], [6, 0.5, -10], 0.2, { armR: { x: -0.15, z: 0.25 }, armL: { x: 0.1 } }, fc);
    S.cam = { pos: [4.6, 4.6, 4.5], look: [6, 3.6, -10], fov: 34 }; S.dof = [6, 14.6];
  } else if (f >= 2 && f <= 4) { // face close-ups
    const ex = ["smile", "smug", "shock"][f - 2];
    placeChar(CH.max, [6, 0.5, -10], 0.15, { headPitch: 0, headYaw: -0.1, armL: { x: 0.0 }, armR: f === 4 ? { x: -0.4, z: 0.8 } : {} }, ex);
    S.cam = { pos: [5.1, 5.0, 1.8], look: [6, 4.4, -10], fov: 38 }; S.dof = [7, 11.9];
  } else { // clip 100..249: Max walks toward camera, phone buzzes, shock
    const t = f - 100, stop = 62;
    const z = -34 + Math.min(t, stop) * 0.42, walkAmt = t < stop - 4 ? 1 : 1 - ramp(t, stop - 4, stop + 3);
    const phoneUp = t >= 70, look = ss(ramp(t, 70, 80));
    const face = t < 72 ? "smile" : t < 92 ? "smile" : t < 120 ? "shock" : "horror";
    placeChar(CH.max, [16, 0.5, z], 0, { walk: Math.min(t, stop) * 0.42 / 1.5, walkAmt, phone: phoneUp, phoneShake: t >= 92 ? 0.05 * Math.sin(t * 2.1) : 0, headPitch: 0.32 * look - (t >= 92 ? 0.12 : 0),
      armL: t >= 92 ? { x: -0.3, z: -0.7 * ss(ramp(t, 92, 98)) } : {}, shake: t >= 92 && t < 104 ? 1 : 0, t }, face);
    placeChar(CH.ava, [-16.5, 0.5, -46 + t * 0.35], 0, { walk: t * 0.35 / 1.5, walkAmt: 1 }, "smile");
    placeChar(CH.boss, [18.5, 0.5, -60 - t * 0.3], Math.PI, { walk: t * 0.3 / 1.5, walkAmt: 1 }, "smile");
    placeChar(CH.sam, [19.5, 0.7, -16], 0, { sit: true, phone: true, headPitch: 0.3, armL: { x: -0.2 } }, "grin");
    W.skyPanel.visible = t >= 66 && t < 114; if (W.skyPanel.visible) { const k = t < 72 ? 0.4 + 0.6 * ss(ramp(t, 66, 72)) * 1.08 : t >= 106 ? 1 - ss(ramp(t, 106, 113)) : 1; W.skyPanel.scale.setScalar(Math.max(0.001, k)); drawSkyPanel(t < 96 ? "install" : "new", ramp(t, 70, 96)); }
    const c0 = { pos: [12.5, 5.0, 14], look: [15, 5.5, -30], fov: 50 }, c1 = { pos: [13.6, 5.6, 4.5], look: [16, 5.2, -8], fov: 46 };
    const k = ss(ramp(t, 92, 140));
    S.cam = { pos: L3(c0.pos, c1.pos, k), look: L3(c0.look, c1.look, k), fov: c0.fov + (c1.fov - c0.fov) * k };
    S.dof = [k * 4, 14 - 5.5 * k];
    if (t >= 66 && t < 96) S.cam.look = L3(S.cam.look, [6, 40, -120], 0.35 * ss(ramp(t, 66, 74)) * (1 - ss(ramp(t, 86, 96))));
  }
  return S;
}

// ================================================================ EPISODE: Earth Update v1.01 "Shadow Check" (840 frames @ 30 fps)
// Voice (25.4 s): 0.0 Never look | 1.8 Earth update 1.01 | 3.5 shadows log off at 12 | 5.3 At midnight every shadow vanished
// 7.5 Except Patch's | 8.6 followed him home | 9.8 waited outside the bathroom | 11.4 sat on the end of his bed | 12.9 checked the patch notes
// 14.4 Known issue | 16.8 wearing Grandpa's hat | 18.6 same hat Grandpa wore... | 21.3 promised he'd keep watching | 23.6 The Developer left that bug in
// No-clipping rules used below: walkers stay on the empty road (x within +-4 of 0, cars avoided), sitters use seat heights measured
// from the rig (hip = root + 2), the hallway peek stays behind the wall plane and in front of the open door, the dev steps back before turning.
const N_EP = 840, HX = 2000, DX = 3000;
const LOOKS = {
  day:   { top: "#3f86e0", hor: "#dfeaf6", ground: "#9aa38f", fog: [0xdfeaf6, 220, 900], env: () => envDay, hemi: [0xdfeeff, 0x8a7d66, 0.35], sun: [0xfff2e0, 3.0], expo: 1.0, sat: 1.08, tint: [1, 1, 1] },
  night: { top: "#050918", hor: "#1b2650", ground: "#05070c", fog: [0x0f1734, 70, 560], env: () => envNight, hemi: [0x5a6ab0, 0x120e1a, 0.32], sun: [0xa9bdff, 1.7], expo: 1.3, sat: 1.0, tint: [0.94, 0.98, 1.1], lamps: 140 },
  room:  { top: "#050918", hor: "#1b2650", ground: "#05070c", fog: [0x0f1734, 400, 900], env: () => envNight, hemi: [0x5a6ab0, 0x1a1420, 0.22], sun: [0x9fb6ff, 1.1], expo: 1.35, sat: 1.0, tint: [0.97, 0.98, 1.06], room: 45 },
  hall:  { top: "#050918", hor: "#1b2650", ground: "#05070c", fog: [0x0f1734, 400, 900], env: () => envNight, hemi: [0x5a6ab0, 0x1a1420, 0.16], sun: [0x9fb6ff, 0.35], expo: 1.3, sat: 1.0, tint: [0.98, 0.97, 1.04], hall: 70 },
  dusk:  { top: "#e0805c", hor: "#ffd39a", ground: "#5a4a3a", fog: [0xffcf9a, 120, 700], env: () => envDusk, hemi: [0xffd9b0, 0x6a4a3a, 0.5], sun: [0xffb070, 2.6], expo: 1.08, sat: 0.62, tint: [1.1, 1.0, 0.82], lamps: 60 },
  sunset:{ top: "#5a78c8", hor: "#ffb37a", ground: "#6a5a4a", fog: [0xffc49a, 300, 1400], env: () => envDusk, hemi: [0xffd2a8, 0x5a4a5a, 0.45], sun: [0xff9a50, 2.8], expo: 1.05, sat: 1.12, tint: [1.04, 0.98, 0.94] },
  dev:   { top: "#050918", hor: "#1b2650", ground: "#05070c", fog: [0x0f1734, 400, 900], env: () => envDev, hemi: [0x6a5ab0, 0x120e1a, 0.2], sun: [0xb0a0ff, 0.5], expo: 1.25, sat: 1.05, tint: [1.0, 0.97, 1.08], dev: 55 },
};
function applyLook(S) {
  const L = LOOKS[S.look || "day"];
  skyMat.uniforms.top.value.set(L.top); skyMat.uniforms.hor.value.set(L.hor); skyMat.uniforms.ground.value.set(L.ground);
  scene.fog.color.setHex(L.fog[0]); scene.fog.near = L.fog[1]; scene.fog.far = L.fog[2];
  scene.environment = L.env();
  hemi.color.setHex(L.hemi[0]); hemi.groundColor.setHex(L.hemi[1]); hemi.intensity = S.hemiI ?? L.hemi[2];
  sun.color.setHex(L.sun[0]); sun.intensity = S.sunI ?? L.sun[1];
  compMat.uniforms.expo.value = L.expo; compMat.uniforms.sat.value = L.sat; compMat.uniforms.tint.value.set(...L.tint);
  { const G = S.grade || {}; if (G.expo) compMat.uniforms.expo.value *= G.expo; if (G.sat) compMat.uniforms.sat.value *= G.sat;   // style 2 grade (multipliers)
    if (G.tint) compMat.uniforms.tint.value.set(L.tint[0] * G.tint[0], L.tint[1] * G.tint[1], L.tint[2] * G.tint[2]); compMat.uniforms.vig.value = G.vig ?? 0.18; }
  for (const lp of W.lamps) { lp.L.intensity = (L.lamps || 0) * (S.lampMul ? S.lampMul(lp) : 1); lp.head.material.emissiveIntensity = L.lamps ? 2.2 * (S.lampMul ? S.lampMul(lp) : 1) : 0.4; }
  W.roomLamp.intensity = L.room || 0; W.lampShade.material.emissiveIntensity = L.room ? 1.4 : 0.35;
  W.hallLight.intensity = L.hall || 0; W.bathLight.intensity = L.hall ? 55 : 0;
  W.devLight.intensity = L.dev || 0; W.devRgb.intensity = L.dev ? 70 : 0;
  if (S.fog) { scene.fog.near = S.fog[0]; scene.fog.far = S.fog[1]; }
}
function setCast(c, on) { c.root.traverse((m) => { if (m.isMesh && m.material.type !== "MeshBasicMaterial") m.castShadow = on; }); }
function hatOpacity(a) { const m = CH.shadow.hatMat; m.transparent = a < 0.999; m.opacity = a; m.depthWrite = a > 0.5; }
// screen-space overlay: cx, cy in -1..1 (centre of the panel), h = fraction of the screen height
function overlay(m, cx, cy, h) {
  const d = 5, H = 2 * d * Math.tan((camera.fov * Math.PI) / 360), Wd = H * camera.aspect;
  m.scale.setScalar((h * H) / m.geometry.parameters.height);
  m.position.copy(camera.position).add(new THREE.Vector3((cx * Wd) / 2, (cy * H) / 2, -d).applyQuaternion(camera.quaternion));
  m.quaternion.copy(camera.quaternion); m.visible = true;
}
const HEADF = "Anton, 'Inter', sans-serif", BODYF = "'Inter', 'DejaVu Sans', sans-serif";
function paintChip(text, red, flash) {
  const P = W.ov.chip.userData.P, g = P.g; g.clearRect(0, 0, 1024, 300);
  g.fillStyle = "rgba(10,12,24,0.82)"; rr(g, 212, 40, 600, 220, 60); g.fill();
  g.lineWidth = 10; g.strokeStyle = red ? "#ff4a3d" : "#7f93ff"; rr(g, 212, 40, 600, 220, 60); g.stroke();
  g.fillStyle = red ? (flash ? "#ffffff" : "#ff4a3d") : "#e8ecff"; g.font = `150px ${HEADF}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 512, 158);
  P.tex.needsUpdate = true;
}
function paintPhone(t) { // t = frames since the phone came up
  const P = W.ov.phone.userData.P, g = P.g, w = 720, h = 1280; g.clearRect(0, 0, w, h);
  g.fillStyle = "#17181f"; rr(g, 20, 20, w - 40, h - 40, 90); g.fill();
  g.fillStyle = "#0d1020"; rr(g, 48, 48, w - 96, h - 96, 66); g.fill();
  g.fillStyle = "#17181f"; rr(g, w / 2 - 90, 62, 180, 36, 18); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(560, 48); g.lineTo(470, 260); g.lineTo(520, 330); g.lineTo(410, 520); g.moveTo(470, 260); g.lineTo(380, 290); g.stroke();
  g.fillStyle = "#2f6fd6"; rr(g, 80, 140, w - 160, 150, 30); g.fill();
  g.fillStyle = "#ffffff"; g.textAlign = "left"; g.textBaseline = "middle"; g.font = `64px ${HEADF}`; g.fillText("EARTH v1.01", 116, 196);
  g.font = `600 34px ${BODYF}`; g.fillStyle = "#cfe0ff"; g.fillText("PATCH NOTES", 118, 252);
  const rows = [["✓", "Shadows now log off", "at 12:00 AM", "#3fbf5f"], ["✓", "Fixed: mirrors lagging", "by one second", "#3fbf5f"], ["⚠", "Known issue: some", "shadows refuse to log off", "#ff4a3d"]];
  rows.forEach((r, i) => {
    const k = ss(ramp(t, 4 + i * 9, 10 + i * 9)); if (k <= 0) return; const y = 360 + i * 230;
    g.globalAlpha = k; const hot = i === 2 && t > 30;
    g.fillStyle = hot ? "rgba(255,74,61,0.18)" : "rgba(255,255,255,0.06)"; rr(g, 80, y, w - 160, 200, 28); g.fill();
    if (hot) { g.lineWidth = 6; g.strokeStyle = "#ff4a3d"; rr(g, 80, y, w - 160, 200, 28); g.stroke(); }
    g.fillStyle = r[3]; g.font = `bold 64px ${BODYF}`; g.fillText(r[0], 110, y + 100);
    g.fillStyle = "#ffffff"; g.font = `700 40px ${BODYF}`; g.fillText(r[1], 190, y + 72, w - 300); g.fillStyle = hot ? "#ffb4ad" : "#b9c2dc"; g.fillText(r[2], 190, y + 128, w - 300);
    g.globalAlpha = 1;
  });
  P.tex.needsUpdate = true;
}
function paintIssue() { const P = W.ov.issue.userData.P; paintPanel(P.g, 1024, 600, { phase: "issue", ver: "v1.01", label: "KNOWN ISSUE · WON'T FIX", body: "Some shadows refuse to log off." }); P.tex.needsUpdate = true; }
function paintSky(phase, pct) { const P = W.skyPanel.userData.P; paintPanel(P.g, 1024, 600, { phase, pct, ver: "v1.01", body: "Shadows now log off at 12:00 AM." }); P.tex.needsUpdate = true; }
function paintCard(k) {
  const P = W.ov.card.userData.P, g = P.g; g.clearRect(0, 0, 1024, 512);
  g.globalAlpha = k; g.fillStyle = "rgba(8,10,22,0.78)"; rr(g, 40, 40, 944, 432, 70); g.fill();
  g.lineWidth = 10; g.strokeStyle = "#ffd84a"; rr(g, 40, 40, 944, 432, 70); g.stroke();
  g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `120px ${HEADF}`; g.fillText("WOULD YOU LET", 512, 160); g.fillStyle = "#ffd84a"; g.fillText("IT STAY?", 512, 290);
  g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(512 - 46, 380); g.lineTo(512 + 46, 380); g.lineTo(512, 440); g.closePath(); g.fill();
  g.globalAlpha = 1; P.tex.needsUpdate = true;
}
function paintDev(stamp) {
  const P = W.devScreen, g = P.g, w = 1024, h = 640; g.fillStyle = "#0e1424"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#1c2440"; g.fillRect(0, 0, w, 70); g.fillStyle = "#c78bff"; g.font = `40px ${HEADF}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("EARTH · BUG TRACKER", 30, 36);
  g.fillStyle = "#ffffff"; g.font = `64px ${HEADF}`; g.fillText("BUG #0101", 40, 140);
  g.font = `600 34px ${BODYF}`; g.fillStyle = "#9fb0d8";
  [["Title", "One shadow won't log off"], ["Reported by", "Patch"], ["Shadow owner", "Grandpa"], ["Priority", "—"]].forEach(([a, b], i) => { g.fillStyle = "#7f8db3"; g.fillText(a, 40, 230 + i * 62); g.fillStyle = "#ffffff"; g.fillText(b, 300, 230 + i * 62); });
  if (stamp > 0) {
    g.save(); g.translate(760, 470); g.rotate(-0.18); const s = 1 + 0.6 * (1 - ss(stamp)); g.scale(s, s); g.globalAlpha = Math.min(1, stamp * 2);
    g.strokeStyle = "#3fbf5f"; g.lineWidth = 12; rr(g, -230, -80, 460, 160, 24); g.stroke(); g.fillStyle = "#3fbf5f"; g.font = `82px ${HEADF}`; g.textAlign = "center"; g.fillText("WON'T FIX ♥", 0, 6); g.restore();
  }
  P.tex.needsUpdate = true;
}
const walkP = (dist, amt = 1) => POSES.walk(dist * 1.3, amt);
const bedSit = { hipLX: -1.55, hipRX: -1.55, knL: 0, knR: 0, shLX: -0.5, shRX: -0.5, elL: -0.75, elR: -0.75, shLZ: -0.08, shRZ: 0.08 };
const edgeSit = () => POSES.sit();
const lerp = (a, b, t) => a + (b - a) * t;

function showShot(f) { // prop showcase stills (950-954)
  for (const c of Object.values(CH)) c.root.visible = false;
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  const X = SHOW.SX, RX = SHOW.RX, v = f - 950;
  const S = { look: "day", dof: [0, 10], ov: [], center: [X, 0, -30], shadowR: 55, sunFrom: [-60, 48, 35] };
  const night = false, room = v === 6 || v === 7;
  for (const l of SHOW.lamps) l.intensity = night ? 160 : 0;
  for (const l of SHOW.room) l.intensity = room ? l.userData.on : 0;
  const CZ = SHOW.CZ, S2c = 100;
  if (v === 0) { S.cam = { pos: [X + 210, 230, CZ + 230], look: [X - 5, 0, CZ + 20], fov: 55 }; S.center = [X, 0, CZ + 20]; S.shadowR = 260; S.fog = [700, 1800]; }
  if (v === 1) { S.cam = { pos: [X - 4, 6.5, CZ + 52], look: [X + 2, 6, CZ - 30], fov: 62 }; S.center = [X, 0, CZ]; S.shadowR = 60; }
  if (v === 2) { S.cam = { pos: [X - 55, 8.5, CZ - 13], look: [X - 55, 3, CZ - 52], fov: 62 }; S.center = [X - 55, 0, CZ - 40]; S.shadowR = 50; }
  if (v === 3) { S.cam = { pos: [X - 46, 3.2, CZ - 52], look: [X - 55, 5, CZ - 48], fov: 52 }; S.center = [X - 55, 0, CZ - 48]; S.shadowR = 20; }
  if (v === 4) { S.cam = { pos: [X - 30, 6, S2c + 13], look: [X - 36, 7, S2c - 33], fov: 66 }; S.center = [X, 0, S2c]; S.shadowR = 70; }
  if (v === 5) { S.cam = { pos: [X - 95, 8, CZ - 12], look: [X - 100, 4, CZ - 50], fov: 60 }; S.center = [X - 100, 0, CZ - 50]; S.shadowR = 40; }
  const views = { shop: { pos: [X + 4, 6.5, 48], look: [X - 4, 6, -20], fov: 62 }, houses: { pos: [X + 3, 6, -76], look: [X - 6, 3, -150], fov: 60 } };
  const ext = { 8: ["day", "shop"], 9: ["night", 0], 10: ["night", "shop"], 11: ["night", 2], 12: ["night", "houses"], 13: ["sunset", 1], 14: ["day", "houses"], 15: ["sunset", 0] };
  if (ext[v]) { const [lk, src] = ext[v]; S.look = lk;
    if (typeof src === "string") { S.cam = views[src]; S.center = [X, 0, src === "shop" ? 15 : -115]; S.shadowR = 70; }
    else { const B = showShot(950 + src); S.cam = B.cam; S.center = B.center; S.shadowR = B.shadowR; S.fog = lk === "night" ? null : B.fog; }
    if (lk === "night") { S.sunFrom = [30, 45, -90]; const t = new THREE.Vector3(...S.cam.look), far = src === 0;
      const ls = SHOW.lamps.map((l) => [l, l.position.distanceTo(t)]).sort((a2, b2) => a2[1] - b2[1]);
      ls.forEach(([l], k) => { l.visible = far || k < 14; l.intensity = far ? 900 : 170; l.distance = far ? 60 : 40; }); }
    if (lk === "sunset") S.sunFrom = [-90, 22, 30];
    return S; }
  for (const l of SHOW.lamps) l.visible = false;
  if (room) { S.look = "room"; S.sunFrom = [20, 30, 40]; S.sunI = 0.35; S.center = [RX, 0, -1]; S.shadowR = 24;
    S.cam = v === 6 ? { pos: [RX + 13.5, 11, 4.5], look: [RX - 4, 4, -6], fov: 64 } : { pos: [RX - 12.5, 8.5, 12.5], look: [RX + 5, 3.5, -8], fov: 62 }; }
  return S;
}
function charShot(f) { // character review stills (970-991)
  for (const c of Object.values(CH)) c.root.visible = false;
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false; for (const l of SHOW.lamps) l.visible = false;
  const X = SHOW.SX, CZ = SHOW.CZ, v = f - 970;
  if (v === 0) { // cast lineup on the park-side sidewalk
    const S = { look: "day", dof: [0, 10], ov: [], center: [X - 47, 0, CZ - 12], shadowR: 25, sunFrom: [-60, 48, 45] };
    const row = [["patch", -52.4, -10.8, "grin"], ["ava", -48, -10.8, "wink"], ["sam", -43.6, -10.8, "laugh"], ["boss", -50.2, -14.6, "smile"], ["dev", -45.8, -14.6, "smug"], ["grandpa", -41.4, -14.6, "smile"]];
    row.forEach(([k, x, z, e], i) => placeChar(CH[k], [X + x, 0.5, CZ + z], 0.12 - 0.05 * i, POSES.idle(i * 20), e));
    S.cam = { pos: [X - 46.8, 5.6, CZ + 20], look: [X - 46.8, 4.0, CZ - 12], fov: 46 }; return S;
  }
  const S = { look: "day", studio: true, dof: [0, 10], ov: [], center: [SX, 0, -10], shadowR: 14, sunFrom: [-35, 50, 40], hemiI: 0.22 };
  const close = { pos: [SX, 5.0, -4.0], look: [SX, 4.6, -10], fov: 30 };
  if (v <= 12) { placeChar(CH.patch, [SX, 0, -10], 0.12, POSES.idle(0), EXPRESSIONS[v - 1]); S.cam = close; return S; }
  if (v <= 17) { placeChar(CH.patch, [SX, 0, -10], 0.12, POSES.idle(0), "smile", 0, VISEMES[v - 13]); S.cam = close; return S; }
  if (v === 22) { // scale check: Patch at the CAFE door and next to a bench
    const X = SHOW.SX; const T = { look: "day", dof: [0, 10], ov: [], center: [X - 17, 0, -34], shadowR: 20, sunFrom: [-60, 48, 45] };
    placeChar(CH.patch, [X - 16.4, 0.5, -37.3], Math.PI / 2 - 0.4, POSES.idle(0), "smile");
    T.cam = { pos: [X - 4, 5.2, -29], look: [X - 17, 4.6, -36], fov: 50 }; return T;
  }
  if (v === 24 || v === 25) { placeChar(CH.ava, [SX, 0, -10], v === 24 ? 0.0 : Math.PI + 0.5, POSES.idle(0), "smile"); S.cam = { pos: [SX, 4.4, 8], look: [SX, 3.6, -10], fov: 30 }; return S; }
  if (v === 23) { placeChar(CH.ava, [SX, 0, -10], 0.45, addPose(POSES.idle(0), POSES.wave(3)), "grin"); S.cam = { pos: [SX, 4.4, 8], look: [SX, 3.6, -10], fov: 30 }; return S; }
  const who = ["ava", "sam", "boss", "dev"][v - 18];
  placeChar(CH[who], [SX, 0, -10], 0.55, POSES.idle(0), "smile"); S.cam = close; return S;
}
function clipShot(f) { // motion-pack test clips: 1000-1119 park, 1200-1319 shop street
  const A = f < 1200, t = A ? f - 1000 : f - 1200, k = t / 119;
  const S = showShot(950); S.motion = true; S.t = t / 30; for (const l of SHOW.lamps) l.visible = false;
  const X = SHOW.SX, CZ = SHOW.CZ;
  if (A) { S.cam = { pos: [X - 55 + 6 * k, 8.5 - 1.2 * k, CZ - 13 - 12 * k], look: [X - 55, 5.5, CZ - 50], fov: 62 }; S.center = [X - 55, 0, CZ - 40]; S.shadowR = 50; S.fog = null; }
  else { S.cam = { pos: [X - 12, 7, 62 - 8 * k], look: [X - 1, 6.5, CZ], fov: 60 }; S.center = [X, 0, 10]; S.shadowR = 70; S.fog = null; }
  return S;
}
const PX = { built: false };
function physShot(f) { // physics demos: 1500 phone drop, 1600 ball hits boxes, 1700 Patch slips
  const X = SHOW.SX, d = Math.floor((f - 1500) / 100), t = ((f - 1500) % 100) / 30;
  if (!PX.built) { PX.phone = PR.phoneProp(); PX.ball = PR.ball(); PX.crates = []; for (let i = 0; i < 6; i++) PX.crates.push(PR.crate()); for (const o of [PX.phone, PX.ball, ...PX.crates]) { o.visible = false; scene.add(o); } PX.built = true; }
  for (const o of [PX.phone, PX.ball, ...PX.crates]) o.visible = false;
  const S = showShot(950); S.fog = null; S.pt = t; for (const l of SHOW.lamps) l.visible = false;
  if (d === 0) {
    placeChar(CH.patch, [X - 13, 0.5, 8], Math.PI / 2, addPose(POSES.idle(0), POSES.shock()), t > 0.15 ? "shock" : "smile");
    PX.phone.visible = true; PX.phone.position.set(X - 11.2, 3.3, 8.6); PX.phone.rotation.set(0.3, 0.4, 0);
    S.physics = { id: "phone", ground: 0.5, bodies: [{ obj: PX.phone, mass: 0.2, vel: [1.5, 3, 0.6], spin: [7, 2, 5], bounce: 0.35 }] };
    S.cam = { pos: [X - 4, 4.2, 16], look: [X - 11.5, 2.2, 8.5], fov: 44 }; S.center = [X - 11, 0, 8]; S.shadowR = 15;
  } else if (d === 1) {
    const base = [X + 13.5, 0.5, 33]; let k = 0;
    for (const [dx, dy, dz] of [[-1.7, 0, 0], [0, 0, 0], [1.7, 0, 0], [-0.85, 1.6, 0], [0.85, 1.6, 0], [0, 3.2, 0]]) { const c = PX.crates[k++]; c.visible = true; c.position.set(base[0] + dz, base[1] + dy, base[2] + dx); c.rotation.set(0, 0, 0); }
    PX.ball.visible = true; PX.ball.position.set(X + 9.2, 0.5, 33.6); PX.ball.rotation.set(0, 0, 0);
    S.physics = { id: "crates", ground: 0.5, bodies: [{ obj: PX.ball, mass: 3, shape: "sphere", vel: [26, 3, 0], spin: [0, 0, -20], bounce: 0.5 }, ...PX.crates.map((c) => ({ obj: c, mass: 0.6, bounce: 0.15, friction: 0.5 }))] };
    S.cam = { pos: [X - 1, 6, 48], look: [X + 13, 2.5, 32], fov: 46 }; S.center = [X + 13, 0, 32]; S.shadowR = 15;
  } else {
    placeChar(CH.patch, [X - 12.5, 1.0, 26], 0, t > 0.05 ? POSES.shock() : POSES.walk(0.8), t > 0.05 ? "shock" : "smile");
    S.physics = { id: "slip4", ground: 0.5, bodies: [{ obj: CH.patch.root, mass: 5, size: CHAR_BOX, vel: [0, 4, 3.5], spin: [-4.4, 0, 0.25], bounce: 0.02, friction: 0.8 }] };
    S.cam = { pos: [X - 1, 4.6, 40], look: [X - 12.5, 2.2, 25], fov: 46 }; S.center = [X - 12.5, 0, 25]; S.shadowR = 15;
  }
  return S;
}
function shot(f) {
  if (EP && EP.shot) { const r = EP.shot(f, EPAPI); if (r) return r; }
  if (f >= 1500 && f < 1800) return physShot(f);
  if (f >= 1000 && f < 1400) return clipShot(f);
  if (f >= 970 && f < 1000) return charShot(f);
  if (f >= 950 && f < 970) return showShot(f);
  if (f >= 900) { const S = studioShot(f); S.look = "day"; return S; }
  for (const c of Object.values(CH)) c.root.visible = false;
  for (const k of ["ava", "boss", "sam", "patch", "kid", "grandpa", "dev"]) setCast(CH[k], true);
  W.skyPanel.visible = false; W.roomPanel.visible = false; for (const m of Object.values(W.ov)) m.visible = false;
  CH.shadow.hat.visible = true; hatOpacity(1); W.door.rotation.y = -1.0;
  const S = { look: "night", sunFrom: [18, 42, -90], center: [0, 0, -44], shadowR: 30, dof: [0, 10], ov: [] };
  const blink = (k) => ((f + k) % 97 < 4 ? 1 : 0);
  if (f < 52) { // 1: Patch walks down the empty road at night, long moon shadow in front of him
    const d = f * 0.2, z = -54 + d;
    placeChar(CH.patch, [0, 0, z], 0, POSES.walk(d * 1.3), "smile");
    S.cam = { pos: [3.4, 2.3, -29.5 + f * 0.02], look: [0, 3.6, -50], fov: 50 }; S.dof = [2.2, (-29.5 + f * 0.02) - z];
  } else if (f < 150) { // 2: he stops, looks up: the Earth Update pop-up in the sky
    const k = ss(ramp(f, 52, 64)), up = ss(ramp(f, 56, 72));
    placeChar(CH.patch, [0, 0, -43.6], 0, addPose(mixPose(POSES.walk(10.4 * 1.3), POSES.idle(f), k), { neckX: -0.5 * up }), f > 112 ? "shock" : "smile");
    W.skyPanel.visible = true; W.skyPanel.position.set(0, 112, 260);
    W.skyPanel.scale.setScalar(Math.max(0.001, ss(ramp(f, 54, 64)) * 1.25));
    if (f < 96) paintSky("install", ramp(f, 60, 94)); else paintSky("new");
    S.cam = { pos: [0.25, 6.8, -52.5], look: [0, 34 + 24 * up, 260], fov: 58 }; S.center = [0, 0, -40];
  } else if (f < 220) { // 3: wide: the clock hits midnight and every shadow in town switches off - except Patch's
    const gone = { ava: 176, boss: 183, sam: 190 };
    placeChar(CH.patch, [0, 0, -43.6], 0, addPose(POSES.idle(f), { neckY: 0.25 * Math.sin(f * 0.05) }), f > 194 ? "shock" : "smile");
    placeChar(CH.ava, [-15.5, 0.5, -40], Math.PI / 2 - 0.3, addPose(POSES.idle(f + 9), { neckX: f > gone.ava ? 0.4 : 0 }), f > gone.ava + 2 ? "shock" : "smile");
    placeChar(CH.boss, [15.5, 0.5, -50], -Math.PI / 2 + 0.3, addPose(POSES.idle(f + 30), { neckX: f > gone.boss ? 0.4 : 0 }), f > gone.boss + 2 ? "shock" : "smile");
    placeChar(CH.sam, [16, 0.5, -34], -Math.PI / 2 + 0.5, addPose(POSES.idle(f + 50), { neckX: f > gone.sam ? 0.4 : 0 }), f > gone.sam + 2 ? "shock" : "grin");
    for (const [k, g] of Object.entries(gone)) setCast(CH[k], f < g);
    const mid = f >= 168;
    S.ov.push(() => { paintChip(mid ? "12:00 AM" : "11:59 PM", mid, mid && f < 176 && f % 4 < 2); overlay(W.ov.chip, 0, 0.62, 0.075); });
    const k = ss(ramp(f, 150, 220));
    S.cam = { pos: [5, 25 - 2 * k, -12 - 2 * k], look: [0, 0, -44], fov: 74 }; S.center = [0, 0, -42]; S.shadowR = 32;
  } else if (f < 258) { // 4: close: his shadow is still there. The streetlamp flickers.
    const sh = ss(ramp(f, 228, 236));
    placeChar(CH.patch, [0, 0, -43.6], 0, addPose(mixPose(POSES.idle(f), POSES.shock(), 0.6 * sh), { neckX: 0.42 }), f < 228 ? "smile" : "horror");
    S.lampMul = (lp) => (Math.abs(lp.L.position.z + 42) < 2 && f > 238 && (f % 7 < 2 || f % 11 === 0) ? 0.08 : 1);
    S.cam = { pos: [2.4, 6.4 - (f - 220) * 0.01, -35.8], look: [0, 2.6, -42.6], fov: 52 }; S.dof = [2.5, 9.0]; S.center = [0, 0, -42]; S.shadowR = 16;
  } else if (f < 286) { // 5: it followed him home
    const t = f - 258, d = 10 + t * 0.34, z = -66 + t * 0.34;
    const back = Math.sin(Math.PI * ramp(t, 6, 20));
    placeChar(CH.patch, [0, 0, z], 0, addPose(POSES.walk(d * 1.3), { neckY: 0.75 * back }), "horror");
    placeChar(CH.shadow, [-0.4, 0, z - 8.5], 0, POSES.walk((d - 3) * 1.3), "smile"); CH.shadow.hat.visible = false;
    S.cam = { pos: [5.2, 4.3, z + 13.5], look: [0.4, 4.2, z - 6], fov: 50 }; S.dof = [1.8, 14.2]; S.center = [0, 0, z - 3]; S.shadowR = 20;
  } else if (f < 336) { // 6: it waited outside the bathroom
    S.look = "hall";
    placeChar(CH.patch, [HX - 1.6, 0, -7.6], 0, addPose(POSES.idle(f), { neckY: 0.62, shLZ: 0.02, shRZ: -0.02, waistY: 0.12 }), "horror");
    placeChar(CH.shadow, [HX + 5, 0, -3.6], -Math.PI / 2 + 0.35, POSES.idle(0), "smile"); CH.shadow.hat.visible = false;
    S.cam = { pos: [HX + 2.2, 6.4, 13.5 - (f - 286) * 0.03], look: [HX + 2.4, 5.0, -5], fov: 56 }; S.center = [HX, 0, -4]; S.shadowR = 16; S.sunFrom = [10, 30, 40];
  } else if (f < 426) { // 7-8: in bed. It sits on the end of his bed. He checks the patch notes.
    S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [BX + 4, 0, -6]; S.shadowR = 20;
    const phone = f >= 381;
    placeChar(CH.patch, [BX + 7, 0.5, -10], 0, phone ? addPose(bedSit, { shRX: -0.95, shRZ: -0.3, elR: -1.35, wrR: 0.15, neckX: 0.3, phone: true }) : addPose(bedSit, { neckX: 0.1 }), phone ? "shock" : "horror", blink(3));
    placeChar(CH.shadow, [BX + 7, 1.75, 0.6], 0, edgeSit(), "smile"); CH.shadow.hat.visible = false;
    if (!phone) { const u = f - 336; S.cam = { pos: [BX + 0.5 + u * 0.03, 6.6 - u * 0.006, 9.5 - u * 0.05], look: [BX + 7, 4.4, -4.5], fov: 54 }; S.dof = [1.2, 16 - u * 0.04]; }
    else {
      const u = f - 381; S.cam = { pos: [BX + 3.4 + u * 0.02, 6.9 - u * 0.01, -3.2 - u * 0.025], look: [BX + 7, 4.7, -10], fov: 42 }; S.dof = [7, 3.0];
      S.ov.push(() => { paintPhone(f - 381); overlay(W.ov.phone, 0, 0.12 - 0.15 * (1 - ss(ramp(f, 381, 389))), 0.6); });
    }
  } else if (f < 498) { // 9: KNOWN ISSUE, over his shoulder at the thing on his bed
    S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [BX + 4, 0, -6]; S.shadowR = 20;
    placeChar(CH.patch, [BX + 7, 0.5, -10], 0, addPose(bedSit, { neckX: 0.05 }), "horror");
    placeChar(CH.shadow, [BX + 7, 1.75, 0.6], 0, edgeSit(), "smile"); CH.shadow.hat.visible = false;
    const k = ss(ramp(f, 428, 436));
    S.ov.push(() => { paintIssue(); overlay(W.ov.issue, 0, 0.5, 0.25 * Math.max(0.02, k)); });
    S.cam = { pos: [BX + 5.4 + (f - 426) * 0.012, 7.6 - (f - 426) * 0.012, -12.4], look: [BX + 7.3, 4.0, 1], fov: 52 - (f - 426) * 0.06 }; S.dof = [1.5, 13];
  } else if (f < 530) { // 10: the reveal: Grandpa's hat on the shadow
    S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [BX + 6, 0, -4]; S.shadowR = 16;
    placeChar(CH.patch, [BX + 7, 0.5, -10], 0, bedSit, "shock");
    placeChar(CH.shadow, [BX + 7, 1.75, 0.6], 0, edgeSit(), "smile"); hatOpacity(ss(ramp(f, 500, 518)));
    const k = ss(ramp(f, 498, 530));
    S.cam = { pos: [BX + 7.5, 6.7, 7.6 - 1.2 * k], look: [BX + 7.0, 6.6, 0.6], fov: 34 - 6 * k }; S.dof = [3, 7.0 - 1.2 * k];
    S.fill = 0.6; S.fillFrom = [-6, 6, 14]; S.rim = 1.4; S.rimFrom = [-12, 10, -20];
  } else if (f < 555) { // 10b: the same hat in Grandpa's photo on the nightstand
    S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [BX + 12, 0, -9]; S.shadowR = 10;
    const k = ss(ramp(f, 530, 555));
    S.cam = { pos: [BX + 11.65 + 0.3 * k, 4.2, -6.36 - 0.6 * k], look: [BX + 13.2, 3.55, -9.6], fov: 30 }; S.dof = [3, 3.6 - 0.6 * k]; S.fill = 0.8; S.fillFrom = [-14, 8, 18];
  } else if (f < 638) { // 11: flashback, warm and faded: Grandpa walks little Patch home, holding hands
    S.look = "dusk"; S.sunFrom = [30, 24, -90];
    const t = f - 555, d = t * 0.13, z = -80 + d;
    const gw = addPose(POSES.walk(d * 1.3, 0.8), { shLX: 0, shLZ: -0.2, elL: -0.05, waistY: 0 }), kw = addPose(POSES.walk(d * 1.3 + 1.6, 0.9), { shRX: 0, shRZ: 1.06, elR: 0, waistY: 0 });
    gw.shLX = 0; gw.shLZ = -0.2; gw.elL = -0.05; gw.waistY = 0; kw.shRX = 0; kw.shRZ = 1.06; kw.elR = 0; kw.waistY = 0;
    placeChar(CH.grandpa, [0.46, 0, z], 0, gw, "smile", blink(11));
    placeChar(CH.kid, [-3.5, 0, z], 0, kw, "grin", blink(40));
    S.cam = { pos: [-3.0, 4.8, z + 17.5], look: [-0.9, 3.4, z - 2], fov: 44 }; S.dof = [1.6, 17]; S.center = [0, 0, z]; S.shadowR = 20;
  } else { // 12-14: he sleeps. The shadow keeps watching. (13: the Developer, 704-764)
    if (f >= 704 && f < 764) {
      S.look = "dev"; S.sunFrom = [10, 30, 30]; S.center = [DX, 0, -8]; S.shadowR = 16;
      const t = f - 704, back = ss(ramp(t, 36, 44)), turn = ss(ramp(t, 44, 56)), drop = ss(ramp(t, 32, 38));
      const typing = { shLX: -1.45, shRX: -1.45, elL: -0.15, elR: -0.15, shLZ: 0.05, shRZ: -0.05, wrL: 0.1 * Math.sin(t * 1.9), wrR: 0.1 * Math.sin(t * 2.3 + 1) };
      const pz = mixPose(addPose(POSES.idle(f), typing), POSES.idle(f), drop);
      placeChar(CH.dev, [DX, 0, lerp(-7.4, -6.0, back)], lerp(Math.PI, 0.35, turn), pz, turn > 0.5 ? "smug" : "smile", blink(5));
      paintDev(ramp(t, 22, 30));
      S.cam = { pos: [DX - 3.6 + t * 0.03, 6.2 - t * 0.008, 2.6 - t * 0.04], look: [DX - 0.2, 5.4, -10.5], fov: 46 }; S.dof = [1.2, 9];
    } else {
      S.look = "room"; S.sunFrom = [-30, 30, -45]; S.center = [BX + 6, 0, -5]; S.shadowR = 20;
      const turnH = ss(ramp(f, 650, 680));
      placeChar(CH.patch, [BX + 7, 0.5, -10], 0, addPose(bedSit, { shLX: 0.15, shRX: 0.15, elL: -0.9, elR: -0.9, neckX: 0.3, neckZ: 0.22 }), "sleep");
      placeChar(CH.shadow, [BX + 7, 1.75, 0.6], 0, addPose(edgeSit(), { neckY: -0.75 * turnH, waistY: -0.2 * turnH }), "smile");
      const end = f >= 764, k = ss(ramp(f, 638, 840));
      S.cam = { pos: [BX + 12.6 - 0.6 * k, 7.2 + 0.8 * k, 10.5 + 1.5 * k], look: [BX + 6.8, 4.3, -4], fov: 52 }; S.dof = [1.0, 15];
      if (end) S.ov.push(() => { paintCard(ss(ramp(f, 768, 778))); overlay(W.ov.card, 0, 0.34, 0.2 * (0.8 + 0.2 * ss(ramp(f, 768, 778)))); });
    }
  }
  return S;
}

let lastSunKey = "";
// stageFrame = everything renderFrame does before drawing (shot + motion + physics + look + camera + UI overlays).
// 🔴 The checks (clipcheck.mjs) use it too, so they see exactly what gets rendered (physics bodies, moving props, panels).
window.stageFrame = (f) => {
  const S = shot(f);
  motion(scene, SHOW, !!S.motion, S.t ?? f / 30);
  physics(scene, S.physics || null, S.pt ?? 0);
  applyLook(S); if (S.studio) { sun.color.setHex(0xfff2e0); }
  camera.position.set(...S.cam.pos); sky.position.copy(camera.position); camera.lookAt(...S.cam.look); camera.fov = S.cam.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  for (const p of [W.skyPanel, W.roomPanel]) p.quaternion.copy(camera.quaternion);
  for (const fn of S.ov || []) fn();
  return S;
};
window.CHK = { THREE, scene, uiScene, camera, W, SHOW, LOOKS };
window.renderFrame = (f, qual = 0.95) => {
  const S = window.stageFrame(f);
  const key = JSON.stringify([S.center, S.shadowR, S.sunFrom]);
  if (key !== lastSunKey) {
    const c = new THREE.Vector3(...S.center); sun.target.position.copy(c); sun.position.copy(c).add(new THREE.Vector3(...S.sunFrom)); sun.target.updateMatrixWorld();
    const sc = sun.shadow.camera, r = S.shadowR; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = 400; sc.updateProjectionMatrix();
    skyMat.uniforms.sunDir.value.set(...S.sunFrom).normalize(); lastSunKey = key;
  }
  { const c = new THREE.Vector3(...S.center);
    rim.intensity = S.rim ?? (S.studio ? 3.4 : 0); rim.position.copy(c).add(new THREE.Vector3(...(S.rimFrom || [25, 30, -40]))); rim.target.position.copy(c); rim.target.updateMatrixWorld();
    fill.intensity = S.fill ?? (S.studio ? 0.45 : 0); fill.position.copy(c).add(new THREE.Vector3(...(S.fillFrom || [40, 15, 40]))); fill.target.position.copy(c); fill.target.updateMatrixWorld();
    if (S.studio) { sun.intensity = S.sunI ?? 3.4; hemi.intensity = S.hemiI ?? 0.35; } }
  // colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // normal / depth
  const saved = [], fog = scene.fog; scene.fog = null;
  scene.traverse((o) => { if (!o.isMesh) return; saved.push([o, o.material, o.visible]); const nd = o.userData.nd || "world"; if ((nd === "hide" && !o.userData.ndDraw) || nd === "skip") o.visible = false; else o.material = ndWorld; });   // ndDraw: hidden from the checks, drawn here (a CPU-skinned GLB: its invisible proxies are what the gate checks)
  renderer.setRenderTarget(rtND); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
  for (const [o, m, v] of saved) { o.material = m; o.visible = v; }
  scene.fog = fog;
  // composite + dof + UI
  compMat.uniforms.tanHalf.value = Math.tan((camera.fov * Math.PI) / 360);
  pass(compMat, rtPost);
  dofMat.uniforms.cInf.value = S.dof[0] * SC; dofMat.uniforms.focus.value = S.dof[1]; dofMat.uniforms.maxR.value = Math.max(1, S.dof[0] * SC * 1.5);
  if (S.bloom > 0) { pass(dofMat, rtDof); glowPass(S); } else pass(dofMat, null);
  renderer.autoClear = false; renderer.render(uiScene, camera); renderer.autoClear = true;
  return canvas.toDataURL("image/jpeg", qual);
};
const EPAPI = { THREE, CH, W, SHOW, PR, makeChar, OUTFITS, scene, SX, POSES, addPose, mixPose, EXPRESSIONS, VISEMES, blinkAt, placeChar, showShot, overlay, CHAR_BOX, camera,
  SETS, ss, ramp, lerp, hatOpacity, setCast, bedSit, edgeSit, paint: { sky: paintSky, chip: paintChip, phone: paintPhone, issue: paintIssue, card: paintCard, dev: paintDev } };
window.shotDigest = (frames) => frames.map((f) => { // test helper (no rendering): where the camera and every visible character are
  const S = shot(f), r = (v) => Math.round(v * 1000) / 1000, chars = {};
  for (const [k, c] of Object.entries(CH)) if (c.root.visible) chars[k] = [c.root.position.x, c.root.position.y, c.root.position.z, c.root.rotation.y].map(r);
  return { f, look: S.look, cam: S.cam && [...S.cam.pos, ...S.cam.look, S.cam.fov].map(r), chars, phys: !!S.physics, motion: !!S.motion };
});
window.floatCheck = () => { // every placed object in the town/room: does its bottom rest on something?
  const sc = SHOW.scene, rc = new THREE.Raycaster(), out = [], all = [], grounds = []; sc.updateMatrixWorld(true);
  sc.traverse((o) => { if (o.isMesh && o.visible) { all.push(o); if (o.userData.ground) grounds.push(o); } });
  for (const g of sc.children) {
    if (!g.isGroup || !g.visible || g.position.x > -3500 || g.position.x < -5600) continue;
    const bb = new THREE.Box3().setFromObject(g), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, own = new Set(); g.traverse((o) => own.add(o));
    rc.set(new THREE.Vector3(cx, bb.min.y + 60, cz), new THREE.Vector3(0, -1, 0)); rc.far = 200;
    const gh = rc.intersectObjects(grounds, false)[0]; const groundY = gh ? gh.point.y : 0;
    rc.set(new THREE.Vector3(cx, bb.min.y + 0.05, cz), new THREE.Vector3(0, -1, 0)); rc.far = 30;
    const below = rc.intersectObjects(all.filter((o) => !own.has(o)), false)[0]; const gap = below ? below.distance - 0.05 : 30;
    const tag = (g.userData.kind || "prop") + " @(" + (cx - SHOW.SX).toFixed(1) + ", " + bb.min.y.toFixed(2) + ", " + cz.toFixed(1) + ") size " + (bb.max.x - bb.min.x).toFixed(1) + "x" + (bb.max.y - bb.min.y).toFixed(1);
    if (bb.max.y - bb.min.y > 60) continue; if (gap > 0.12) out.push("FLOAT " + gap.toFixed(2) + "  " + tag); else if (bb.min.y < groundY - 0.15) out.push("SUNK " + (groundY - bb.min.y).toFixed(2) + "  " + tag);
  }
  return out.length + " problems\n" + out.join("\n");
};
window.clipCheck = (frames, minDepth = 0.25) => { // no-render clipping check: character parts vs props/sets and vs each other
  const B = THREE.Box3, chars = Object.entries(CH), own = new Set(); for (const [, c] of chars) c.root.traverse((o) => own.add(o));
  const props = []; scene.updateMatrixWorld(true);
  scene.traverse((o) => { if (!o.isMesh || own.has(o) || !o.geometry) return; if (o.userData.ground || o.userData.nd === "hide") return;
    const b = new B().setFromObject(o), s = b.getSize(new THREE.Vector3()); if (s.x > 30 || s.y > 30 || s.z > 30 || s.y < 0.15) return; props.push([o, b]); });
  const depth = (a, b) => Math.min(a.max.x - b.min.x, b.max.x - a.min.x, a.max.y - b.min.y, b.max.y - a.min.y, a.max.z - b.min.z, b.max.z - a.min.z);
  const out = [];
  for (const f of frames) {
    shot(f); scene.updateMatrixWorld(true);
    const vis = chars.filter(([, c]) => c.root.visible).map(([k, c]) => { const parts = []; c.root.traverse((o) => { if (o.isMesh && o.visible) parts.push(new B().setFromObject(o).expandByScalar(-0.08)); }); return [k, c, parts, new B().setFromObject(c.root)]; });
    const isVis = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
    for (const [k, c, parts, all] of vis) {
      const near = props.filter(([o, b]) => b.intersectsBox(all) && isVis(o));
      let worst = 0, what = "";
      for (const pb of parts) for (const [o, b] of near) if (pb.intersectsBox(b)) { const d = depth(pb, b); if (d > worst) { worst = d; let g = o; while (g.parent && g.parent !== scene) g = g.parent; what = (g.userData.kind || o.parent?.userData?.kind || "prop") + "@" + g.position.toArray().map((v) => v.toFixed(1)).join(","); } }
      if (worst > minDepth) out.push(`f${f} ${k} into ${what} depth ${worst.toFixed(2)}`);
    }
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { let worst = 0;
      for (const a of vis[i][2]) for (const b of vis[j][2]) if (a.intersectsBox(b)) worst = Math.max(worst, depth(a, b));
      if (worst > minDepth) out.push(`f${f} ${vis[i][0]} into ${vis[j][0]} depth ${worst.toFixed(2)}`); }
  }
  return out.length + " clips\n" + out.join("\n");
};
window.ready = true;
