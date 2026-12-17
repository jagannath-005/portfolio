import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Optimized Crimson 3D neural-lattice sphere backdrop for the skills section.
 */
export default function DarkCoreScene3D({ theme = 'dark' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    if (isMobile) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 9);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const sphereGeo = new THREE.IcosahedronGeometry(3.1, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf43f65,
      wireframe: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.16 : 0.11,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, wireMat);
    sphereMesh.position.set(2.9, 0, -1);
    scene.add(sphereMesh);

    const pointsMat = new THREE.PointsMaterial({
      color: 0xffaa75,
      size: 0.06,
      transparent: true,
      opacity: theme === 'dark' ? 0.5 : 0.35,
    });
    const points = new THREE.Points(sphereGeo, pointsMat);
    sphereMesh.add(points);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    if (prefersReduced) {
      renderer.render(scene, camera);
    }

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      if (prefersReduced) return;
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      sphereMesh.rotation.y = t * 0.11;
      sphereMesh.rotation.x = t * 0.055;
      renderer.render(scene, camera);
    };
    if (!prefersReduced) {
      animate();
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      sphereGeo.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
    />
  );
}
