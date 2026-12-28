// LowPopGrading — Interactive 3D Extruded Acrylic Slab Viewer (Three.js)
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createRoundedPlaneGeometry(w, h, r) {
  const geo = new THREE.ShapeGeometry(createRoundedRectShape(w, h, r), 20);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  }
  uv.needsUpdate = true;
  return geo;
}

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x111114);

  const softboxMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const softboxDim = new THREE.MeshBasicMaterial({ color: 0xb8c0cc });

  const topLight = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), softboxMat);
  topLight.position.set(0, 8, 2);
  topLight.rotation.x = Math.PI / 2;
  envScene.add(topLight);

  const leftStrip = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 12), softboxMat);
  leftStrip.position.set(-7, 1, 4);
  leftStrip.lookAt(0, 0, 0);
  envScene.add(leftStrip);

  const rightStrip = new THREE.Mesh(new THREE.PlaneGeometry(3, 12), softboxDim);
  rightStrip.position.set(7, 0.5, 3);
  rightStrip.lookAt(0, 0, 0);
  envScene.add(rightStrip);

  const backStrip = new THREE.Mesh(new THREE.PlaneGeometry(8, 10), softboxDim);
  backStrip.position.set(0, 2, -8);
  backStrip.lookAt(0, 0, 0);
  envScene.add(backStrip);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

