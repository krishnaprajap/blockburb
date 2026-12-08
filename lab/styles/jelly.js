// STYLE: JELLY TOWN. See-through gummy people; you can see the heart inside. It glows red when you lie.
export default async function (C) {
  const { THREE } = C; const R = C.renderer({ exposure: 1.05 });
  const S = new THREE.Scene(); S.background = new THREE.Color(0x120a1e);
  S.environment = C.env(R, [{ size: [4, 4, 0.2], pos: [-5, 3, 4], color: 0xbfd8ff, i: 3 }, { size: [0.2, 5, 4], pos: [6, 2, -2], color: 0xff60c0, i: 2.5 }, { size: [6, 0.2, 6], pos: [0, 7, 0], color: 0xffffff, i: 1 }]);
  const cam = C.camera(28, [0.3, 1.3, 8.6], [0.05, 1.0, 0]);
  const jelly = (color, deep, o = {}) => ({ jelly: true, shell: new THREE.MeshPhysicalMaterial({ color, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: o.op ?? 0.42, depthWrite: false, emissive: new THREE.Color(color), emissiveIntensity: 0.12, envMapIntensity: 1.6, specularIntensity: 1 }),
    core: new THREE.MeshStandardMaterial({ color: deep, emissive: new THREE.Color(deep), emissiveIntensity: o.ei ?? 0.55, transparent: true, opacity: o.cop ?? 0.5, depthWrite: false, roughness: 0.5 }) });
  const BODY = jelly(0x38f59a, 0x00c46c, { op: 0.58, cop: 0.5, ei: 1.0 }), HAIR = jelly(0x2fcf7f, 0x06804a, { op: 0.72, cop: 0.6, ei: 0.5 });
  const add = (g, m, pos, rot, sc, par = S) => { if (m.jelly) { const gr = new THREE.Group(); gr.position.set(...pos); if (rot) gr.rotation.set(...rot); if (sc) gr.scale.set(...sc); par.add(gr);
      const sh = new THREE.Mesh(g, m.shell); sh.renderOrder = 3; const co = new THREE.Mesh(g, m.core); co.scale.setScalar(0.93); co.renderOrder = 2; gr.add(co, sh); return gr; }
    const o = new THREE.Mesh(g, m); o.position.set(...pos); if (rot) o.rotation.set(...rot); if (sc) o.scale.set(...sc); par.add(o); return o; };
  const hy = 1.5;
  add(new THREE.SphereGeometry(0.82, 128, 96), BODY, [0, hy, 0], null, [1, 0.93, 0.9]);
  const torso = new THREE.CapsuleGeometry(0.62, 1.6, 32, 96); add(torso, BODY, [0, -0.5, 0], null, [1.15, 1, 0.78]);
  for (const s of [-1, 1]) add(new THREE.CapsuleGeometry(0.2, 0.9, 16, 48), BODY, [s * 0.78, -0.15, -0.28], [0.55, 0, s * 0.12]);
  // jelly fringe drops
  for (const [x, y, z, rz, sc] of [[-0.45, 0.55, 0.42, 0.6, 1], [-0.18, 0.66, 0.5, 0.2, 1.15], [0.12, 0.66, 0.5, -0.15, 1.1], [0.42, 0.56, 0.42, -0.6, 1], [0, 0.78, 0.1, 0, 1.6], [-0.4, 0.7, -0.1, 0.5, 1.4], [0.4, 0.7, -0.1, -0.5, 1.4]])
    add(new THREE.SphereGeometry(0.2 * sc, 48, 32), HAIR, [x, hy + y, z], [0.3, 0, rz], [0.9, 1.5, 0.8]);
  // eyes: opaque candy beads just under the jelly skin (looking away = lying)
  const WH = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, clearcoat: 1 }), BK = new THREE.MeshPhysicalMaterial({ color: 0x0a0a14, roughness: 0.05, clearcoat: 1 }), HI = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const s of [-1, 1]) {
    const ex = s * 0.28, ey = hy + 0.06;
    add(new THREE.SphereGeometry(0.21, 48, 32), WH, [ex, ey, 0.66], [0, s * 0.3, 0], [0.9, 1.15, 0.45]);
    add(new THREE.SphereGeometry(0.135, 48, 32), BK, [ex + 0.07, ey - 0.0, 0.73], [0, s * 0.3, 0], [0.85, 1.15, 0.4]);
    add(new THREE.SphereGeometry(0.038, 16, 16), HI, [ex + 0.03, ey + 0.07, 0.785]);
    add(new THREE.SphereGeometry(0.017, 12, 12), HI, [ex + 0.11, ey - 0.05, 0.785]);
    const bc = new THREE.CatmullRomCurve3([new THREE.Vector3(ex - s * 0.15, ey + 0.27, 0.6), new THREE.Vector3(ex, ey + 0.3, 0.64), new THREE.Vector3(ex + s * 0.15, ey + 0.24, 0.6)]);
    add(new THREE.TubeGeometry(bc, 16, 0.028, 10), new THREE.MeshPhysicalMaterial({ color: 0x1f6a46, roughness: 0.1, clearcoat: 1 }), [0, 0, 0]);
    add(new THREE.SphereGeometry(0.12, 32, 16), new THREE.MeshPhysicalMaterial({ color: 0xff7aa8, roughness: 0.3, transparent: true, opacity: 0.55 }), [s * 0.47, hy - 0.2, 0.55], [0, s * 0.6, 0], [1.2, 0.6, 0.3]);
  }
  // guilty little smile, off to one side
  const mc = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.08, hy - 0.26, 0.755), new THREE.Vector3(0.04, hy - 0.3, 0.765), new THREE.Vector3(0.16, hy - 0.25, 0.735), new THREE.Vector3(0.2, hy - 0.21, 0.715)]);
  add(new THREE.TubeGeometry(mc, 20, 0.022, 10), new THREE.MeshPhysicalMaterial({ color: 0x1f5a3e, roughness: 0.1, clearcoat: 1 }), [0, 0, 0]);
  // the heart inside the chest, glowing red
  const hs = new THREE.Shape(); hs.moveTo(0, -0.3); hs.bezierCurveTo(-0.05, -0.2, -0.36, -0.05, -0.36, 0.12); hs.bezierCurveTo(-0.36, 0.3, -0.12, 0.36, 0, 0.2); hs.bezierCurveTo(0.12, 0.36, 0.36, 0.3, 0.36, 0.12); hs.bezierCurveTo(0.36, -0.05, 0.05, -0.2, 0, -0.3);
  const hg = new THREE.ExtrudeGeometry(hs, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 8, curveSegments: 32 }); hg.center();
  const heart = add(hg, new THREE.MeshPhysicalMaterial({ color: 0xff1a3a, emissive: 0xff0830, emissiveIntensity: 0.55, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.95, depthTest: false }), [-0.17, 0.12, 0.1], [0, 0.15, 0.12], [0.9, 0.9, 0.9]); heart.renderOrder = 4;
  const in1 = new THREE.PointLight(0x7dffc0, 5, 3, 2); in1.position.set(0, hy, 0.2); S.add(in1);
  const hl = new THREE.PointLight(0xff2a40, 5, 5, 1.6); hl.position.set(-0.15, 0.12, 0.6); S.add(hl);
  const hl2 = new THREE.PointLight(0xff3050, 6, 4, 1.8); hl2.position.set(-0.15, 0.12, -0.2); S.add(hl2);
  // halo of red light on the background + glow sprite over the chest
  const glowT = C.tex(C.cv(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,40,70,0.32)'); g.addColorStop(0.4, 'rgba(255,30,60,0.16)'); g.addColorStop(1, 'rgba(255,40,70,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }));
  const gl = add(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }), [-0.17, 0.12, 0.85]); gl.renderOrder = 6;
  // backdrop: purple living room, blurred; Mom (pink jelly) at the door, a TV glow
  C.backplate(S, 10, 16, [0, 1, -4], (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a1640'); g.addColorStop(1, '#0e0818'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#3a2258'; x.fillRect(w * 0.66, h * 0.18, w * 0.26, h * 0.5); x.fillStyle = '#5a3a80'; x.fillRect(w * 0.69, h * 0.2, w * 0.2, h * 0.48);
    x.fillStyle = 'rgba(255,140,190,0.85)'; x.beginPath(); x.ellipse(w * 0.79, h * 0.33, w * 0.055, h * 0.035, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.79, h * 0.45, w * 0.07, h * 0.08, 0, 0, 7); x.fill();
    const tv = x.createRadialGradient(w * 0.08, h * 0.5, 5, w * 0.08, h * 0.5, w * 0.4); tv.addColorStop(0, 'rgba(120,180,255,0.8)'); tv.addColorStop(1, 'rgba(120,180,255,0)'); x.fillStyle = tv; x.fillRect(0, 0, w, h);
    const rg = x.createRadialGradient(w * 0.48, h * 0.56, 5, w * 0.48, h * 0.56, w * 0.32); rg.addColorStop(0, 'rgba(255,40,70,0.55)'); rg.addColorStop(1, 'rgba(255,40,70,0)'); x.fillStyle = rg; x.fillRect(0, 0, w, h);
    x.fillStyle = '#1a0e28'; x.fillRect(0, h * 0.72, w, h * 0.28);
  }, { blur: 18 });
  S.add(new THREE.HemisphereLight(0x8070c0, 0x200a20, 0.5));
  const key = new THREE.SpotLight(0xbcd4ff, 70, 30, 0.6, 0.7, 1.5); key.position.set(-4.5, 3, 4.5); key.target.position.set(0, 1, 0); S.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xff70c8, 4); rim.position.set(4, 3, -4); S.add(rim);
  const rim2 = new THREE.DirectionalLight(0x80c0ff, 2); rim2.position.set(-4, 2, -4); S.add(rim2);
  R.render(S, cam);
  return { canvas: R.domElement, hook: ['MY HEART *GLOWS*', 'WHEN I LIE'], grain: 0.05, vignette: 0.5 };
}
