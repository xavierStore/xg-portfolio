"use client";

import { useEffect, useRef, useState } from "react";

export type ProjectPhoneScreen = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
};

export default function ProjectPhone({ screens }: { screens: ProjectPhoneScreen[] }) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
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
          camera.position.set(0, 0.1, 5.5);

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

          const loader = new THREE.TextureLoader();
          const textures = screens.map((screen) => {
            const texture = loader.load(screen.image);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.repeat.set(0.48, 1);
            texture.offset.set(0.26, 0);
            return texture;
          });
          const screenMaterial = new THREE.MeshBasicMaterial({ map: textures[0] });
          const display = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 3.08), screenMaterial);
          display.position.z = 0.16;
          phone.add(display);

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

          let targetX = 0.06;
          let targetY = -0.2;
          let transitionTilt = 0;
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

          const movePhone = (event: PointerEvent) => {
            const bounds = stage.getBoundingClientRect();
            targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.42;
            targetX = -((event.clientY - bounds.top) / bounds.height - 0.5) * 0.2;
          };
          const resetPhone = () => {
            targetX = 0.06;
            targetY = -0.2;
          };
          stage.addEventListener("pointermove", movePhone);
          stage.addEventListener("pointerleave", resetPhone);

          let currentScreen = 0;
          const showScreen = (index: number) => {
            if (index === currentScreen || !textures[index]) return;
            currentScreen = index;
            screenMaterial.map = textures[index];
            screenMaterial.needsUpdate = true;
            transitionTilt = index % 2 === 0 ? -0.08 : 0.08;
            setActiveIndex(index);
          };
          const projectObserver = new IntersectionObserver(
            (entries) => {
              const visible = entries.find((entry) => entry.isIntersecting);
              if (!visible) return;
              const id = visible.target.getAttribute("data-project-id");
              const index = screens.findIndex((screen) => screen.id === id);
              if (index >= 0) showScreen(index);
            },
            { rootMargin: "-18% 0px -55%", threshold: [0.05, 0.3] },
          );
          document.querySelectorAll<HTMLElement>("[data-project-id]").forEach((card) => projectObserver.observe(card));

          const animate = (time: number) => {
            phone.rotation.x += (targetX - phone.rotation.x) * 0.06;
            phone.rotation.y += (targetY - phone.rotation.y) * 0.06;
            phone.rotation.z += (transitionTilt - phone.rotation.z) * 0.08;
            phone.position.y = Math.sin(time * 0.0011) * 0.045;
            transitionTilt *= 0.92;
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
          visibilityObserver.observe(stage);
          setIsReady(true);

          destroy = () => {
            if (frame) window.cancelAnimationFrame(frame);
            visibilityObserver.disconnect();
            projectObserver.disconnect();
            resizeObserver.disconnect();
            stage.removeEventListener("pointermove", movePhone);
            stage.removeEventListener("pointerleave", resetPhone);
            textures.forEach((texture) => texture.dispose());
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
  }, [screens]);

  const activeScreen = screens[activeIndex] ?? screens[0];

  return (
    <figure className={`project-phone-stage${isReady ? " is-ready" : ""}`} ref={stageRef} data-reveal="phone">
      <div className="project-phone-canvas" ref={canvasRef} />
      <div className="project-phone-fallback" aria-hidden="true">
        <img src={activeScreen.image} alt="" width="1400" height="1400" />
      </div>
      <figcaption aria-live="polite">On screen: {activeScreen.title}</figcaption>
    </figure>
  );
}
