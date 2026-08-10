"use client";

import { useEffect, useRef, useState } from "react";

export default function ProjectPhone() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvasHost = canvasRef.current;
    const canAnimate = window.matchMedia("(min-width: 981px) and (prefers-reduced-motion: no-preference)");
    if (!stage || !canvasHost || !canAnimate.matches) return;

    let disposed = false;
    let destroy = () => {};
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loadObserver.disconnect();

        void import("three").then((THREE) => {
          if (disposed) return;

          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
          camera.position.set(0, 0.1, 7.8);

          const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          renderer.domElement.setAttribute("aria-hidden", "true");
          canvasHost.appendChild(renderer.domElement);

          const phone = new THREE.Group();
          scene.add(phone);

          const roundedRectangle = (width: number, height: number, radius: number) => {
            const shape = new THREE.Shape();
            const left = -width / 2;
            const bottom = -height / 2;
            shape.moveTo(left + radius, bottom);
            shape.lineTo(left + width - radius, bottom);
            shape.quadraticCurveTo(left + width, bottom, left + width, bottom + radius);
            shape.lineTo(left + width, bottom + height - radius);
            shape.quadraticCurveTo(left + width, bottom + height, left + width - radius, bottom + height);
            shape.lineTo(left + radius, bottom + height);
            shape.quadraticCurveTo(left, bottom + height, left, bottom + height - radius);
            shape.lineTo(left, bottom + radius);
            shape.quadraticCurveTo(left, bottom, left + radius, bottom);
            return shape;
          };

          const bodyGeometry = new THREE.ExtrudeGeometry(roundedRectangle(1.72, 3.42, 0.25), {
            depth: 0.2,
            bevelEnabled: true,
            bevelSegments: 5,
            bevelSize: 0.06,
            bevelThickness: 0.045,
            curveSegments: 14,
          });
          bodyGeometry.center();
          const body = new THREE.Mesh(
            bodyGeometry,
            new THREE.MeshStandardMaterial({ color: 0x12151b, metalness: 0.16, roughness: 0.28 }),
          );
          body.castShadow = true;
          phone.add(body);

          const addPanel = (width: number, height: number, x: number, y: number, color: number, z = 0.17) => {
            const panel = new THREE.Mesh(
              new THREE.PlaneGeometry(width, height),
              new THREE.MeshBasicMaterial({ color }),
            );
            panel.position.set(x, y, z);
            phone.add(panel);
            return panel;
          };

          addPanel(1.48, 3.08, 0, 0, 0xf8faff, 0.16);
          addPanel(1.48, 0.54, 0, 1.27, 0x275ee7);
          addPanel(0.58, 0.07, -0.2, 1.28, 0xffffff, 0.18);
          addPanel(1.16, 0.72, 0, 0.48, 0xe6eeff);
          addPanel(0.72, 0.08, -0.16, 0.68, 0x1743b3, 0.18);
          addPanel(0.92, 0.05, -0.06, 0.49, 0x9db7f5, 0.18);
          addPanel(0.52, 0.74, -0.3, -0.5, 0xffffff);
          addPanel(0.52, 0.74, 0.3, -0.5, 0xffffff);
          addPanel(0.3, 0.07, -0.3, -0.27, 0x275ee7, 0.18);
          addPanel(0.3, 0.07, 0.3, -0.27, 0x1743b3, 0.18);
          addPanel(0.36, 0.04, -0.3, -0.47, 0xc4d4f8, 0.18);
          addPanel(0.36, 0.04, 0.3, -0.47, 0xc4d4f8, 0.18);
          addPanel(1.04, 0.08, 0, -1.18, 0xd9e4fb);
          addPanel(0.42, 0.045, 0, -1.44, 0x12151b, 0.18);

          const speaker = new THREE.Mesh(
            new THREE.BoxGeometry(0.28, 0.025, 0.02),
            new THREE.MeshBasicMaterial({ color: 0x303641 }),
          );
          speaker.position.set(0, 1.48, 0.18);
          phone.add(speaker);

          const sideButton = new THREE.Mesh(
            new THREE.BoxGeometry(0.04, 0.45, 0.08),
            new THREE.MeshStandardMaterial({ color: 0x275ee7, metalness: 0.15, roughness: 0.35 }),
          );
          sideButton.position.set(0.91, 0.45, 0);
          phone.add(sideButton);

          const floor = new THREE.Mesh(
            new THREE.PlaneGeometry(5, 4),
            new THREE.ShadowMaterial({ color: 0x1743b3, opacity: 0.13 }),
          );
          floor.rotation.x = -Math.PI / 2;
          floor.position.y = -1.9;
          floor.receiveShadow = true;
          scene.add(floor);

          scene.add(new THREE.HemisphereLight(0xffffff, 0xdbe7ff, 2.4));
          const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
          keyLight.position.set(-2.5, 4, 5);
          keyLight.castShadow = true;
          scene.add(keyLight);

          let targetX = 0.04;
          let targetY = -0.16;
          let frame = 0;

          const resize = () => {
            const { width, height } = canvasHost.getBoundingClientRect();
            if (!width || !height) return;
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
          };
          const resizeObserver = new ResizeObserver(resize);
          resizeObserver.observe(canvasHost);
          resize();

          let dragging = false;
          let lastX = 0;
          let lastY = 0;
          const startDrag = (event: PointerEvent) => {
            dragging = true;
            lastX = event.clientX;
            lastY = event.clientY;
            stage.setPointerCapture(event.pointerId);
            stage.classList.add("is-dragging");
          };
          const movePhone = (event: PointerEvent) => {
            if (!dragging) return;
            targetY += (event.clientX - lastX) * 0.012;
            targetX = Math.max(-0.38, Math.min(0.38, targetX + (event.clientY - lastY) * 0.006));
            lastX = event.clientX;
            lastY = event.clientY;
          };
          const stopDrag = (event: PointerEvent) => {
            dragging = false;
            if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
            stage.classList.remove("is-dragging");
          };
          const rotateWithKeys = (event: KeyboardEvent) => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
            event.preventDefault();
            if (event.key === "ArrowLeft") targetY -= 0.3;
            if (event.key === "ArrowRight") targetY += 0.3;
            if (event.key === "ArrowUp") targetX = Math.max(-0.38, targetX - 0.12);
            if (event.key === "ArrowDown") targetX = Math.min(0.38, targetX + 0.12);
          };
          stage.addEventListener("pointerdown", startDrag);
          stage.addEventListener("pointermove", movePhone);
          stage.addEventListener("pointerup", stopDrag);
          stage.addEventListener("pointercancel", stopDrag);
          stage.addEventListener("keydown", rotateWithKeys);

          const animate = (time: number) => {
            phone.rotation.x += (targetX - phone.rotation.x) * 0.06;
            phone.rotation.y += (targetY - phone.rotation.y) * 0.06;
            phone.position.y = Math.sin(time * 0.0011) * 0.045;
            renderer.render(scene, camera);
            frame = window.requestAnimationFrame(animate);
          };
          const visibilityObserver = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting && !frame) frame = window.requestAnimationFrame(animate);
              if (!entry.isIntersecting && frame) {
                window.cancelAnimationFrame(frame);
                frame = 0;
              }
            },
            { rootMargin: "180px" },
          );
          phone.rotation.set(targetX, targetY, 0);
          renderer.render(scene, camera);
          visibilityObserver.observe(stage);
          setIsReady(true);

          destroy = () => {
            if (frame) window.cancelAnimationFrame(frame);
            visibilityObserver.disconnect();
            resizeObserver.disconnect();
            stage.removeEventListener("pointerdown", startDrag);
            stage.removeEventListener("pointermove", movePhone);
            stage.removeEventListener("pointerup", stopDrag);
            stage.removeEventListener("pointercancel", stopDrag);
            stage.removeEventListener("keydown", rotateWithKeys);
            scene.traverse((object) => {
              if (!(object instanceof THREE.Mesh)) return;
              object.geometry.dispose();
              const materials = Array.isArray(object.material) ? object.material : [object.material];
              materials.forEach((material) => material.dispose());
            });
            renderer.dispose();
            renderer.domElement.remove();
          };
        }).catch(() => {});
      },
      { rootMargin: "240px" },
    );
    loadObserver.observe(stage);

    return () => {
      disposed = true;
      loadObserver.disconnect();
      destroy();
    };
  }, []);

  return (
    <figure
      className={`project-phone-stage${isReady ? " is-ready" : ""}`}
      ref={stageRef}
      tabIndex={0}
      aria-label="Interactive 3D phone. Drag it or use the arrow keys to rotate it."
    >
      <div className="project-phone-canvas" ref={canvasRef} />
      <div className="project-phone-fallback" aria-hidden="true">
        <div className="project-phone-fallback-device">
          <div className="project-phone-fallback-screen">
            <span className="fallback-header" />
            <span className="fallback-feature" />
            <span className="fallback-card fallback-card-left" />
            <span className="fallback-card fallback-card-right" />
            <span className="fallback-home" />
          </div>
        </div>
      </div>
      <span className="project-phone-hint" aria-hidden="true">Drag to rotate</span>
      <figcaption className="sr-only">Interactive 3D mobile phone model</figcaption>
    </figure>
  );
}
