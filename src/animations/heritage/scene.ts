import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** One persistent mesh, real perspective and changing metal reflections. No photograph crossfades. */
export async function createHeritageScene(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x191512, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.domElement.className = "absolute inset-0 h-full w-full";
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 50);
  camera.position.set(0, 1.4, 10.3);
  camera.lookAt(0, -0.2, 0);
  // Studio softboxes baked into a tiny environment map; no remote HDR dependency.
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#352a23");
  const boxes: THREE.Mesh[] = [];
  for (const [x, y, z, w, h, power] of [
    [-4, 3, 2, 2, 7, 7],
    [4, 1, 1, 1, 6, 5],
    [0, 5, -2, 6, 2, 8],
    [0, -3, 3, 4, 1, 1],
  ]) {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(power, power * 0.88, power * 0.68),
        side: THREE.DoubleSide,
      }),
    );
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
    boxes.push(panel);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.035);
  scene.environment = environment.texture;
  pmrem.dispose();
  boxes.forEach((p) => {
    p.geometry.dispose();
    (p.material as THREE.Material).dispose();
  });
  const gold = new THREE.MeshStandardMaterial({
    color: "#e5b85d",
    metalness: 1,
    roughness: 0.24,
  });
  const body = new THREE.Mesh(
    new RoundedBoxGeometry(1.78, 3.2, 0.36, 5, 0.13),
    gold,
  );
  const bar = new THREE.Group();
  bar.add(body);
  scene.add(bar);
  // Original catalog pixels only, mapped onto the face; no AI stamps or invented serial.
  const texture = await new THREE.TextureLoader().loadAsync(
    "/images/products/gold-100g.png",
  );
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const faceShape = new THREE.Shape();
  const w = 1.55,
    h = 2.87,
    r = 0.09;
  faceShape.moveTo(-w / 2 + r, -h / 2);
  faceShape.lineTo(w / 2 - r, -h / 2);
  faceShape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  faceShape.lineTo(w / 2, h / 2 - r);
  faceShape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  faceShape.lineTo(-w / 2 + r, h / 2);
  faceShape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  faceShape.lineTo(-w / 2, -h / 2 + r);
  faceShape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const faceGeometry = new THREE.ShapeGeometry(faceShape, 12);
  const positions = faceGeometry.getAttribute("position"),
    uv = faceGeometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++)
    uv.setXY(
      i,
      (124 + (positions.getX(i) / w + 0.5) * 91) / 342,
      1 - (96 + (0.5 - positions.getY(i) / h) * 179) / 342,
    );
  const faceMaterial = new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.72,
    roughness: 0.33,
    color: "#fff1d0",
  });
  const face = new THREE.Mesh(faceGeometry, faceMaterial);
  face.position.z = 0.183;
  bar.add(face);
  // Quiet stone plinth and soft contact shadow; model remains attached to a physical stage.
  // Deterministic procedural stone and micro-grain textures, not product markings.
  const stoneCanvas = document.createElement("canvas");
  stoneCanvas.width = stoneCanvas.height = 512;
  const stoneContext = stoneCanvas.getContext("2d")!;
  const pixels = stoneContext.createImageData(512, 512);
  for (let y = 0; y < 512; y++)
    for (let x = 0; x < 512; x++) {
      const wave =
        x * 0.035 +
        y * 0.024 +
        Math.sin(y * 0.031) * 2 +
        Math.sin(x * 0.016 + y * 0.027) * 3;
      const vein = Math.pow(Math.max(0, 1 - Math.abs(Math.sin(wave))), 20);
      const grain = (Math.sin(x * 127.1 + y * 311.7) * 43758.5453) % 1;
      const base = 27 + 10 * Math.sin(wave * 0.7) + grain * 4;
      const i = (y * 512 + x) * 4;
      pixels.data[i] = base + vein * 65;
      pixels.data[i + 1] = base * 0.79 + vein * 47;
      pixels.data[i + 2] = base * 0.63 + vein * 28;
      pixels.data[i + 3] = 255;
    }
  stoneContext.putImageData(pixels, 0, 0);
  const stoneTexture = new THREE.CanvasTexture(stoneCanvas);
  stoneTexture.colorSpace = THREE.SRGBColorSpace;
  const stone = new THREE.MeshStandardMaterial({
    map: stoneTexture,
    bumpMap: stoneTexture,
    bumpScale: 0.018,

    color: "#a5947d",
    roughness: 0.86,
    metalness: 0.08,
  });
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(2.3, 2.34, 0.42, 80),
    stone,
  );
  plinth.position.y = -2.04;
  scene.add(plinth);
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const ctx = shadowCanvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 3, 64, 64, 64);
  grad.addColorStop(0, "rgba(0,0,0,.75)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
  const shadowMaterial = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    depthWrite: false,
  });
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.7, 2.5),
    shadowMaterial,
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.825;
  scene.add(shadow);
  scene.add(new THREE.HemisphereLight("#ffe6bd", "#191512", 2));
  const key = new THREE.DirectionalLight("#fff2db", 4);
  key.position.set(-3, 5, 4);
  scene.add(key);
  host.appendChild(renderer.domElement);
  let progress = 0,
    disposed = false;
  function render(value = progress) {
    if (disposed) return;
    progress = value;
    bar.rotation.set(
      -0.12 + Math.sin(value * Math.PI) * 0.16,
      -0.35 + value * Math.PI * 2,
      -0.22,
    );
    bar.position.y = -0.12;
    renderer.render(scene, camera);
    host.dataset.rotation = bar.rotation.y.toFixed(3);
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
    render();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return {
    render,
    dispose() {
      disposed = true;
      observer.disconnect();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => m.dispose());
        }
      });
      texture.dispose();
      shadowTexture.dispose();
      stoneTexture.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
