import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";

const ThreeBackground = () => {
  const containerRef = useRef(null);
  const { theme } = useTheme();
  const sceneRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Particle field. Scale density to viewport so phones don't choke.
    const isSmall = window.innerWidth < 640;
    const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
    const particleCount = isSmall ? 500 : isTablet ? 900 : 1400;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      speeds[i] = 0.002 + Math.random() * 0.006;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 0.06,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Floating wireframe shapes
    const shapeGroup = new THREE.Group();
    const shapeDefs = [
      { geo: new THREE.IcosahedronGeometry(2.2, 0), pos: [-9, 3, -5] },
      { geo: new THREE.TorusGeometry(1.6, 0.45, 16, 60), pos: [10, -3, -6] },
      { geo: new THREE.OctahedronGeometry(1.8, 0), pos: [6, 5, -8] },
      { geo: new THREE.TetrahedronGeometry(1.6, 0), pos: [-8, -4, -4] },
    ];
    const shapeMeshes = [];
    shapeDefs.forEach(({ geo, pos }) => {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...pos);
      shapeMeshes.push(m);
      shapeGroup.add(m);
    });
    scene.add(shapeGroup);

    sceneRef.current = { scene, points, material, shapeMeshes };

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMouseMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      const pos = geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += speeds[i] * 0.5;
        if (pos[i * 3 + 1] > 20) pos[i * 3 + 1] = -20;
      }
      geometry.attributes.position.needsUpdate = true;

      points.rotation.y = t * 0.03 + mouse.x * 0.2;
      points.rotation.x = mouse.y * 0.15;

      shapeMeshes.forEach((m, i) => {
        m.rotation.x = t * (0.15 + i * 0.05);
        m.rotation.y = t * (0.1 + i * 0.04);
        m.position.y += Math.sin(t + i) * 0.003;
      });
      shapeGroup.rotation.y = mouse.x * 0.1;

      camera.position.x += (mouse.x * 2 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 2 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      shapeMeshes.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update colors when theme changes
  useEffect(() => {
    if (!sceneRef.current) return;
    const { material, shapeMeshes } = sceneRef.current;
    const particleColor = theme === "dark" ? 0xc4b5fd : 0x7c3aed;
    const shapeColor = theme === "dark" ? 0xf472b6 : 0xa855f7;
    material.color = new THREE.Color(particleColor);
    material.opacity = theme === "dark" ? 0.85 : 0.55;
    shapeMeshes.forEach((m) => {
      m.material.color = new THREE.Color(shapeColor);
      m.material.opacity = theme === "dark" ? 0.18 : 0.22;
    });
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default ThreeBackground;