function createBackTexture() {
  const c = document.createElement("canvas");
  c.width = 755;
  c.height = 1325;
  const ctx = c.getContext("2d");

  // Outer clear-tinted dark acrylic backing
  ctx.fillStyle = "#141519";
  ctx.fillRect(0, 0, c.width, c.height);

  // Ultrasonic outer seam border
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 6;
  ctx.strokeRect(22, 22, c.width - 44, c.height - 44);

  // Top label back panel
  ctx.fillStyle = "#1b1d24";
  ctx.fillRect(54, 62, c.width - 108, 250);
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 3;
  ctx.strokeRect(54, 62, c.width - 108, 250);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 54px Inter, Helvetica, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("LPG", c.width / 2, 165);

  ctx.fillStyle = "#07E42B";
  ctx.fillRect(c.width / 2 - 52, 184, 104, 5);

  ctx.fillStyle = "#c7cbd1";
  ctx.font = "600 22px Inter, Helvetica, Arial, sans-serif";
  ctx.fillText("LOWPOPGRADING · CERT #C9828786", c.width / 2, 232);
  ctx.fillStyle = "#8a909b";
  ctx.font = "500 18px Inter, Helvetica, Arial, sans-serif";
  ctx.fillText("TAMPER-EVIDENT ULTRASONIC ARCHIVAL CASE", c.width / 2, 272);

  // Inner card-well back frame
  ctx.fillStyle = "#0e1015";
  ctx.fillRect(70, 355, c.width - 140, 860);
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 3;
  ctx.strokeRect(70, 355, c.width - 140, 860);

  // Subtle central emblem
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(c.width / 2, 785, 130, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = "800 44px Inter, Helvetica, Arial, sans-serif";
  ctx.fillText("10 GEM MINT", c.width / 2, 780);
  ctx.fillStyle = "#9ca3af";
  ctx.font = "600 22px Inter, Helvetica, Arial, sans-serif";
  ctx.fillText("MEGA GENGAR EX · #284/217", c.width / 2, 822);

  // Bottom engraved mark
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.font = "700 26px Inter, Helvetica, Arial, sans-serif";
  ctx.fillText("LOWPOPGRADING.COM", c.width / 2, 1272);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAcrylicEdgeTexture() {
  // Subtle micro-molded acrylic edge lines (like real ultrasonic slab seams)
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#d8dde6";
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = "#9aa3b2";
  ctx.fillRect(0, 28, 64, 8);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 26, 64, 2);
  ctx.fillRect(0, 36, 64, 2);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function initHeroSlab3D() {
  const container = document.getElementById("heroSlab3D");
  const canvas = document.getElementById("heroSlabCanvas");
  const toggleBtn = document.getElementById("slabSpinToggle");
  const resetBtn = document.getElementById("slabResetBtn");
  const hint = document.getElementById("slabDragHint");
  if (!container || !canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return; // Graceful fallback to poster image if WebGL unavailable
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.environment = createStudioEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.15, 7.6);
  camera.lookAt(0, -0.05, 0);

  // Crisp studio lighting (neutral white/silver, no neon tint)
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(4, 6, 7);
  scene.add(keyLight);

  const rimLeft = new THREE.DirectionalLight(0xdce6f5, 0.9);
  rimLeft.position.set(-6, 2, -3);
  scene.add(rimLeft);

  const rimRight = new THREE.DirectionalLight(0xffffff, 0.65);
  rimRight.position.set(6, -1, -4);
  scene.add(rimRight);

  // Assembly group (slab + sleek stand turn together)
  const pivot = new THREE.Group();
  pivot.position.y = -0.05;
  scene.add(pivot);

  // Slab dimensions matching gengar.png (1510 x 2651 -> ratio 0.5696)
  const W = 2.06;
  const H = 3.62;
  const D = 0.15;
  const R = 0.11;
  const BEVEL = 0.022;

  // 1. Extruded crystal-clear acrylic body with beveled edges
  const bodyGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(W - BEVEL * 2, H - BEVEL * 2, R), {
    depth: D,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelSegments: 5,
    curveSegments: 20,
  });
  bodyGeo.center();

  const edgeTex = createAcrylicEdgeTexture();
  const acrylicBodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6ebf2,
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    reflectivity: 0.95,
    bumpMap: edgeTex,
    bumpScale: 0.004,
  });
  const slabBody = new THREE.Mesh(bodyGeo, acrylicBodyMat);
  pivot.add(slabBody);

  // 2. Front Gengar slab artwork plane with realistic clearcoat glare
  const loader = new THREE.TextureLoader();
  loader.load(
    "gengar.png",
    (frontTex) => {
      frontTex.colorSpace = THREE.SRGBColorSpace;
      frontTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      frontTex.minFilter = THREE.LinearMipmapLinearFilter;

      const faceGeo = createRoundedPlaneGeometry(W - BEVEL * 2, H - BEVEL * 2, R);
      const frontMat = new THREE.MeshPhysicalMaterial({
        map: frontTex,
        roughness: 0.16,
        metalness: 0.02,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 0.85,
      });
      const frontMesh = new THREE.Mesh(faceGeo, frontMat);
      frontMesh.position.z = D / 2 + BEVEL + 0.002;
      pivot.add(frontMesh);

      // 3. Back face
      const backMat = new THREE.MeshPhysicalMaterial({
        map: createBackTexture(),
        roughness: 0.24,
        metalness: 0.05,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      });
      const backMesh = new THREE.Mesh(faceGeo, backMat);
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -(D / 2 + BEVEL + 0.002);
      pivot.add(backMesh);

      // Reveal live 3D canvas
      container.dataset.slabState = "live";
    },
    undefined,
    () => {
      // Keep fallback poster visible on load error
    }
  );

  // 4. Minimalist matte-black museum display stand under the slab
  const standMat = new THREE.MeshStandardMaterial({
    color: 0x1a1b20,
    roughness: 0.45,
    metalness: 0.25,
  });
  const standGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.9), standMat);
  basePlate.position.set(0, -H / 2 - 0.06, 0.04);
  standGroup.add(basePlate);

  const frontLip = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.22, 0.07), standMat);
  frontLip.position.set(0, -H / 2 + 0.04, D / 2 + BEVEL + 0.06);
  standGroup.add(frontLip);

  const backSupport = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 0.07), standMat);
  backSupport.position.set(0, -H / 2 + 0.24, -(D / 2 + BEVEL + 0.12));
  backSupport.rotation.x = 0.22;
  standGroup.add(backSupport);

  // Slight backward display tilt like a real slab in a stand
  slabBody.position.y = 0;
  pivot.add(standGroup);

  // Resize observer
  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(360, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  // Interactive orbit + inertia + auto-turntable
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let autoSpin = !prefersReduced;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  let rotY = -0.26;
  let rotX = -0.05;
  let velY = 0;
  let velX = 0;

  function updateToggleIcon() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-pressed", String(!autoSpin));
    toggleBtn.innerHTML = autoSpin
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>';
  }
  updateToggleIcon();

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = 0;
    velX = 0;
    canvas.setPointerCapture(e.pointerId);
    container.classList.add("is-dragging");
    if (hint) hint.style.opacity = "0";
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.009;
    velX = dy * 0.006;
    rotY += velY;
    rotX = Math.max(-0.48, Math.min(0.42, rotX + velX));
  });

  function endDrag() {
    isDragging = false;
    container.classList.remove("is-dragging");
  }
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  toggleBtn?.addEventListener("click", () => {
    autoSpin = !autoSpin;
    updateToggleIcon();
  });

  resetBtn?.addEventListener("click", () => {
    rotY = -0.26;
    rotX = -0.05;
    velY = 0;
    velX = 0;
  });

  let rafId = null;
  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!isDragging) {
      if (Math.abs(velY) > 0.0002 || Math.abs(velX) > 0.0002) {
        rotY += velY;
        rotX = Math.max(-0.48, Math.min(0.42, rotX + velX));
        velY *= 0.94;
        velX *= 0.92;
      } else if (autoSpin) {
        rotY += 0.0055;
      }
    }
    pivot.rotation.y = rotY;
    pivot.rotation.x = rotX;
    renderer.render(scene, camera);
  }
  animate();

  // Pause rendering when tab hidden to save battery
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      animate();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeroSlab3D);
} else {
  initHeroSlab3D();
}
