import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Scene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.055);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.2, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x22d3ee, 2.6);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 2.0);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const warmLight = new THREE.PointLight(0xf59e0b, 1.8, 16);
    warmLight.position.set(2, -3, 4);
    scene.add(warmLight);

    // Master Rig Group (positioned/rotated by ScrollTrigger)
    const rigGroup = new THREE.Group();
    const initialX = window.innerWidth >= 1024 ? 1.85 : 0;
    rigGroup.position.set(initialX, 0, 0);
    scene.add(rigGroup);

    // 1. Inner Faceted Obsidian Core
    const coreGeo = new THREE.IcosahedronGeometry(1.08, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b1120,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0x083344,
      emissiveIntensity: 0.9,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rigGroup.add(coreMesh);

    // 2. Outer Geodesic Wireframe Shell
    const cageGeo = new THREE.IcosahedronGeometry(1.38, 2);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rigGroup.add(cageMesh);

    // 3. Architectural Blueprint Frame (Edges)
    const boxGeo = new THREE.BoxGeometry(2.35, 2.35, 2.35);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
    });
    const blueprintFrame = new THREE.LineSegments(edgesGeo, edgesMat);
    rigGroup.add(blueprintFrame);

    // 4. Orbital Rings + Satellite Nodes
    const ringConfigs = [
      { radius: 1.95, tube: 0.012, color: 0x22d3ee, tiltX: 1.1, tiltY: 0.35, opacity: 0.55 },
      { radius: 2.45, tube: 0.01, color: 0x818cf8, tiltX: -0.75, tiltY: 0.8, opacity: 0.4 },
      { radius: 2.95, tube: 0.008, color: 0xf59e0b, tiltX: 0.45, tiltY: -1.0, opacity: 0.32 },
    ];

    const ringGroups = ringConfigs.map((cfg, idx) => {
      const group = new THREE.Group();
      group.rotation.set(cfg.tiltX, cfg.tiltY, 0);

      const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const torusMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const torus = new THREE.Mesh(torusGeo, torusMat);
      group.add(torus);

      // Satellite node on ring
      const nodeGeo = new THREE.SphereGeometry(0.065, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({ color: cfg.color });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = idx * 2.1;
      node.position.set(
        Math.cos(angle) * cfg.radius,
        Math.sin(angle) * cfg.radius,
        0
      );
      group.add(node);

      rigGroup.add(group);
      return group;
    });

    // 5. Neural Particle Field
    const particleCount = 1100;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color(0x22d3ee);
    const c2 = new THREE.Color(0x818cf8);
    const c3 = new THREE.Color(0xf59e0b);

    for (let i = 0; i < particleCount; i++) {
      const r = 4.2 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 2;

      const pick = Math.random();
      const chosen = pick < 0.6 ? c1 : pick < 0.88 ? c2 : c3;
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      sizeAttenuation: true,
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleField);

    // Mouse Parallax State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // ScrollTrigger Choreography
    const scrollState = {
      camX: 0,
      camY: 0.2,
      camZ: 7.2,
      lookX: 0,
      lookY: 0,
    };

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const isDesktop = () => window.innerWidth >= 1024;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#scroll-root',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.25,
        },
      });

      // Phase 1: Hero -> About (shift sculpture left, camera glides closer)
      tl.to(
        rigGroup.position,
        {
          x: () => (isDesktop() ? -1.95 : 0),
          y: 0.15,
          z: -0.4,
          duration: 1.2,
          ease: 'power1.inOut',
        },
        0
      )
        .to(
          rigGroup.rotation,
          { x: 0.35, y: Math.PI * 0.65, z: 0.15, duration: 1.2 },
          0
        )
        .to(
          scrollState,
          { camX: -0.25, camY: 0.1, camZ: 6.4, duration: 1.2 },
          0
        )

        // Phase 2: About -> Work (dramatic low-angle orbit, wireframe expands)
        .to(
          rigGroup.position,
          {
            x: () => (isDesktop() ? 1.55 : 0),
            y: -0.25,
            z: -1.4,
            duration: 1.6,
            ease: 'power1.inOut',
          },
          1.2
        )
        .to(
          rigGroup.rotation,
          { x: -0.4, y: Math.PI * 1.45, z: -0.25, duration: 1.6 },
          1.2
        )
        .to(
          cageMesh.scale,
          { x: 1.32, y: 1.32, z: 1.32, duration: 1.6 },
          1.2
        )
        .to(
          blueprintFrame.scale,
          { x: 1.25, y: 1.25, z: 1.25, duration: 1.6 },
          1.2
        )
        .to(
          scrollState,
          { camX: 0.4, camY: -0.35, camZ: 6.8, duration: 1.6 },
          1.2
        )

        // Phase 3: Work -> Hackathons (shift left, indigo/amber accent shift)
        .to(
          rigGroup.position,
          {
            x: () => (isDesktop() ? -1.6 : 0),
            y: 0.25,
            z: -0.8,
            duration: 1.2,
          },
          2.8
        )
        .to(
          rigGroup.rotation,
          { x: 0.55, y: Math.PI * 2.2, z: 0.35, duration: 1.2 },
          2.8
        )
        .to(
          coreMat.emissive,
          { r: 0.18, g: 0.09, b: 0.35, duration: 1.2 },
          2.8
        )

        // Phase 4: Hackathons -> Education & Skills (elevated constellation view)
        .to(
          rigGroup.position,
          { x: 0, y: -0.1, z: -1.6, duration: 1.4 },
          4.0
        )
        .to(
          rigGroup.rotation,
          { x: 0.9, y: Math.PI * 3.0, z: 0, duration: 1.4 },
          4.0
        )
        .to(
          scrollState,
          { camX: 0, camY: 1.1, camZ: 7.4, lookY: -0.2, duration: 1.4 },
          4.0
        )

        // Phase 5: Skills -> Contact (calm centered close-up)
        .to(
          rigGroup.position,
          { x: 0, y: 0.1, z: 0.3, duration: 1.2 },
          5.4
        )
        .to(
          rigGroup.rotation,
          { x: 0.15, y: Math.PI * 3.75, z: 0.08, duration: 1.2 },
          5.4
        )
        .to(
          cageMesh.scale,
          { x: 1.05, y: 1.05, z: 1.05, duration: 1.2 },
          5.4
        )
        .to(
          coreMat.emissive,
          { r: 0.03, g: 0.22, b: 0.3, duration: 1.2 },
          5.4
        )
        .to(
          scrollState,
          { camX: 0, camY: 0, camZ: 5.9, lookX: 0, lookY: 0, duration: 1.2 },
          5.4
        );
    });

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      if (!prefersReducedMotion) {
        const pulse = 1 + Math.sin(elapsed * 1.4) * 0.035;
        coreMesh.scale.setScalar(pulse);
        coreMesh.rotation.y = elapsed * 0.18;
        coreMesh.rotation.x = elapsed * 0.11;
        cageMesh.rotation.y = -elapsed * 0.12;
        blueprintFrame.rotation.z = elapsed * 0.08;
        blueprintFrame.rotation.y = elapsed * 0.05;

        ringGroups[0].rotation.z = elapsed * 0.32;
        ringGroups[1].rotation.z = -elapsed * 0.24;
        ringGroups[2].rotation.z = elapsed * 0.18;

        particleField.rotation.y = elapsed * 0.025 + pointer.x * 0.08;
        particleField.rotation.x = pointer.y * 0.06;
        warmLight.intensity = 1.6 + Math.sin(elapsed * 1.1) * 0.4;
      }

      camera.position.x = scrollState.camX + pointer.x * 0.42;
      camera.position.y = scrollState.camY + pointer.y * 0.3;
      camera.position.z = scrollState.camZ;
      camera.lookAt(scrollState.lookX, scrollState.lookY, 0);

      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ctx.revert();

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      boxGeo.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
