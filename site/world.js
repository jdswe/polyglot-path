// The world: a pastel sky with one floating island per level, rising in a spiral from Starter to C2.
// Click an island to fly to it and open its lessons. Scroll or drag to rise and fall through the sky.
import * as THREE from "three";

export function initWorld(canvas, levels, { onSelect, getProgress }) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  let dark = false;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);

  // ---- sky dome: lavender zenith → peach → blush horizon
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { top: { value: new THREE.Color("#b9b3f5") }, mid: { value: new THREE.Color("#ffd9cc") }, low: { value: new THREE.Color("#ffeef2") } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(mid, top, smoothstep(0.0, 0.75, h)) : mix(mid, low, smoothstep(0.0, -0.5, h)); gl_FragColor = vec4(c, 1.0); }",
  }));
  scene.add(sky);
  scene.fog = new THREE.Fog("#ffe3dc", 40, 130);
  scene.add(new THREE.HemisphereLight("#e9e4ff", "#ffd8c8", 1.7));
  const sun = new THREE.DirectionalLight("#fff3e6", 2.2); sun.position.set(30, 50, 20); scene.add(sun);

  // ---- layout: a rising spiral
  const SPIRAL_R = 14, RISE = 11;
  const posOf = (i) => new THREE.Vector3(Math.cos(i * 1.15) * SPIRAL_R, i * RISE, Math.sin(i * 1.15) * SPIRAL_R);

  // soft noise for rocks
  const jitter = (geo, amt, seed) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const n = Math.sin(x * 2.1 + seed) * Math.cos(z * 1.7 + seed * 2) * Math.sin(y * 1.3 + seed);
      p.setXYZ(i, x * (1 + n * amt), y, z * (1 + n * amt));
    }
    geo.computeVertexNormals(); return geo;
  };
  const shade = (hex, k) => new THREE.Color(hex).lerp(new THREE.Color(k > 0 ? "#ffffff" : "#6f5f8f"), Math.abs(k));

  const labelSprite = (title, sub, color) => {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 400; const g = c.getContext("2d");
    g.textAlign = "center";
    g.fillStyle = "#ffffff"; g.beginPath(); g.roundRect(120, 30, 784, 340, 170); g.fill();
    g.fillStyle = color; g.beginPath(); g.roundRect(120, 30, 784, 340, 170); g.globalAlpha = .35; g.fill(); g.globalAlpha = 1;
    g.font = '800 160px "Bricolage Grotesque", "Jost", sans-serif'; g.fillStyle = "#1f1a33"; g.fillText(title, 512, 200);
    g.font = '700 74px "Jost", "Avenir Next", sans-serif'; g.fillStyle = "#3d3460"; g.fillText(sub, 512, 300);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false }));
    s.scale.set(5.4, 2.1, 1); return s;
  };

  const islands = levels.map((lv, i) => {
    const g = new THREE.Group(); g.position.copy(posOf(i));
    const R = 4.4 - i * 0.12, seed = i * 3.7 + 1;
    const grass = new THREE.Mesh(jitter(new THREE.CylinderGeometry(R, R * 0.92, 0.9, 40, 2), 0.06, seed),
      new THREE.MeshStandardMaterial({ color: lv.color, roughness: 0.85, flatShading: true }));
    const rock = new THREE.Mesh(jitter(new THREE.ConeGeometry(R * 0.92, R * 1.9, 18, 6), 0.16, seed + 4),
      new THREE.MeshStandardMaterial({ color: shade(lv.color, -0.28), roughness: 1, flatShading: true }));
    rock.rotation.x = Math.PI; rock.position.y = -R * 0.95 - 0.45;
    g.add(grass, rock);
    // trees and stones, pastel
    const rnd = (k) => (Math.sin(seed * 99 + k * 12.9898) * 43758.5453) % 1;
    for (let k = 0; k < 7; k++) {
      const a = Math.abs(rnd(k)) * Math.PI * 2, d = R * (0.35 + Math.abs(rnd(k + 9)) * 0.5);
      const tree = new THREE.Group(); tree.position.set(Math.cos(a) * d, 0.45, Math.sin(a) * d);
      const h = 0.8 + Math.abs(rnd(k + 3)) * 1.2;
      tree.add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, h, 6), new THREE.MeshStandardMaterial({ color: "#c8a99a" })));
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 + Math.abs(rnd(k + 5)) * 0.35, 0),
        new THREE.MeshStandardMaterial({ color: shade(levels[(i + 1 + k) % levels.length].color, -0.06), flatShading: true, roughness: 0.8 }));
      crown.position.y = h * 0.6 + 0.3; tree.add(crown); g.add(tree);
    }
    // a monument per level: a ring of standing letter-stones whose count grows with the level
    const stones = new THREE.Group(); stones.position.y = 0.45;
    const letters = ["A", "B", "C", "D", "E", "F", "G"].slice(0, 3 + Math.min(i, 4));
    letters.forEach((L, k) => {
      const ang = (k / letters.length) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.9 + (k % 2) * 0.3, 0.22), new THREE.MeshStandardMaterial({ color: "#fbf7ff", roughness: 0.6 }));
      st.position.set(Math.cos(ang) * 1.2, 0.45, Math.sin(ang) * 1.2); st.lookAt(0, 0.45, 0); stones.add(st);
    });
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 3), new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: lv.color, emissiveIntensity: 0.9, roughness: 0.2 }));
    orb.position.y = 1.4; stones.add(orb); g.add(stones);
    const label = labelSprite(lv.level, lv.name, lv.color); label.position.set(0, 4.6, 0); g.add(label);
    g.userData = { lv, i, orb, label, base: g.position.y, hover: 0 };
    scene.add(g); return g;
  });

  // ---- the path between islands: a dotted trail of small pearls
  const curve = new THREE.CatmullRomCurve3(levels.map((_, i) => posOf(i).add(new THREE.Vector3(0, 0.6, 0))), false, "catmullrom", 0.4);
  const pearlGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const pearlOn = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#b8a8ff", emissiveIntensity: 0.8 });
  const pearlOff = new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 });
  const pearls = [];
  for (let k = 0; k <= 220; k++) { const m = new THREE.Mesh(pearlGeo, pearlOff); m.position.copy(curve.getPoint(k / 220)); m.userData.t = k / 220; scene.add(m); pearls.push(m); }

  // ---- clouds
  const cloudMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, transparent: true, opacity: 0.92 });
  const clouds = [];
  for (let c = 0; c < 26; c++) {
    const cl = new THREE.Group();
    for (let b = 0; b < 5; b++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1.2 + Math.random() * 1.4, 18, 14), cloudMat); s.position.set(b * 1.5 - 3, Math.random() * 0.8, Math.random() * 1.2); s.scale.y = 0.65; cl.add(s); }
    const a = Math.random() * Math.PI * 2, r = 8 + Math.random() * 34;
    cl.position.set(Math.cos(a) * r, -8 + Math.random() * (levels.length * RISE + 10), Math.sin(a) * r);
    cl.userData.speed = 0.004 + Math.random() * 0.01; scene.add(cl); clouds.push(cl);
  }
  // ---- drifting sparkles
  const sparkGeo = new THREE.BufferGeometry(), N = 500, arr = new Float32Array(N * 3);
  for (let k = 0; k < N; k++) { arr[k * 3] = (Math.random() - 0.5) * 80; arr[k * 3 + 1] = Math.random() * (levels.length * RISE + 20) - 10; arr[k * 3 + 2] = (Math.random() - 0.5) * 80; }
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const dotTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.4, "rgba(255,255,255,.8)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: "#ffffff", size: 0.35, map: dotTex, transparent: true, depthWrite: false, opacity: 0.85 }));
  scene.add(sparks);

  // ---- camera rig: follows a "focus" index along the spiral (0 = Starter … 6 = C2)
  let focus = 0, focusTarget = 0, orbit = 0, orbitVel = 0;
  const camFor = (f) => {
    const p = curve.getPoint(THREE.MathUtils.clamp(f / (levels.length - 1), 0, 1));
    const out = new THREE.Vector3(p.x, 0, p.z).normalize();
    const side = new THREE.Vector3(-out.z, 0, out.x);
    const pos = p.clone().add(out.multiplyScalar(31)).add(new THREE.Vector3(0, 9, 0)).add(side.multiplyScalar(orbit));
    return { pos, look: p.clone().add(new THREE.Vector3(0, 1.2, 0)) };
  };
  const look = new THREE.Vector3();
  { const c0 = camFor(0); camera.position.copy(c0.pos); look.copy(c0.look); }
  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    // desktop: push the scene to the right third so it never sits under the headline card
    if (w > 900) camera.setViewOffset(w, h, -w * 0.2, 0, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(canvas);
  resize(); addEventListener("resize", resize);

  // ---- input
  let drag = null, hovered = null;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const pick = (e) => {
    const b = canvas.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(islands, true)[0]; if (!hit) return null;
    let o = hit.object; while (o && !o.userData.lv) o = o.parent; return o;
  };
  canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; });
  addEventListener("pointermove", (e) => {
    if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy);
      orbitVel = -dx * 0.03; drag.x = e.clientX; drag.y = e.clientY; }
    else if (e.target === canvas) { hovered = pick(e); canvas.style.cursor = hovered ? "pointer" : "grab"; }
  });
  addEventListener("pointerup", (e) => {
    if (drag && drag.moved < 6 && e.target === canvas) { const isl = pick(e); if (isl) { focusTarget = isl.userData.i; onSelect(isl.userData.lv.id); } }
    drag = null;
  });

  // ---- loop
  const clock = new THREE.Clock(); const tmpPos = new THREE.Vector3();
  let progressCache = null, lastProg = 0;
  let visible = true; new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(canvas);
  const loop = () => {
    requestAnimationFrame(loop);
    if (document.hidden || !visible) return;
    const t = clock.getElapsedTime(), dt = Math.min(clock.getDelta(), 0.05);
    if (t - lastProg > 1 || !progressCache) { progressCache = getProgress(); lastProg = t; }
    // camera
    orbit += orbitVel; orbitVel *= 0.9; orbit *= 0.985;
    focus += (focusTarget - focus) * (reduce ? 1 : 0.045);
    const { pos, look: lk } = camFor(focus);
    camera.position.lerp(pos, reduce ? 1 : 0.06); look.lerp(lk, reduce ? 1 : 0.08); camera.lookAt(look);
    // islands
    for (const g of islands) {
      const u = g.userData; u.hover += ((g === hovered ? 1 : 0) - u.hover) * 0.12;
      g.position.y = u.base + (reduce ? 0 : Math.sin(t * 0.6 + u.i) * 0.35) + u.hover * 0.4;
      g.rotation.y = reduce ? 0 : t * 0.03 + u.i;
      u.orb.position.y = 1.4 + Math.sin(t * 1.6 + u.i) * 0.15;
      const done = progressCache[u.lv.id] || 0; u.orb.material.emissiveIntensity = 0.35 + done * 1.4;
      u.label.material.opacity = 1;
    }
    // path lights up as far as the learner has reached
    const reached = progressCache.__reach || 0;
    for (const p of pearls) p.material = p.userData.t <= reached ? pearlOn : pearlOff;
    if (!reduce) {
      for (const c of clouds) { c.position.x += c.userData.speed; if (c.position.x > 45) c.position.x = -45; }
      sparks.rotation.y = t * 0.01; sparks.position.y = Math.sin(t * 0.2) * 0.5;
    }
    renderer.render(scene, camera);
  };
  loop();

  return {
    flyTo(id) { const i = levels.findIndex((l) => l.id === id); if (i >= 0) focusTarget = i; },
    setFocus(f) { focusTarget = THREE.MathUtils.clamp(f, 0, levels.length - 1); },
    setTheme(isDark) {
      dark = isDark;
      const u = sky.material.uniforms;
      u.top.value.set(isDark ? "#1c1838" : "#b9b3f5"); u.mid.value.set(isDark ? "#3b2f63" : "#ffd9cc"); u.low.value.set(isDark ? "#5a3f6e" : "#ffeef2");
      scene.fog.color.set(isDark ? "#2c2450" : "#ffe3dc");
      cloudMat.color.set(isDark ? "#8f84c4" : "#ffffff"); cloudMat.opacity = isDark ? 0.5 : 0.92;
      sparks.material.size = isDark ? 0.5 : 0.35; sparks.material.opacity = isDark ? 1 : 0.85;
      sun.intensity = isDark ? 0.9 : 2.2; sun.color.set(isDark ? "#c9c2ff" : "#fff3e6");
      renderer.toneMappingExposure = isDark ? 1.25 : 1.05;
    },
  };
}
