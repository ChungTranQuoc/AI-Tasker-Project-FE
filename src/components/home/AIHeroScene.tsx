import { useEffect, useRef } from "react";
import * as THREE from "three";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";

const MODEL_URL = "/models/rumba-dancing.fbx";
const PLATFORM_Y = -1.7;

const createStarField = () => {
  const starCount = 900;
  const positions = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i += 1) {
    const index = i * 3;
    positions[index] = (Math.random() - 0.5) * 28;
    positions[index + 1] = (Math.random() - 0.5) * 18;
    positions[index + 2] = -Math.random() * 18 - 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xb9ddff,
    size: 0.035,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });

  return new THREE.Points(geometry, material);
};

const disposeObject = (object: THREE.Object3D) => {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;

    if (mesh.geometry) {
      mesh.geometry.dispose();
    }

    const material = mesh.material;
    if (Array.isArray(material)) {
      material.forEach((item) => item.dispose());
    } else if (material) {
      material.dispose();
    }
  });
};

function AIHeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return;

    let isDisposed = false;
    let animationFrameId = 0;
    let mixer: THREE.AnimationMixer | null = null;
    let model: THREE.Group | null = null;
    let targetRotationY = 0;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x061a3a, 0.035);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
    camera.position.set(0, 1.35, 7.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const clock = new THREE.Clock();
    const starField = createStarField();
    scene.add(starField);

    const ambientLight = new THREE.AmbientLight(0x9ecbff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 7);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.6);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 96),
      new THREE.MeshStandardMaterial({
        color: 0x0d3b66,
        metalness: 0.55,
        roughness: 0.42,
        transparent: true,
        opacity: 0.58,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = PLATFORM_Y;
    floor.receiveShadow = true;
    scene.add(floor);

    const platformRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.18, 0.015, 12, 128),
      new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.82,
      }),
    );
    platformRing.rotation.x = Math.PI / 2;
    platformRing.position.y = PLATFORM_Y + 0.02;
    scene.add(platformRing);

    const resizeRenderer = () => {
      const { width, height } = container.getBoundingClientRect();

      if (width <= 0 || height <= 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const resizeObserver = new ResizeObserver(resizeRenderer);
    resizeObserver.observe(container);
    resizeRenderer();

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      targetRotationY = x * 0.34;
    };

    container.addEventListener("pointermove", handlePointerMove);

    const loader = new FBXLoader();
    loader.load(MODEL_URL, (loadedModel) => {
      if (isDisposed) {
        disposeObject(loadedModel);
        return;
      }

      model = loadedModel;
      model.traverse((child) => {
        const mesh = child as THREE.Mesh;

        if (!mesh.isMesh) return;

        mesh.castShadow = true;
        mesh.receiveShadow = true;
      });

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = size.y > 0 ? 3.15 / size.y : 0.035;

      model.scale.setScalar(scale);
      model.position.set(
        -center.x * scale,
        PLATFORM_Y - box.min.y * scale,
        -center.z * scale,
      );
      model.rotation.y = -0.2;

      scene.add(model);

      if (model.animations.length > 0) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(model.animations[0]).play();
      }
    });

    const animate = () => {
      const delta = clock.getDelta();

      starField.rotation.y += delta * 0.012;
      platformRing.rotation.z += delta * 0.28;

      if (model) {
        model.rotation.y += (targetRotationY - model.rotation.y) * 0.035;
      }

      mixer?.update(delta);
      renderer.render(scene, camera);

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);

      if (model) {
        scene.remove(model);
        disposeObject(model);
      }

      scene.remove(starField, floor, platformRing);
      disposeObject(starField);
      floor.geometry.dispose();
      floor.material.dispose();
      platformRing.geometry.dispose();
      platformRing.material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative size-full overflow-hidden bg-[radial-gradient(circle_at_52%_42%,rgba(56,189,248,0.26),transparent_34%),linear-gradient(135deg,#03152f_0%,#062a5d_45%,#020817_100%)]"
    >
      <div className="pointer-events-none absolute inset-x-8 top-8 h-px bg-cyan-200/40" />
      <div className="pointer-events-none absolute inset-x-10 bottom-8 h-px bg-cyan-300/25" />
      <canvas ref={canvasRef} className="block size-full" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] opacity-20" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cyan-200/25" />
    </div>
  );
}

export default AIHeroScene;
