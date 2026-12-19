import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type IntroPhase = 'dark' | 'lines' | 'emblem' | 'sweep' | 'card' | 'open' | 'settled';

interface BallroomSceneProps {
  introPhase: IntroPhase;
  scrollProgress: number;
}

function createChampagneDustTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
    grad.addColorStop(0.28, 'rgba(214, 180, 107, 0.85)');
    grad.addColorStop(0.65, 'rgba(146, 112, 68, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a high-contrast studio reflection environment map in-memory
 * so Champagne Gold and Bronze Art Deco geometry exhibits genuine metallic gleam.
 */
function createArtDecoStudioEnv(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x09090b);

  const addPanel = (
    color: number,
    intensity: number,
    w: number,
    h: number,
    pos: [number, number, number],
    rotY = 0
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.rotation.y = rotY;
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  };

  // Warm champagne gold studio softboxes + emerald architectural bounce
  addPanel(0xfff0c9, 3.8, 12, 3.5, [0, 8, 8]);
  addPanel(0xd6b46b, 2.8, 3, 14, [-10, 2, 4], Math.PI / 3);
  addPanel(0xd6b46b, 2.8, 3, 14, [10, 2, 4], -Math.PI / 3);
  addPanel(0x927044, 1.8, 16, 4, [0, -8, 6]);
  addPanel(0x123a32, 1.4, 18, 12, [0, 0, -12]);

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt.texture;
}

