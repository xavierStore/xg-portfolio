"use client";

import { useEffect, useRef, useState } from "react";

export default function ProjectPhone() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [mobileEnabled, setMobileEnabled] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvasHost = canvasRef.current;
    const desktop = window.matchMedia("(min-width: 981px)").matches;
    const canAnimate = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!stage || !canvasHost || !canAnimate || (!desktop && !mobileEnabled)) return;

    let disposed = false;
    let destroy = () => {};
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loadObserver.disconnect();

        void import("three").then((THREE) => {
          if (disposed) return;

          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
          camera.position.set(0, 0.05, 9.3);

          const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = THREE.PCFSoftShadowMap;
          renderer.domElement.setAttribute("aria-hidden", "true");
          canvasHost.appendChild(renderer.domElement);

          const playground = new THREE.Group();
          scene.add(playground);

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

          const phone = new THREE.Group();
          playground.add(phone);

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
          const featurePanel = addPanel(1.16, 0.72, 0, 0.48, 0xe6eeff);
          addPanel(0.72, 0.08, -0.16, 0.68, 0x1743b3, 0.18);
          addPanel(0.92, 0.05, -0.06, 0.49, 0x9db7f5, 0.18);
          const screenCardLeft = addPanel(0.52, 0.74, -0.3, -0.5, 0xffffff);
          const screenCardRight = addPanel(0.52, 0.74, 0.3, -0.5, 0xffffff);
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

          const platform = new THREE.Mesh(
            new THREE.CylinderGeometry(2.2, 2.35, 0.24, 64),
            new THREE.MeshStandardMaterial({ color: 0x275ee7, roughness: 0.48, metalness: 0.04 }),
          );
          platform.position.y = -1.82;
          platform.receiveShadow = true;
          platform.castShadow = true;
          playground.add(platform);

          const makeCard = (color: number, accent: number) => {
            const card = new THREE.Group();
            const cardGeometry = new THREE.ExtrudeGeometry(roundedRectangle(1.08, 0.72, 0.12), {
              depth: 0.07,
              bevelEnabled: true,
              bevelSegments: 3,
              bevelSize: 0.025,
              bevelThickness: 0.02,
            });
            cardGeometry.center();
            const surface = new THREE.Mesh(cardGeometry, new THREE.MeshStandardMaterial({ color, roughness: 0.42 }));
            surface.castShadow = true;
            card.add(surface);
            const bar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.025), new THREE.MeshBasicMaterial({ color: accent }));
            bar.position.set(-0.08, 0.16, 0.075);
            card.add(bar);
            const line = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.045, 0.02), new THREE.MeshBasicMaterial({ color: 0xc4d4f8 }));
            line.position.set(0, -0.11, 0.075);
            card.add(line);
            return card;
          };

          const leftCard = makeCard(0xffffff, 0x275ee7);
          const rightCard = makeCard(0x1743b3, 0xffffff);
          playground.add(leftCard, rightCard);

          const code = new THREE.Group();
          const codeMaterial = new THREE.MeshStandardMaterial({ color: 0x12151b, roughness: 0.4 });
          [-1, 1].forEach((side) => {
            [-1, 1].forEach((turn) => {
              const stroke = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.09), codeMaterial);
              stroke.position.set(side * 0.16, turn * 0.13, 0);
              stroke.rotation.z = side * turn * 0.62;
              code.add(stroke);
            });
          });
          playground.add(code);

          const sparkleShape = new THREE.Shape();
          for (let index = 0; index < 16; index += 1) {
            const angle = (index / 16) * Math.PI * 2;
            const radius = index % 4 === 0 ? 0.42 : index % 2 === 0 ? 0.18 : 0.1;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            if (index === 0) sparkleShape.moveTo(x, y);
            else sparkleShape.lineTo(x, y);
          }
          sparkleShape.closePath();
          const sparkle = new THREE.Mesh(
            new THREE.ExtrudeGeometry(sparkleShape, { depth: 0.08, bevelEnabled: false }),
            new THREE.MeshStandardMaterial({ color: 0x275ee7, roughness: 0.35 }),
          );
          playground.add(sparkle);

          const cursorShape = new THREE.Shape();
          cursorShape.moveTo(-0.28, -0.4);
          cursorShape.lineTo(-0.28, 0.42);
          cursorShape.lineTo(0.32, 0.05);
          cursorShape.lineTo(0.02, -0.02);
          cursorShape.lineTo(0.18, -0.34);
          cursorShape.lineTo(-0.02, -0.42);
          cursorShape.lineTo(-0.16, -0.1);
          cursorShape.closePath();
          const cursor = new THREE.Mesh(
            new THREE.ExtrudeGeometry(cursorShape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }),
            new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }),
          );
          playground.add(cursor);

          const floatingPieces = [
            { object: leftCard, home: [-1.55, 0.76, 0.12], remix: [-1.4, -0.45, 0.4], phase: 0.2 },
            { object: rightCard, home: [1.5, -0.28, -0.02], remix: [1.48, 0.72, -0.06], phase: 1.4 },
            { object: code, home: [-1.45, -0.72, 0.34], remix: [0.95, -0.95, 0.42], phase: 2.4 },
            { object: sparkle, home: [1.42, 1.12, 0.28], remix: [-1.25, 1.2, 0.2], phase: 3.1 },
            { object: cursor, home: [1.55, 0.48, 0.48], remix: [-1.62, 0.22, 0.45], phase: 4.2 },
          ];
          floatingPieces.forEach(({ object, home }) => object.position.set(home[0], home[1], home[2]));

          const floor = new THREE.Mesh(
            new THREE.PlaneGeometry(7, 5),
            new THREE.ShadowMaterial({ color: 0x1743b3, opacity: 0.13 }),
          );
          floor.rotation.x = -Math.PI / 2;
          floor.position.y = -1.96;
          floor.receiveShadow = true;
          scene.add(floor);

          scene.add(new THREE.HemisphereLight(0xffffff, 0xdbe7ff, 2.4));
          const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
          keyLight.position.set(-2.5, 4, 5);
          keyLight.castShadow = true;
          scene.add(keyLight);

          let targetX = 0.04;
          let targetY = -0.12;
          let remixed = false;
          let scrollSettle = 1;
          let frame = 0;
          const targetPosition = new THREE.Vector3();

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

          const updateScrollSettle = () => {
            const rect = stage.getBoundingClientRect();
            scrollSettle = THREE.MathUtils.clamp((window.innerHeight * 0.92 - rect.top) / (window.innerHeight * 0.42), 0, 1);
          };
          updateScrollSettle();
          window.addEventListener("scroll", updateScrollSettle, { passive: true });

          const remixScene = () => {
            remixed = !remixed;
          };
          let dragging = false;
          let distance = 0;
          let lastX = 0;
          let lastY = 0;
          const startDrag = (event: PointerEvent) => {
            dragging = true;
            distance = 0;
            lastX = event.clientX;
            lastY = event.clientY;
            stage.setPointerCapture(event.pointerId);
            stage.classList.add("is-dragging");
          };
          const moveScene = (event: PointerEvent) => {
            if (!dragging) return;
            const deltaX = event.clientX - lastX;
            const deltaY = event.clientY - lastY;
            distance += Math.abs(deltaX) + Math.abs(deltaY);
            targetY += deltaX * 0.012;
            targetX = Math.max(-0.38, Math.min(0.38, targetX + deltaY * 0.006));
            lastX = event.clientX;
            lastY = event.clientY;
          };
          const stopDrag = (event: PointerEvent, remix = true) => {
            if (!dragging) return;
            dragging = false;
            if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
            stage.classList.remove("is-dragging");
            if (remix && distance < 6) remixScene();
          };
          const finishDrag = (event: PointerEvent) => stopDrag(event);
          const cancelDrag = (event: PointerEvent) => stopDrag(event, false);
          const useKeyboard = (event: KeyboardEvent) => {
            if (["Enter", " "].includes(event.key)) {
              event.preventDefault();
              remixScene();
              return;
            }
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
            event.preventDefault();
            if (event.key === "ArrowLeft") targetY -= 0.3;
            if (event.key === "ArrowRight") targetY += 0.3;
            if (event.key === "ArrowUp") targetX = Math.max(-0.38, targetX - 0.12);
            if (event.key === "ArrowDown") targetX = Math.min(0.38, targetX + 0.12);
          };
          stage.addEventListener("pointerdown", startDrag);
          stage.addEventListener("pointermove", moveScene);
          stage.addEventListener("pointerup", finishDrag);
          stage.addEventListener("pointercancel", cancelDrag);
          stage.addEventListener("keydown", useKeyboard);

          const animate = (time: number) => {
            playground.rotation.x += (targetX - playground.rotation.x) * 0.06;
            playground.rotation.y += (targetY - playground.rotation.y) * 0.06;
            phone.position.y = Math.sin(time * 0.0011) * 0.04;
            featurePanel.position.y = 0.48 + Math.sin(time * 0.0014) * 0.025;
            screenCardLeft.rotation.z = Math.sin(time * 0.001) * 0.015;
            screenCardRight.rotation.z = -screenCardLeft.rotation.z;
            floatingPieces.forEach(({ object, home, remix, phase }) => {
              const destination = remixed ? remix : home;
              const spread = 1 + (1 - scrollSettle) * 0.24;
              targetPosition.set(
                destination[0] * spread,
                destination[1] + Math.sin(time * 0.0012 + phase) * 0.045,
                destination[2],
              );
              object.position.lerp(targetPosition, 0.07);
              object.rotation.z = Math.sin(time * 0.0008 + phase) * 0.055;
            });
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
          playground.rotation.set(targetX, targetY, 0);
          renderer.render(scene, camera);
          visibilityObserver.observe(stage);
          setIsReady(true);

          destroy = () => {
            if (frame) window.cancelAnimationFrame(frame);
            visibilityObserver.disconnect();
            resizeObserver.disconnect();
            window.removeEventListener("scroll", updateScrollSettle);
            stage.removeEventListener("pointerdown", startDrag);
            stage.removeEventListener("pointermove", moveScene);
            stage.removeEventListener("pointerup", finishDrag);
            stage.removeEventListener("pointercancel", cancelDrag);
            stage.removeEventListener("keydown", useKeyboard);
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
  }, [mobileEnabled]);

  return (
    <figure
      className={`project-phone-stage${isReady ? " is-ready" : ""}`}
      ref={stageRef}
      tabIndex={isReady ? 0 : -1}
      aria-label={isReady ? "Interactive 3D product playground. Drag to rotate, tap to remix, or use the arrow keys." : "Product playground preview"}
    >
      <div className="project-phone-canvas" ref={canvasRef} />
      <div className="project-phone-fallback" aria-hidden="true">
        <span className="fallback-platform" />
        <span className="fallback-float fallback-float-left"><i /><i /></span>
        <span className="fallback-float fallback-float-right"><i /><i /></span>
        <span className="fallback-code">&lt;/&gt;</span>
        <span className="fallback-sparkle">✦</span>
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
      {!isReady && (
        <button className="project-phone-load" type="button" onClick={() => setMobileEnabled(true)}>
          Play with it <span aria-hidden="true">↗</span>
        </button>
      )}
      <span className="project-phone-hint" aria-hidden="true">Drag to rotate · Tap to remix</span>
      <figcaption className="sr-only">Interactive 3D product playground with a phone and floating interface pieces</figcaption>
    </figure>
  );
}
