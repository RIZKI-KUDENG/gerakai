import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreePresenceGlobeProps {
  active: boolean;
}

/**
 * Lightweight low-poly wireframe globe for the "Presence" showcase item.
 * Capped at 30fps, immediately paused when off-screen/hidden/paused,
 * full disposal on unmount, SVG fallback if WebGL is unavailable.
 */
export default function ThreePresenceGlobe({ active }: ThreePresenceGlobeProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const activeRef = useRef(active);
  activeRef.current = active;

  const ctrlRef = useRef<{
    start: () => void;
    stop: () => void;
  } | null>(null);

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
    renderer.setSize(host.clientWidth || 320, host.clientHeight || 220);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      (host.clientWidth || 320) / (host.clientHeight || 220),
      0.1,
      30,
    );
    camera.position.set(0, 0.4, 4.4);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(d: T): T => {
      disposables.push(d);
      return d;
    };

    const globeGroup = new THREE.Group();
    globeGroup.rotation.x = 0.34;
    scene.add(globeGroup);

    const sphereGeo = track(new THREE.IcosahedronGeometry(1.22, 2));
    const wireMat = track(
      new THREE.MeshBasicMaterial({
        color: '#4fb8a4',
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      }),
    );
    const wireSphere = new THREE.Mesh(sphereGeo, wireMat);
    globeGroup.add(wireSphere);

    const coreGeo = track(new THREE.SphereGeometry(1.16, 18, 14));
    const coreMat = track(
      new THREE.MeshBasicMaterial({ color: '#13201c', transparent: true, opacity: 0.85 }),
    );
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const orbitGeo = track(new THREE.TorusGeometry(1.52, 0.015, 8, 56));
    const orbitMat = track(
      new THREE.MeshBasicMaterial({ color: '#e8a838', transparent: true, opacity: 0.55 }),
    );
    const orbit = new THREE.Mesh(orbitGeo, orbitMat);
    orbit.rotation.x = Math.PI / 2.25;
    orbit.rotation.y = 0.32;
    globeGroup.add(orbit);

    // Presence pulse dots placed on globe surface
    const dotGeo = track(new THREE.SphereGeometry(0.068, 10, 8));
    const dotMat = track(new THREE.MeshBasicMaterial({ color: '#e8a838' }));
    const emeraldDotMat = track(new THREE.MeshBasicMaterial({ color: '#7de0cc' }));
    const coords = [
      [0.4, 0.7],
      [1.9, 0.25],
      [3.3, -0.35],
      [4.7, 0.55],
      [5.6, -0.2],
    ];
    coords.forEach(([lon, lat], idx) => {
      const m = new THREE.Mesh(dotGeo, idx % 2 === 0 ? dotMat : emeraldDotMat);
      m.position.set(
        1.24 * Math.cos(lat) * Math.cos(lon),
        1.24 * Math.sin(lat),
        1.24 * Math.cos(lat) * Math.sin(lon),
      );
      globeGroup.add(m);
    });

    let rafId: number | null = null;
    let lastTime = 0;

    const renderFrame = () => renderer.render(scene, camera);
    renderFrame();

    const loop = (now: number) => {
      rafId = null;
      if (!activeRef.current) return;
      if (now - lastTime >= 33) {
        lastTime = now;
        globeGroup.rotation.y += 0.014;
        orbit.rotation.z += 0.008;
        renderFrame();
      }
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (rafId === null && activeRef.current) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    ctrlRef.current = { start, stop };
    if (activeRef.current) start();

    const ro = new ResizeObserver(() => {
      const w = host.clientWidth || 320;
      const h = host.clientHeight || 220;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderFrame();
    });
    ro.observe(host);

    return () => {
      stop();
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      ctrlRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (active) ctrlRef.current?.start();
    else ctrlRef.current?.stop();
  }, [active]);

  if (webglFailed) {
    return (
      <div className="three-viewport three-viewport-dark" style={{ maxWidth: '28rem' }}>
        <div className="three-fallback">
          <svg width="136" height="136" viewBox="0 0 140 140" role="img" aria-label="Bola dunia Presence">
            <circle cx="70" cy="70" r="46" fill="#13201c" stroke="#4fb8a4" strokeWidth="2" />
            <ellipse cx="70" cy="70" rx="22" ry="46" fill="none" stroke="#4fb8a4" strokeWidth="1.3" opacity="0.6" />
            <ellipse cx="70" cy="70" rx="46" ry="18" fill="none" stroke="#4fb8a4" strokeWidth="1.3" opacity="0.6" />
            <circle cx="52" cy="54" r="4" fill="#e8a838" />
            <circle cx="94" cy="78" r="4" fill="#7de0cc" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="three-viewport three-viewport-dark" style={{ maxWidth: '28rem' }}>
      <div ref={hostRef} className="three-canvas-host" aria-label="Bola dunia wireframe Presence" />
      <span className="three-hint three-hint-dark">
        {active ? 'Aktif · hemat daya 30fps' : 'Dijeda otomatis saat tidak aktif'}
      </span>
    </div>
  );
}
