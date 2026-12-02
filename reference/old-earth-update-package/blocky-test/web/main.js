// Blocky look test: PBR "smooth plastic" world, soft shadows, screen-space AO, ACES grade, optional depth of field, UI overlay.
import * as THREE from "./three.module.js";
import { makeChar, OUTFITS } from "./blocky.js";
import { buildWorld, W, drawSkyPanel, drawRoomPanel } from "./world.js";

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
const hemi = new THREE.HemisphereLight(0xdfeeff, 0x8a7d66, 0.35); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2e0, 3.0); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);

buildWorld(scene, uiScene);
const CH = { max: makeChar(OUTFITS.max), ava: makeChar(OUTFITS.ava), boss: makeChar(OUTFITS.boss), sam: makeChar(OUTFITS.sam) };
for (const c of Object.values(CH)) scene.add(c.root);

// ---------------- render targets + passes
const rtColor = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType, samples: 4 });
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
    aoR: { value: 1.6 }, aoK: { value: 1.0 }, expo: { value: 1.0 }, sat: { value: 1.08 }, vig: { value: 0.18 } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol, tND; uniform vec2 res; uniform float tanHalf, aspect, aoR, aoK, expo, sat, vig; varying vec2 vUv;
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
      col = aces(col);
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

// ---------------- shots
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const L3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const BX = 1000;
function placeChar(c, pos, ry, pose, face) { c.root.visible = true; c.root.position.set(...pos); c.root.rotation.y = ry; c.pose(pose); c.setFace(face); }

function shot(f) {
  for (const c of Object.values(CH)) c.root.visible = false;
  W.skyPanel.visible = false; W.roomPanel.visible = false;
  const S = { sunFrom: [-70, 95, 60], center: [0, 0, -20], shadowR: 45, dof: [0, 10] };
  if (f === 0) { // street wide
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

let lastSunKey = "";
window.renderFrame = (f, qual = 0.95) => {
  const S = shot(f);
  camera.position.set(...S.cam.pos); camera.lookAt(...S.cam.look); camera.fov = S.cam.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const key = JSON.stringify([S.center, S.shadowR, S.sunFrom]);
  if (key !== lastSunKey) {
    const c = new THREE.Vector3(...S.center); sun.target.position.copy(c); sun.position.copy(c).add(new THREE.Vector3(...S.sunFrom)); sun.target.updateMatrixWorld();
    const sc = sun.shadow.camera, r = S.shadowR; sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = 400; sc.updateProjectionMatrix();
    skyMat.uniforms.sunDir.value.set(...S.sunFrom).normalize(); lastSunKey = key;
  }
  for (const p of [W.skyPanel, W.roomPanel]) p.quaternion.copy(camera.quaternion);
  // colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // normal / depth
  const saved = [], fog = scene.fog; scene.fog = null;
  scene.traverse((o) => { if (!o.isMesh) return; saved.push([o, o.material, o.visible]); const nd = o.userData.nd || "world"; if (nd === "hide" || nd === "skip") o.visible = false; else o.material = ndWorld; });
  renderer.setRenderTarget(rtND); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera);
  for (const [o, m, v] of saved) { o.material = m; o.visible = v; }
  scene.fog = fog;
  // composite + dof + UI
  compMat.uniforms.tanHalf.value = Math.tan((camera.fov * Math.PI) / 360);
  pass(compMat, rtPost);
  dofMat.uniforms.cInf.value = S.dof[0] * SC; dofMat.uniforms.focus.value = S.dof[1]; dofMat.uniforms.maxR.value = Math.max(1, S.dof[0] * SC * 1.5);
  pass(dofMat, null);
  renderer.autoClear = false; renderer.render(uiScene, camera); renderer.autoClear = true;
  return canvas.toDataURL("image/jpeg", qual);
};
window.ready = true;
