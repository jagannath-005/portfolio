import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Optimized Crimson 3D WebGL scene with:
 * - Sculpted faceted #F43F65 crystal, #FF8290 ring, and obsidian #1D1826 octahedron
 * - Ambient crimson & purple lighting + subtle mouse-reactive spotlight
 * - Scroll parallax and mobile/reduced-motion optimizations
 */
export default function HeroScene3D({ theme = 'dark' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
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
    camera.position.set(0, 0, 12);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Ambient red & purple lighting
    const ambient = new THREE.AmbientLight(theme === 'dark' ? 0xc4b5fd : 0xf5f3ff, 0.75);
    scene.add(ambient);

    const purpleRim = new THREE.DirectionalLight(0x8b5cf6, 1.35);
    purpleRim.position.set(-8, 5, 5);
    scene.add(purpleRim);

    const crimsonKey = new THREE.DirectionalLight(0xf43f65, 1.75);
    crimsonKey.position.set(7, 7, 9);
    scene.add(crimsonKey);

    // Subtle mouse-reactive point light
    const mouseLight = new THREE.PointLight(0xff8290, 3.2, 20);
    mouseLight.position.set(2, 1, 5);
    scene.add(mouseLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Primary Crimson faceted crystal
    const icoGeo = new THREE.IcosahedronGeometry(isMobile ? 1.65 : 2.1, 0);
    const icoMat = new THREE.MeshPhysicalMaterial({
      color: 0xf43f65,
      emissive: 0x4c0519,
      emissiveIntensity: theme === 'dark' ? 0.35 : 0.18,
      roughness: 0.18,
      metalness: 0.12,
      transmission: 0.42,
      transparent: true,
      opacity: theme === 'dark' ? 0.78 : 0.55,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(isMobile ? 1.8 : 3.6, 0.4, -1.4);
    group.add(icoMesh);

    const icoWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(icoGeo),
      new THREE.LineBasicMaterial({ color: 0xff8290, transparent: true, opacity: 0.48 })
    );
    icoMesh.add(icoWire);

    // 2. Coral-rose floating torus
    const torusGeo = new THREE.TorusGeometry(isMobile ? 0.95 : 1.3, 0.16, 18, 48);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0xff8290,
      emissive: 0x881337,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.42,
      transparent: true,
      opacity: theme === 'dark' ? 0.36 : 0.3,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.position.set(isMobile ? -2.2 : -5.4, 2.5, -4.2);
    torusMesh.rotation.set(0.6, 0.4, 0.2);
    group.add(torusMesh);

    // 3. Obsidian metallic octahedron
    const octGeo = new THREE.OctahedronGeometry(0.85, 0);
    const octMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0x1d1826 : 0x3b2f4a,
      emissive: 0xf43f65,
      emissiveIntensity: 0.15,
      roughness: 0.24,
      metalness: 0.78,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    octMesh.position.set(isMobile ? -1.5 : -3.5, -2.1, -0.9);
    group.add(octMesh);

    // 4. Thin orbital ring
    const orbitGeo = new THREE.TorusGeometry(isMobile ? 2.4 : 3.25, 0.02, 10, 72);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xff8290,
      transparent: true,
      opacity: 0.28,
    });
    const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
    orbitMesh.position.copy(icoMesh.position);
    orbitMesh.rotation.set(1.15, 0.3, 0);
    group.add(orbitMesh);

    // 5. Glowing sparse particles
    const particleCount = isMobile ? 28 : 64;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: theme === 'dark' ? 0xffaa75 : 0xf43f65,
      size: 0.075,
      transparent: true,
      opacity: theme === 'dark' ? 0.52 : 0.38,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      if (isMobile || prefersReduced) return;
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let scrollOffset = 0;
    const handleScroll = () => {
      scrollOffset = Math.min(window.scrollY / 900, 1);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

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

      icoMesh.rotation.x = t * 0.2;
      icoMesh.rotation.y = t * 0.28;
      icoMesh.position.y = 0.4 + Math.sin(t * 1.05) * 0.22;

      torusMesh.rotation.x = 0.6 + t * 0.16;
      torusMesh.rotation.y = 0.4 + t * 0.22;
      torusMesh.position.y = 2.5 + Math.cos(t * 0.9) * 0.18;

      octMesh.rotation.y = -t * 0.42;
      octMesh.rotation.z = t * 0.22;
      octMesh.position.y = -2.1 + Math.sin(t * 1.2 + 1) * 0.16;

      orbitMesh.rotation.z = t * 0.14;
      particles.rotation.y = t * 0.025;

      // Subtle mouse-reactive light & camera parallax
      mouseLight.position.x += (pointer.x * 5 - mouseLight.position.x) * 0.06;
      mouseLight.position.y += (pointer.y * 3 - mouseLight.position.y) * 0.06;

      group.rotation.y += (pointer.x * 0.14 - group.rotation.y) * 0.05;
      group.rotation.x += (-pointer.y * 0.09 - group.rotation.x) * 0.05;

      // Scroll-depth parallax
      camera.position.y += (-scrollOffset * 1.15 - camera.position.y) * 0.08;

      renderer.render(scene, camera);
    };

    if (!prefersReduced) {
      animate();
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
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
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
