import { AmbientLight, BufferGeometry, Color, DirectionalLight, DoubleSide, Float32BufferAttribute, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from "three";

function ribbonGeometry() {
  const vertices: number[] = [];
  const indices: number[] = [];
  const count = 120;
  for (let i = 0; i <= count; i += 1) {
    const f = i / count;
    const t = 0.3 + f * Math.PI * 1.61;
    const center = new Vector3(2.55 * Math.cos(t), 1.65 * Math.sin(t), -0.54 + 0.6 * Math.cos(2 * t));
    const twist = t * 1.35;
    const radius = 0.11 + 0.30 * Math.sin(Math.PI * f) ** 0.7;
    const across = new Vector3(Math.cos(t) * Math.cos(twist), Math.sin(t) * Math.cos(twist), Math.sin(twist));
    for (const side of [-1, 1]) vertices.push(...center.clone().addScaledVector(across, side * radius).toArray());
    if (i > 0) {
      const p = (i - 1) * 2;
      indices.push(p, p + 1, p + 2, p + 2, p + 1, p + 3);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function mountRibbon(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 20);
  camera.position.z = 7.5;
  const geometry = ribbonGeometry();
  const material = new MeshStandardMaterial({ color: new Color("#467fd9"), emissive: new Color("#132c58"), roughness: 0.32, metalness: 0.14, side: DoubleSide });
  const ribbon = new Mesh(geometry, material);
  scene.add(ribbon, new AmbientLight("#b5cdfa", 1.1));
  const key = new DirectionalLight("#e4f0ff", 2.8);
  key.position.set(-2, 4, 3);
  const rim = new DirectionalLight("#458af8", 2);
  rim.position.set(4, -2, 2);
  scene.add(key, rim);
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  const surface = canvas.parentElement!;
  const resize = new ResizeObserver(() => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.45));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });
  const pointer = (event: PointerEvent) => {
    const bounds = surface.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
    pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
  };
  const reset = () => { pointerX = 0; pointerY = 0; };
  function render(time: number) {
    const top = surface.getBoundingClientRect().top;
    ribbon.rotation.y += (pointerX * 0.42 - ribbon.rotation.y) * 0.08;
    ribbon.rotation.x += ((-0.18 + pointerY * 0.35) - ribbon.rotation.x) * 0.08;
    ribbon.rotation.z = -0.19 + Math.sin(time / 2300) * 0.055 + Math.min(0.25, Math.max(0, -top / 1600));
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }
  resize.observe(canvas);
  surface.addEventListener("pointermove", pointer);
  surface.addEventListener("pointerleave", reset);
  canvas.dataset.active = "true";
  frame = requestAnimationFrame(render);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    surface.removeEventListener("pointermove", pointer);
    surface.removeEventListener("pointerleave", reset);
    delete canvas.dataset.active;
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
