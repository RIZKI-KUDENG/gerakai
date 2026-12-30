import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { KinetSvg } from '../KinetSvg';

export interface ThreeKinetStageProps {
  mode: 'hero' | 'rig';
  active: boolean;
  eyeX?: number;
  eyeY?: number;
  glassesX?: number;
  glassesY?: number;
  autoOrbit?: boolean;
}

/**
 * Low-power, on-demand Three.js figurine of Kinet.
 * - Zero idle rAF loop: renders on pointer movement/prop change and stops once settled.
 * - Capped 30fps when autoOrbit is active, immediately cancelled when off-screen/paused.
 * - Full geometry, material, and renderer disposal on unmount.
 */
export default function ThreeKinetStage({
  mode,
  active,
  eyeX = 0,
  eyeY = 0,
  glassesX = 0,
  glassesY = 0,
  autoOrbit = false,
}: ThreeKinetStageProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const refs = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    bodyGroup: THREE.Group;
    eyesGroup: THREE.Group;
    glassesGroup: THREE.Group;
    renderOnce: () => void;
    targetRotX: number;
    targetRotY: number;
    curRotX: number;
    curRotY: number;
    rafId: number | null;
    lastTick: number;
    startLoop: () => void;
  } | null>(null);

  const latestProps = useRef({ mode, active, eyeX, eyeY, glassesX, glassesY, autoOrbit });
  latestProps.current = { mode, active, eyeX, eyeY, glassesX, glassesY, autoOrbit };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        stencil: false,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || 320, host.clientHeight || 240);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      (host.clientWidth || 320) / (host.clientHeight || 240),
      0.1,
      50,
    );
    camera.position.set(0, 0.35, 6.2);

    // Warm archival studio lighting
    const hemi = new THREE.HemisphereLight('#fffaf0', '#c8c0b0', 1.25);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight('#fff6e5', 1.35);
    keyLight.position.set(3.5, 4.5, 4.2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#8ad0c2', 0.65);
    rimLight.position.set(-4, 2.2, -3.5);
    scene.add(rimLight);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Travertine studio pedestal disc
    const baseGeo = track(new THREE.CylinderGeometry(1.75, 1.9, 0.22, 36));
    const baseMat = track(
      new THREE.MeshStandardMaterial({ color: '#e6dfd0', roughness: 0.9, metalness: 0.04 }),
    );
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -1.35;
    scene.add(base);

    const ringGeo = track(new THREE.TorusGeometry(1.78, 0.028, 12, 48));
    const ringMat = track(
      new THREE.MeshStandardMaterial({ color: '#0f6a5b', roughness: 0.5, metalness: 0.2 }),
    );
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = -1.24;
    scene.add(floorRing);

    // Kinet figurine group
    const bodyGroup = new THREE.Group();
    bodyGroup.position.y = -0.05;
    scene.add(bodyGroup);

    // Rounded prism body built via ExtrudeGeometry
    const bodyShape = new THREE.Shape();
    const w = 1.05;
    const h = 1.02;
    const r = 0.42;
    bodyShape.moveTo(-w + r, -h);
    bodyShape.lineTo(w - r, -h);
    bodyShape.quadraticCurveTo(w, -h, w, -h + r);
    bodyShape.lineTo(w, h - r);
    bodyShape.quadraticCurveTo(w, h, w - r, h);
    bodyShape.lineTo(-w + r, h);
    bodyShape.quadraticCurveTo(-w, h, -w, h - r);
    bodyShape.lineTo(-w, -h + r);
    bodyShape.quadraticCurveTo(-w, -h, -w + r, -h);

    const bodyGeo = track(
      new THREE.ExtrudeGeometry(bodyShape, {
        depth: 0.85,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.14,
        bevelThickness: 0.18,
      }),
    );
    bodyGeo.center();
    const emeraldMat = track(
      new THREE.MeshStandardMaterial({ color: '#0f6a5b', roughness: 0.42, metalness: 0.08 }),
    );
    const darkEmeraldMat = track(
      new THREE.MeshStandardMaterial({ color: '#0a5246', roughness: 0.5, metalness: 0.1 }),
    );
    const bodyMesh = new THREE.Mesh(bodyGeo, emeraldMat);
    bodyGroup.add(bodyMesh);

    // Top antenna + brass cap
    const stemGeo = track(new THREE.CylinderGeometry(0.05, 0.06, 0.36, 12));
    const stem = new THREE.Mesh(stemGeo, darkEmeraldMat);
    stem.position.set(0, 1.32, 0);
    bodyGroup.add(stem);

    const brassMat = track(
      new THREE.MeshStandardMaterial({ color: '#c98a1a', roughness: 0.32, metalness: 0.65 }),
    );
    const capGeo = track(new THREE.SphereGeometry(0.14, 16, 12));
    const cap = new THREE.Mesh(capGeo, brassMat);
    cap.position.set(0, 1.54, 0);
    bodyGroup.add(cap);

    // Side lugs
    const lugGeo = track(new THREE.CapsuleGeometry(0.14, 0.36, 6, 12));
    const leftLug = new THREE.Mesh(lugGeo, darkEmeraldMat);
    leftLug.position.set(-1.26, 0.05, 0);
    const rightLug = leftLug.clone();
    rightLug.position.x = 1.26;
    bodyGroup.add(leftLug, rightLug);

    // Recessed ivory face plate
    const faceShape = new THREE.Shape();
    const fw = 0.78;
    const fh = 0.48;
    const fr = 0.22;
    faceShape.moveTo(-fw + fr, -fh);
    faceShape.lineTo(fw - fr, -fh);
    faceShape.quadraticCurveTo(fw, -fh, fw, -fh + fr);
    faceShape.lineTo(fw, fh - fr);
    faceShape.quadraticCurveTo(fw, fh, fw - fr, fh);
    faceShape.lineTo(-fw + fr, fh);
    faceShape.quadraticCurveTo(-fw, fh, -fw, fh - fr);
    faceShape.lineTo(-fw, -fh + fr);
    faceShape.quadraticCurveTo(-fw, -fh, -fw + fr, -fh);

    const faceGeo = track(
      new THREE.ExtrudeGeometry(faceShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.03,
        bevelThickness: 0.03,
      }),
    );
    faceGeo.center();
    const ivoryMat = track(
      new THREE.MeshStandardMaterial({ color: '#fbf8f2', roughness: 0.68, metalness: 0.02 }),
    );
    const faceMesh = new THREE.Mesh(faceGeo, ivoryMat);
    faceMesh.position.set(0, 0.14, 0.59);
    bodyGroup.add(faceMesh);

    // Eyes group
    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, 0.16, 0.66);
    bodyGroup.add(eyesGroup);

    const eyeGeo = track(new THREE.SphereGeometry(0.135, 16, 14));
    const eyeMat = track(
      new THREE.MeshStandardMaterial({ color: '#171c1a', roughness: 0.2, metalness: 0.1 }),
    );
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.34, 0, 0);
    leftEye.scale.set(0.9, 1.15, 0.65);
    const rightEye = leftEye.clone();
    rightEye.position.x = 0.34;
    eyesGroup.add(leftEye, rightEye);

    // Specular glints
    const glintGeo = track(new THREE.SphereGeometry(0.038, 10, 8));
    const glintMat = track(new THREE.MeshBasicMaterial({ color: '#fbf8f2' }));
    const leftGlint = new THREE.Mesh(glintGeo, glintMat);
    leftGlint.position.set(-0.31, 0.055, 0.085);
    const rightGlint = leftGlint.clone();
    rightGlint.position.x = 0.37;
    eyesGroup.add(leftGlint, rightGlint);

    // Articulated brass glasses group
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.16, 0.8);
    bodyGroup.add(glassesGroup);

    const frameGeo = track(new THREE.TorusGeometry(0.28, 0.048, 12, 28));
    const leftFrame = new THREE.Mesh(frameGeo, brassMat);
    leftFrame.position.set(-0.35, 0, 0);
    const rightFrame = new THREE.Mesh(frameGeo, brassMat);
    rightFrame.position.set(0.35, 0, 0);

    const bridgeGeo = track(new THREE.BoxGeometry(0.16, 0.065, 0.065));
    const darkMetalMat = track(
      new THREE.MeshStandardMaterial({ color: '#1e2422', roughness: 0.45, metalness: 0.4 }),
    );
    const bridge = new THREE.Mesh(bridgeGeo, darkMetalMat);
    bridge.position.set(0, 0.02, 0);

    const lensGeo = track(new THREE.CircleGeometry(0.26, 20));
    const lensMat = track(
      new THREE.MeshBasicMaterial({
        color: '#e8a838',
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
      }),
    );
    const leftLens = new THREE.Mesh(lensGeo, lensMat);
    leftLens.position.set(-0.35, 0, -0.01);
    const rightLens = leftLens.clone();
    rightLens.position.x = 0.35;

    glassesGroup.add(leftFrame, rightFrame, bridge, leftLens, rightLens);

    const renderOnce = () => {
      renderer.render(scene, camera);
    };

    const state = {
      renderer,
      scene,
      camera,
      bodyGroup,
      eyesGroup,
      glassesGroup,
      renderOnce,
      targetRotX: 0.04,
      targetRotY: -0.18,
      curRotX: 0.04,
      curRotY: -0.18,
      rafId: null as number | null,
      lastTick: 0,
      startLoop: () => {},
    };

    const tick = (now: number) => {
      state.rafId = null;
      const p = latestProps.current;

      // Throttle auto-orbit to ~30fps
      if (p.autoOrbit && p.active && now - state.lastTick < 32) {
        state.rafId = requestAnimationFrame(tick);
        return;
      }
      state.lastTick = now;

      let keepGoing = false;
      if (p.autoOrbit && p.active && p.mode === 'hero') {
        state.targetRotY = Math.sin(now * 0.0008) * 0.28 - 0.08;
        state.targetRotX = Math.cos(now * 0.0006) * 0.07;
        keepGoing = true;
      }

      const dx = state.targetRotX - state.curRotX;
      const dy = state.targetRotY - state.curRotY;
      if (Math.abs(dx) > 0.0006 || Math.abs(dy) > 0.0006) {
        state.curRotX += dx * 0.14;
        state.curRotY += dy * 0.14;
        bodyGroup.rotation.x = state.curRotX;
        bodyGroup.rotation.y = state.curRotY;
        if (p.mode === 'hero') {
          eyesGroup.position.x = state.curRotY * 0.36;
          eyesGroup.position.y = 0.16 - state.curRotX * 0.32;
          glassesGroup.position.x = state.curRotY * 0.2;
          glassesGroup.position.y = 0.16 - state.curRotX * 0.18;
        }
        keepGoing = true;
      }

      renderOnce();

      if (keepGoing && p.active) {
        state.rafId = requestAnimationFrame(tick);
      }
    };

    state.startLoop = () => {
      if (state.rafId === null) {
        state.rafId = requestAnimationFrame(tick);
      }
    };

    refs.current = state;
    bodyGroup.rotation.set(state.curRotX, state.curRotY, 0);
    renderOnce();

    // Pointer interaction for Hero on-demand parallax
    const onPointerMove = (e: PointerEvent) => {
      if (latestProps.current.mode !== 'hero') return;
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      state.targetRotY = Math.max(-0.48, Math.min(0.48, nx * 0.42));
      state.targetRotX = Math.max(-0.28, Math.min(0.28, ny * 0.25));
      state.startLoop();
    };

    const onPointerLeave = () => {
      if (latestProps.current.mode !== 'hero') return;
      state.targetRotX = 0.04;
      state.targetRotY = -0.18;
      state.startLoop();
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const ro = new ResizeObserver(() => {
      const wNew = host.clientWidth || 320;
      const hNew = host.clientHeight || 240;
      camera.aspect = wNew / hNew;
      camera.updateProjectionMatrix();
      renderer.setSize(wNew, hNew);
      renderOnce();
    });
    ro.observe(host);

    return () => {
      if (state.rafId !== null) cancelAnimationFrame(state.rafId);
      ro.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      refs.current = null;
    };
  }, []);

  // Sync rig props on-demand (single frame render, zero idle loop)
  useEffect(() => {
    const r = refs.current;
    if (!r) return;
    if (mode === 'rig') {
      r.eyesGroup.position.x = eyeX * 0.032;
      r.eyesGroup.position.y = 0.16 - eyeY * 0.024;
      r.glassesGroup.position.x = glassesX * 0.028;
      r.glassesGroup.position.y = 0.16 - glassesY * 0.022;
      r.bodyGroup.rotation.y = eyeX * 0.042;
      r.bodyGroup.rotation.x = eyeY * 0.026;
      r.renderOnce();
    } else if (active && autoOrbit) {
      r.startLoop();
    } else if (!active && r.rafId !== null) {
      cancelAnimationFrame(r.rafId);
      r.rafId = null;
    }
  }, [mode, active, eyeX, eyeY, glassesX, glassesY, autoOrbit]);

  if (webglFailed) {
    return (
      <div className="three-viewport">
        <div className="three-fallback">
          <KinetSvg
            width={140}
            height={140}
            eyeX={eyeX}
            eyeY={eyeY}
            glassesX={glassesX}
            glassesY={glassesY}
            decorative={false}
            label="Ilustrasi 2D Kinet sebagai pengganti tampilan 3D"
          />
          <span className="plate-badge">Mode tampilan ringan 2D aktif</span>
        </div>
      </div>
    );
  }

  return (
    <div className="three-viewport">
      <div ref={hostRef} className="three-canvas-host" aria-label="Panggung 3D interaktif Kinet" />
      <span className="three-hint">
        {mode === 'hero'
          ? 'Arahkan kursor · diam = 0% beban animasi'
          : 'Kedalaman 3D · diperbarui hanya saat nilai berubah'}
      </span>
    </div>
  );
}