export function BallroomScene({ introPhase, scrollProgress }: BallroomSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<IntroPhase>(introPhase);
  const scrollRef = useRef<number>(scrollProgress);

  useEffect(() => {
    phaseRef.current = introPhase;
  }, [introPhase]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = createArtDecoStudioEnv(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(46, mount.clientWidth / mount.clientHeight, 0.1, 120);
    camera.position.set(0, 0, 12.5);

    // Lighting
    const ambient = new THREE.AmbientLight(0xf5efe3, 0.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe9b5, 2.2);
    keyLight.position.set(5, 8, 9);
    scene.add(keyLight);

    const emeraldRim = new THREE.PointLight(0x1b6656, 3.6, 36);
    emeraldRim.position.set(-7, -3, 5);
    scene.add(emeraldRim);

    const sweepSpot = new THREE.PointLight(0xfff1c6, 0, 28);
    sweepSpot.position.set(-8, 1.5, 6.5);
    scene.add(sweepSpot);

    // Shared Metallic Materials
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6b46b,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.75,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.5,
    });

    const bronzeMat = new THREE.MeshPhysicalMaterial({
      color: 0x927044,
      metalness: 0.88,
      roughness: 0.26,
      clearcoat: 0.45,
      envMapIntensity: 1.25,
    });

    const obsidianInlayMat = new THREE.MeshPhysicalMaterial({
      color: 0x101012,
      metalness: 0.2,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.0,
    });

    const emeraldInlayMat = new THREE.MeshPhysicalMaterial({
      color: 0x123a32,
      metalness: 0.35,
      roughness: 0.22,
      clearcoat: 0.9,
      envMapIntensity: 1.2,
    });

    // ==========================================
    // 1. 3D METALLIC ART DECO EMBLEM CREST
    // ==========================================
    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    // Outer stepped octagonal frame ring
    const outerOct = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.065, 16, 8), goldMat);
    outerOct.rotation.z = Math.PI / 8;
    emblemGroup.add(outerOct);

    const innerOct = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.045, 12, 8), bronzeMat);
    emblemGroup.add(innerOct);

    // 12 radial Art Deco sunburst blades
    const rayGeo = new THREE.ConeGeometry(0.11, 1.35, 4);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const ray = new THREE.Mesh(rayGeo, i % 2 === 0 ? goldMat : bronzeMat);
      const dist = i % 2 === 0 ? 1.55 : 1.32;
      ray.position.set(Math.cos(angle) * dist, Math.sin(angle) * dist, -0.08);
      ray.rotation.z = angle - Math.PI / 2;
      emblemGroup.add(ray);
    }

    // Central beveled diamond shield
    const diamondShape = new THREE.Shape();
    diamondShape.moveTo(0, 1.18);
    diamondShape.lineTo(0.84, 0);
    diamondShape.lineTo(0, -1.18);
    diamondShape.lineTo(-0.84, 0);
    diamondShape.closePath();

    const diamondGeo = new THREE.ExtrudeGeometry(diamondShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.055,
      bevelSegments: 3,
    });
    diamondGeo.center();
    const diamondCore = new THREE.Mesh(diamondGeo, obsidianInlayMat);
    emblemGroup.add(diamondCore);

    // Gold inner beveled diamond rim
    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.05, 12, 4), goldMat);
    rimRing.scale.set(0.88, 1.24, 1);
    rimRing.position.z = 0.09;
    emblemGroup.add(rimRing);

    // Emerald center jewel octahedron
    const emeraldGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), emeraldInlayMat);
    emeraldGem.scale.set(0.85, 1.25, 0.55);
    emeraldGem.position.z = 0.15;
    emblemGroup.add(emeraldGem);

    // Interlocking filigree orbital rings
    const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.018, 8, 72), goldMat);
    orbitRingA.rotation.x = Math.PI * 0.36;
    emblemGroup.add(orbitRingA);

    const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.014, 8, 72), bronzeMat);
    orbitRingB.rotation.y = Math.PI * 0.34;
    emblemGroup.add(orbitRingB);

    emblemGroup.scale.setScalar(0.001);

    // ==========================================
    // 2. GRAND BALLROOM ARCHITECTURAL BACKGROUND
    // ==========================================
    const ballroomGroup = new THREE.Group();
    scene.add(ballroomGroup);

    const lineGoldMat = new THREE.LineBasicMaterial({
      color: 0xd6b46b,
      transparent: true,
      opacity: 0.24,
    });

    const lineBronzeMat = new THREE.LineBasicMaterial({
      color: 0x927044,
      transparent: true,
      opacity: 0.18,
    });

    // Overhead Grand Tiered Chandelier Concentric Geometric Rings
    const chandelierGroup = new THREE.Group();
    chandelierGroup.position.set(0, 4.4, -5.5);
    ballroomGroup.add(chandelierGroup);

    const chandelierRadii = [5.2, 3.9, 2.7, 1.6];
    chandelierRadii.forEach((r, idx) => {
      const segs = idx % 2 === 0 ? 12 : 8;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.032 - idx * 0.004, 10, segs),
        idx % 2 === 0 ? goldMat : bronzeMat
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -idx * 0.42;
      chandelierGroup.add(ring);

      const wireGeo = new THREE.EdgesGeometry(new THREE.CylinderGeometry(r, r * 0.92, 0.5, segs, 1, true));
      const wire = new THREE.LineSegments(wireGeo, idx % 2 === 0 ? lineGoldMat : lineBronzeMat);
      wire.position.y = -idx * 0.42 - 0.15;
      chandelierGroup.add(wire);
    });

    // Symmetrical Flanking Ballroom Colonnades & Arches
    const pillarGeo = new THREE.CylinderGeometry(0.11, 0.14, 16, 8);
    const pillarPositions = [-7.8, -5.6, 5.6, 7.8];
    const zDepths = [-3.5, -8.5, -13.5];

    zDepths.forEach((zPos, zIdx) => {
      pillarPositions.forEach((xPos) => {
        const pillar = new THREE.Mesh(pillarGeo, zIdx === 0 ? bronzeMat : obsidianInlayMat);
        pillar.position.set(xPos * (1 + zIdx * 0.14), -0.5, zPos);
        ballroomGroup.add(pillar);

        const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
        cap.position.set(pillar.position.x, 4.8, zPos);
        ballroomGroup.add(cap);
      });

      // Overhead Art Deco Arch Rib linking left and right colonnades
      const archRing = new THREE.Mesh(
        new THREE.TorusGeometry(6.8 + zIdx * 0.9, 0.025, 8, 24, Math.PI),
        zIdx % 2 === 0 ? goldMat : bronzeMat
      );
      archRing.position.set(0, 2.2, zPos);
      ballroomGroup.add(archRing);
    });

    // Rotating 3D Geometric Polyhedra Accents on Flanks
    const leftDeco = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshPhysicalMaterial({
      color: 0xd6b46b,
      metalness: 0.92,
      roughness: 0.18,
      wireframe: true,
    }));
    leftDeco.position.set(-6.4, -1.6, -3);
    ballroomGroup.add(leftDeco);

    const rightDeco = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshPhysicalMaterial({
      color: 0x927044,
      metalness: 0.92,
      roughness: 0.18,
      wireframe: true,
    }));
    rightDeco.position.set(6.4, 1.4, -3.4);
    ballroomGroup.add(rightDeco);

    // Floating Champagne Gold Motes
    const moteCount = 460;
    const motePositions = new Float32Array(moteCount * 3);
    const moteSpeeds = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 26;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
      moteSpeeds[i] = 0.2 + Math.random() * 0.55;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteTexture = createChampagneDustTexture();
    const moteMat = new THREE.PointsMaterial({
      size: 0.2,
      map: moteTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Pointer tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop state
    let rafId = 0;
    const clock = new THREE.Clock();
    let currentEmblemScale = 0.001;
    let currentEmblemY = 0;
    let currentEmblemZ = 0;
    let sweepTimer = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const phase = phaseRef.current;
      const scroll = scrollRef.current;

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      // Determine Emblem Target Transform & Sweep Light based on phase
      let targetScale = 0.001;
      let targetY = 0;
      let targetZ = 0;
      let ballroomOpacityTarget = 0.15;

      if (phase === 'dark') {
        targetScale = 0.001;
        ballroomOpacityTarget = 0.04;
      } else if (phase === 'lines') {
        targetScale = 0.18;
        ballroomOpacityTarget = 0.2;
      } else if (phase === 'emblem') {
        targetScale = 1.05;
        targetY = 0.05;
        targetZ = 1.2;
        ballroomOpacityTarget = 0.45;
      } else if (phase === 'sweep') {
        targetScale = 1.08;
        targetY = 0.05;
        targetZ = 1.3;
        ballroomOpacityTarget = 0.55;
      } else if (phase === 'card' || phase === 'open') {
        targetScale = 0.52;
        targetY = 2.95;
        targetZ = -2.4;
        ballroomOpacityTarget = 0.65;
      } else {
        // Settled hero & scroll journey: emblem gracefully anchors upper ballroom crest
        targetScale = Math.max(0.28, 0.52 - scroll * 0.22);
        targetY = 2.85 + scroll * 3.6;
        targetZ = -4.2 - scroll * 2.5;
        ballroomOpacityTarget = 0.92;
      }

      currentEmblemScale += (targetScale - currentEmblemScale) * 0.065;
      currentEmblemY += (targetY - currentEmblemY) * 0.065;
      currentEmblemZ += (targetZ - currentEmblemZ) * 0.065;

      emblemGroup.scale.setScalar(currentEmblemScale);
      emblemGroup.position.set(pointer.x * 0.25, currentEmblemY + pointer.y * 0.2, currentEmblemZ);

      // Continuous royal rotation of the 3D Emblem
      emblemGroup.rotation.y = Math.sin(elapsed * 0.65) * 0.36 + (phase === 'emblem' ? elapsed * 0.55 : elapsed * 0.18);
      emblemGroup.rotation.x = Math.cos(elapsed * 0.5) * 0.1 + pointer.y * 0.15;
      orbitRingA.rotation.z += dt * 0.42;
      orbitRingB.rotation.z -= dt * 0.34;
      emeraldGem.rotation.y += dt * 0.9;

      // Golden Light Sweep transition
      if (phase === 'sweep') {
        sweepTimer += dt * 2.4;
        sweepSpot.intensity = 10.5;
        sweepSpot.position.x = -7 + Math.min(sweepTimer, 2.8) * 5.4;
        sweepSpot.position.y = 1.4 - Math.sin(sweepTimer) * 0.8;
      } else {
        sweepTimer = 0;
        // Subtle ambient sweeping highlight across metallic facets in settled state
        sweepSpot.intensity = phase === 'settled' ? 3.2 : 1.4;
        sweepSpot.position.x = Math.sin(elapsed * 0.45) * 7.5;
        sweepSpot.position.y = 2.5 + Math.cos(elapsed * 0.35) * 1.5;
      }

      // Ballroom architecture subtle perspective shift with Scroll & Pointer
      ballroomGroup.visible = ballroomOpacityTarget > 0.06;
      ballroomGroup.position.y = scroll * 4.5 - 0.6;
      ballroomGroup.position.z = -scroll * 3.8;
      ballroomGroup.rotation.y = pointer.x * 0.06;
      ballroomGroup.rotation.x = pointer.y * 0.04 + scroll * 0.14;

      chandelierGroup.rotation.y = elapsed * 0.12 + scroll * 1.6;
      leftDeco.rotation.y = elapsed * 0.35 + scroll * 2.0;
      leftDeco.rotation.x = elapsed * 0.22;
      rightDeco.rotation.y = -elapsed * 0.3 - scroll * 2.0;
      rightDeco.rotation.z = elapsed * 0.18;

      // Camera subtle depth breathing & scroll perspective
      camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (pointer.y * 0.35 - scroll * 1.2 - camera.position.y) * 0.04;
      camera.lookAt(0, -scroll * 0.8, -4);

      // Update floating champagne motes
      const posAttr = moteGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        let y = posAttr.getY(i) + moteSpeeds[i] * dt;
        const x = posAttr.getX(i) + Math.sin(elapsed * 0.6 + i) * 0.0025;
        if (y > 9.5) y = -9.5;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
      moteMat.opacity = phase === 'dark' ? 0.06 : phase === 'settled' ? 0.72 : 0.45;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      // Clean Three.js disposal
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      moteTexture.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2,
        pointerEvents: 'none',
      }}
    />
  );
}
