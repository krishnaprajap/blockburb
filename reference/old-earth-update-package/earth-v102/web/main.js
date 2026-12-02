// Engine: toon world + camera-facing cartoon cards, normal/depth ink pass, grade, depth of field. renderFrame(f) -> jpeg data URL.
import * as THREE from "./three.module.js";
import { buildWorld, W, flagWave } from "./world.js";
import * as P from "./paint.js";
import { Pen } from "./cast.js";
import * as S from "./story.js";

const q = new URLSearchParams(location.search);
const SC = Number(q.get("scale") || 1);
const WIDTH = Math.round(1080 * SC), HEIGHT = Math.round(1920 * SC);
const canvas = document.createElement("canvas"); document.body.appendChild(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(WIDTH, HEIGHT, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xffffff, 40, 400);
const camera = new THREE.PerspectiveCamera(40, WIDTH / HEIGHT, 0.08, 1600);
scene.add(camera);

// ---------- sky ----------
const skyMat = new THREE.ShaderMaterial({
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) },
    sunCol: { value: new THREE.Color() }, sunAmt: { value: 0 }, stars: { value: 0 }, moonDir: { value: new THREE.Vector3(0, 1, 0) }, moon: { value: 0 } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz - cameraPosition; gl_Position = projectionMatrix*viewMatrix*w; gl_Position.z = gl_Position.w*0.99999; }`,
  fragmentShader: `uniform vec3 top, hor, sunCol; uniform vec3 sunDir, moonDir; uniform float sunAmt, stars, moon; varying vec3 vW;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
    void main(){ vec3 d = normalize(vW); float y = max(d.y, 0.0);
      vec3 c = mix(hor, top, pow(y, 0.55));
      float s = dot(d, sunDir);
      c += sunCol * sunAmt * (smoothstep(0.9990, 0.9994, s) * 1.2 + pow(max(s,0.), 60.) * 0.35 + pow(max(s,0.), 6.) * 0.12);
      if (stars > 0.) { vec3 g = floor(d*260.); float r = h(g); c += vec3(0.9,0.95,1.0) * step(0.9975, r) * stars * smoothstep(0.05, 0.3, d.y); }
      float m = dot(d, moonDir); c += vec3(1.0,0.97,0.86) * moon * (smoothstep(0.99955, 0.99965, m) + pow(max(m,0.),400.)*0.25);
      gl_FragColor = linearToOutputTexel(vec4(c,1.)); }`,
  side: THREE.BackSide, depthWrite: false, fog: false,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 32, 16), skyMat); sky.userData.nd = "hide"; sky.renderOrder = -10; sky.frustumCulled = false;
scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun); scene.add(sun.target);

buildWorld(scene);

// clouds
const clouds = [];
function addCloud(x, y, z, s, seed) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.5), new THREE.MeshBasicMaterial({ map: P.cloudTex(seed), transparent: true, depthWrite: false, fog: false }));
  m.position.set(x, y, z); m.userData.nd = "hide"; m.renderOrder = -5; scene.add(m); clouds.push(m);
}
for (const [zx, zz] of [[0, 0], [400, 0]]) for (let i = 0; i < 9; i++) {
  const a = (i / 9) * Math.PI * 2 + zx * 0.01; addCloud(zx + Math.cos(a) * 330, 70 + (i % 3) * 22, zz + Math.sin(a) * 330, 120 + (i % 4) * 30, i + 3);
}

// ---------- cards ----------
const ND_CARD_V = `varying vec2 vUv; varying float vZ; void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.); vZ = -mv.z; gl_Position = projectionMatrix*mv; }`;
const ND_CARD_F = `uniform sampler2D map; varying vec2 vUv; varying float vZ; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(0.,0.,0., vZ/1000.); }`;
const blobTex = (() => {
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(20,14,30,0.55)"); gr.addColorStop(0.5, "rgba(20,14,30,0.4)"); gr.addColorStop(1, "rgba(20,14,30,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t;
})();
const cards = new Map();
function getCard(spec) {
  let c = cards.get(spec.id);
  if (c) return c;
  const dw = spec.dw || 600, dh = spec.dh || 1000, res = spec.res || 1.5;
  const cv = document.createElement("canvas"); cv.width = Math.round(dw * res); cv.height = Math.round(dh * res);
  const g = cv.getContext("2d");
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const hm = spec.h, wm = hm * dw / dh;
  const geo = new THREE.PlaneGeometry(wm, hm); geo.translate(0, hm / 2 - hm * (spec.soles ?? 0.025), 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: spec.fx ? 0.01 : 0.06, transparent: !!spec.fx, alphaToCoverage: !spec.fx, fog: true, side: THREE.DoubleSide, depthWrite: !spec.fx });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.nd = spec.fx ? "hide" : "card";
  mesh.userData.ndMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, vertexShader: ND_CARD_V, fragmentShader: ND_CARD_F, side: THREE.DoubleSide });
  mesh.castShadow = !spec.fx && spec.shadow !== false;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
  mesh.rotation.order = "YXZ";
  if (spec.fx) mesh.renderOrder = 5;
  scene.add(mesh);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, fog: true }));
  blob.rotation.x = -Math.PI / 2; blob.userData.nd = "hide"; blob.renderOrder = 1; scene.add(blob);
  c = { cv, g, tex, mesh, blob, key: null, res, dw, dh, hm };
  cards.set(spec.id, c);
  return c;
}
function updateCards(specs, light) {
  const seen = new Set();
  for (const s of specs) {
    const c = getCard(s); seen.add(s.id);
    if (c.key !== s.key) {
      c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, c.cv.width, c.cv.height);
      c.g.setTransform(c.res, 0, 0, c.res, 0, 0);
      s.draw(new Pen(c.g), c.g);
      c.tex.needsUpdate = true; c.key = s.key;
    }
    const m = c.mesh;
    m.visible = true;
    m.position.set(s.pos[0], s.pos[1], s.pos[2]);
    const yaw = s.yaw ?? Math.atan2(camera.position.x - s.pos[0], camera.position.z - s.pos[2]);
    m.rotation.set(0, yaw, (s.rot || 0) * Math.PI / 180);
    m.scale.set((s.sx ?? 1) * (s.scale ?? 1), (s.sy ?? 1) * (s.scale ?? 1), 1);
    const t = s.tint || light.card;
    m.material.color.setRGB(t[0], t[1], t[2]);
    if (s.fx) m.material.opacity = s.alpha ?? 1;
    const bs = s.blob ?? (s.fx ? 0 : 0.55 * c.hm * c.dw / c.dh);
    c.blob.visible = bs > 0;
    if (bs > 0) { c.blob.position.set(s.pos[0], (s.ground ?? s.pos[1]) + 0.012, s.pos[2]); c.blob.scale.set(bs * 1.5, bs * 0.75, 1); c.blob.rotation.z = 0; c.blob.material.color.setScalar(light.blob ?? 1); }
  }
  for (const [id, c] of cards) if (!seen.has(id)) { c.mesh.visible = false; c.blob.visible = false; }
}

// ---------- render targets + passes ----------
const rtColor = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType, samples: 4 });
const rtND = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtPost = new THREE.WebGLRenderTarget(WIDTH, HEIGHT, { type: THREE.HalfFloatType });
const fsScene = new THREE.Scene(), fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsQuad.frustumCulled = false; fsScene.add(fsQuad);
const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const ndWorld = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vZ; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vZ = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vZ; void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*0.5+0.5, vZ/1000.); }`,
  side: THREE.DoubleSide,
});
const inkMat = new THREE.ShaderMaterial({
  uniforms: { tCol: { value: rtColor.texture }, tND: { value: rtND.texture }, res: { value: new THREE.Vector2(WIDTH, HEIGHT) }, inkPx: { value: 3.4 * SC },
    inkCol: { value: new THREE.Color(0x0b0a0c) }, far0: { value: 140 }, far1: { value: 520 }, sat: { value: 1 }, gain: { value: new THREE.Vector3(1, 1, 1) },
    lift: { value: new THREE.Vector3() }, vig: { value: 0.2 }, flash: { value: 0 }, fade: { value: 0 } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol, tND; uniform vec2 res; uniform float inkPx, far0, far1, sat, vig, flash, fade; uniform vec3 inkCol, gain, lift; varying vec2 vUv;
    float card(vec4 n){ return step(dot(n.rgb,n.rgb), 0.04); }
    void main(){
      vec4 c = texture2D(tND, vUv); vec3 col = texture2D(tCol, vUv).rgb; float ink = 0.;
      if (card(c) < 0.5) {
        vec3 nc = c.rgb*2.-1.; float dc = c.a;
        for (int i = 0; i < 4; i++) {
          float a = float(i)*0.7853982;
          for (int k = 0; k < 2; k++) {
            float r = k == 0 ? inkPx : inkPx*0.5;
            vec2 o = vec2(cos(a), sin(a))*r/res;
            vec4 n1 = texture2D(tND, vUv+o), n2 = texture2D(tND, vUv-o);
            float c1 = card(n1), c2 = card(n2);
            float d1 = n1.a, d2 = n2.a;
            if (c1 > 0.5) d1 = 2.*dc - d2; if (c2 > 0.5) d2 = 2.*dc - d1;
            if (c1 > 0.5 && c2 > 0.5) continue;
            float lap = (d1 + d2 - 2.*dc) / max(dc, 1e-5);
            float e = smoothstep(0.012, 0.03, lap);
            float cr = 0.;
            if (c1 < 0.5) cr = max(cr, 1. - smoothstep(0.80, 0.88, dot(nc, n1.rgb*2.-1.)));
            if (c2 < 0.5) cr = max(cr, 1. - smoothstep(0.80, 0.88, dot(nc, n2.rgb*2.-1.)));
            ink = max(ink, max(e, cr*0.9*(k == 0 ? 1. : 0.6)));
          }
        }
        ink *= 1. - smoothstep(far0, far1, dc*1000.);
      }
      col = mix(col, inkCol, ink);
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, sat);
      col = col*gain + lift;
      vec2 qv = (vUv-0.5)*vec2(1.0, 0.7); col *= 1. - vig*dot(qv, qv)*2.2;
      col = mix(col, vec3(1.), flash); col = mix(col, vec3(0.), fade);
      gl_FragColor = linearToOutputTexel(vec4(col, 1.));
    }`,
  depthTest: false, depthWrite: false,
});
const dofMat = new THREE.ShaderMaterial({
  uniforms: { tCol: { value: rtPost.texture }, tND: { value: rtND.texture }, res: { value: new THREE.Vector2(WIDTH, HEIGHT) }, cInf: { value: 0 }, focus: { value: 3 }, maxR: { value: 10 } },
  vertexShader: VS,
  fragmentShader: `uniform sampler2D tCol, tND; uniform vec2 res; uniform float cInf, focus, maxR; varying vec2 vUv;
    float coc(float d){ float z = d*1000.; return min(cInf*abs(z-focus)/max(z, 0.05), cInf*1.6); }
    void main(){
      float zc = texture2D(tND, vUv).a; float cc = coc(zc);
      vec3 acc = texture2D(tCol, vUv).rgb; float ws = 1.;
      for (int i = 0; i < 44; i++) {
        float fi = float(i) + 0.5; float r = sqrt(fi/44.)*maxR; float a = fi*2.39996;
        vec2 uv = vUv + vec2(cos(a), sin(a))*r/res;
        float zt = texture2D(tND, uv).a; float ct = coc(zt);
        float w = smoothstep(r-1., r+0.5, ct);
        if (zt > zc + 0.0004) w *= smoothstep(r-1., r+0.5, cc);
        acc += texture2D(tCol, uv).rgb*w; ws += w;
      }
      gl_FragColor = linearToOutputTexel(vec4(acc/ws, 1.));
    }`,
  depthTest: false, depthWrite: false,
});
function pass(mat, target) { fsQuad.material = mat; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); }

// mesh lists for the normal/depth pass
let ndList = null;
function collectND() {
  ndList = [];
  scene.traverse((o) => { if (o.isMesh || o.isPoints) ndList.push(o); });
}

// ---------- light presets ----------
const tmpC = new THREE.Color();
function applyLight(L, cam) {
  hemi.color.set(L.hemiSky); hemi.groundColor.set(L.hemiGround); hemi.intensity = L.hemiI;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.hor); scene.fog.near = L.fogN; scene.fog.far = L.fogF;
  skyMat.uniforms.top.value.set(L.top); skyMat.uniforms.hor.value.set(L.hor);
  skyMat.uniforms.sunCol.value.set(L.sunDiscCol || L.sun); skyMat.uniforms.sunAmt.value = L.sunDisc || 0;
  skyMat.uniforms.stars.value = L.stars || 0; skyMat.uniforms.moon.value = L.moon || 0;
  for (const c of clouds) { c.material.color.set(L.cloud || "#ffffff"); c.material.opacity = L.cloudA ?? 1; c.visible = (L.cloudA ?? 1) > 0; }
  inkMat.uniforms.sat.value = L.sat ?? 1; inkMat.uniforms.gain.value.set(...(L.gain || [1, 1, 1])); inkMat.uniforms.lift.value.set(...(L.lift || [0, 0, 0]));
  inkMat.uniforms.vig.value = L.vig ?? 0.2;
  inkMat.uniforms.far0.value = L.ink0 ?? 140; inkMat.uniforms.far1.value = L.ink1 ?? 520;
}
function placeSun(L, shot) {
  // sun azimuth relative to the shot's camera heading (frozen per shot); el in degrees
  const yaw = shot.camYaw, az = yaw + Math.PI + (L.rel ?? shot.sunRel ?? -40) * Math.PI / 180, el = (shot.sunEl ?? L.el) * Math.PI / 180;
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  const tgt = new THREE.Vector3(...shot.center);
  sun.position.copy(tgt).addScaledVector(dir, 80); sun.target.position.copy(tgt); sun.target.updateMatrixWorld();
  const r = shot.shadowR ?? 16, sc = sun.shadow.camera;
  sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
  skyMat.uniforms.sunDir.value.copy(dir);
  skyMat.uniforms.moonDir.value.set(Math.sin(az + 0.5) * 0.6, 0.55, Math.cos(az + 0.5) * 0.6).normalize();
}

// ---------- frame ----------
let lastShot = null;
window.renderFrame = (f, qual = 0.95) => {
  const shot = S.shotAt(f), L = S.LIGHTS[shot.light];
  const cam = S.camAt(f);
  camera.position.set(...cam.pos); camera.up.set(0, 1, 0); camera.lookAt(...cam.look);
  if (cam.roll) camera.rotateZ(cam.roll * Math.PI / 180);
  camera.fov = cam.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  applyLight(L, cam);
  if (lastShot !== shot) {
    if (shot.camYaw === undefined) { const c0 = S.camAt(shot.a); shot.camYaw = Math.atan2(c0.look[0] - c0.pos[0], c0.look[2] - c0.pos[2]); shot.center = shot.center || c0.look; }
    placeSun(L, shot); lastShot = shot; renderer.shadowMap.needsUpdate = true;
  }
  // story-driven world + cards
  S.worldAt(f, W, { scene, camera, flagWave });
  updateCards(S.actorsAt(f, camera), L);
  if (!ndList) collectND();
  // colour
  renderer.shadowMap.autoUpdate = true;
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // normal / depth
  renderer.shadowMap.autoUpdate = false;
  const saved = [], fog = scene.fog; scene.fog = null;
  collectND();
  for (const o of ndList) {
    const nd = o.userData.nd || "world";
    saved.push([o, o.material, o.visible]);
    if (!o.visible) continue;
    if (nd === "hide") o.visible = false;
    else if (nd === "card") o.material = o.userData.ndMat;
    else o.material = ndWorld;
  }
  renderer.setRenderTarget(rtND); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  for (const [o, m, v] of saved) { o.material = m; o.visible = v; }
  scene.fog = fog;
  // ink + grade (+ dof)
  const post = S.postAt(f);
  inkMat.uniforms.flash.value = post.flash || 0; inkMat.uniforms.fade.value = post.fade || 0;
  const dof = S.dofAt(f);
  if (dof.cInf > 0.3) {
    pass(inkMat, rtPost);
    dofMat.uniforms.cInf.value = dof.cInf * SC; dofMat.uniforms.focus.value = dof.focus; dofMat.uniforms.maxR.value = dof.cInf * SC * 1.3;
    pass(dofMat, null);
  } else pass(inkMat, null);
  return canvas.toDataURL("image/jpeg", qual);
};
window.ready = true;
