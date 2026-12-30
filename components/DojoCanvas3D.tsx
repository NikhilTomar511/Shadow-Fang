"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function DojoCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070709);
    scene.fog = new THREE.FogExp2(0x070709, 0.025);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 160);
    camera.position.set(0, -1.15, 8.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0x261518, 1.3);
    scene.add(ambient);

    const moonLight = new THREE.DirectionalLight(0xd8c7a8, 1.75);
    moonLight.position.set(9, 18, 12);
    scene.add(moonLight);

    const backRimLight = new THREE.DirectionalLight(0x8f1d14, 1.1);
    backRimLight.position.set(-10, 8, -22);
    scene.add(backRimLight);

    const crimsonPoint = new THREE.PointLight(0xd93829, 4.5, 42);
    crimsonPoint.position.set(0, 3.8, 3.5);
    scene.add(crimsonPoint);

    const waterReflectLight = new THREE.PointLight(0xc99c52, 2.8, 38);
    waterReflectLight.position.set(0, -1.2, -6);
    scene.add(waterReflectLight);

    const createWoodTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#8a1810";
        ctx.fillRect(0, 0, 256, 512);
        for (let i = 0; i < 180; i++) {
          const x = Math.random() * 256;
          const w = Math.random() * 3 + 0.8;
          const dark = Math.random() > 0.5;
          ctx.fillStyle = dark ? "rgba(42, 6, 4, 0.22)" : "rgba(186, 44, 28, 0.14)";
          ctx.fillRect(x, 0, w, 512);
        }
        for (let y = 0; y < 512; y += 8) {
          ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
          ctx.fillRect(0, y, 256, 2);
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    const createStoneTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#222327";
        ctx.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 1600; i++) {
          const x = Math.random() * 256;
          const y = Math.random() * 256;
          const s = Math.random() * 3 + 1;
          const v = Math.floor(24 + Math.random() * 36);
          ctx.fillStyle = `rgb(${v},${v},${v + 3})`;
          ctx.fillRect(x, y, s, s);
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    const createPlaqueTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 384;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#0e0e11";
        ctx.fillRect(0, 0, 256, 384);
        ctx.strokeStyle = "#c9a45c";
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, 228, 356);
        ctx.strokeStyle = "#8f1d14";
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, 204, 332);
        ctx.fillStyle = "#e5c17a";
        ctx.font = "bold 112px serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("影", 128, 134);
        ctx.fillText("牙", 128, 258);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const createWaterBump = () => {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#808080";
        ctx.fillRect(0, 0, size, size);
        for (let y = 0; y < size; y += 2) {
          for (let x = 0; x < size; x += 2) {
            const nx = (x / size) * Math.PI * 2;
            const ny = (y / size) * Math.PI * 2;
            const wave =
              Math.sin(nx * 4 + Math.cos(ny * 3)) * 0.4 +
              Math.cos(ny * 7 + Math.sin(nx * 3)) * 0.35 +
              Math.sin((nx + ny) * 5) * 0.25;
            const val = Math.floor(128 + wave * 54);
            ctx.fillStyle = `rgb(${val},${val},${val})`;
            ctx.fillRect(x, y, 2, 2);
          }
        }
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(14, 26);
      return tex;
    };

    const woodTex = createWoodTexture();
    const stoneTex = createStoneTexture();
    const plaqueTex = createPlaqueTexture();
    const waterBump = createWaterBump();

    const floorGeo = new THREE.PlaneGeometry(110, 190);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x060a10,
      roughness: 0.12,
      metalness: 0.88,
      bumpMap: waterBump,
      bumpScale: 0.22,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -3.2, -45);
    scene.add(floor);

    const vermilionMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      bumpMap: woodTex,
      bumpScale: 0.03,
      roughness: 0.34,
      metalness: 0.18,
    });

    const deepLacquerMat = new THREE.MeshStandardMaterial({
      color: 0x5c0f0a,
      roughness: 0.3,
      metalness: 0.24,
    });

    const obsidianRoofMat = new THREE.MeshStandardMaterial({
      color: 0x111216,
      roughness: 0.32,
      metalness: 0.65,
    });

    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xd4af63,
      roughness: 0.22,
      metalness: 0.9,
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneTex,
      bumpMap: stoneTex,
      bumpScale: 0.08,
      roughness: 0.86,
      metalness: 0.1,
    });

    const plaqueFaceMat = new THREE.MeshStandardMaterial({
      map: plaqueTex,
      roughness: 0.28,
      metalness: 0.45,
    });

    const lanternPaperMat = new THREE.MeshStandardMaterial({
      color: 0xf7dcb0,
      emissive: 0xd4622a,
      emissiveIntensity: 1.65,
      roughness: 0.5,
    });

    const createCurvedBeamGeo = (
      halfSpan: number,
      heightAtCenter: number,
      liftAtTip: number,
      thickness: number,
      depth: number,
      tipFlare: number
    ) => {
      const shape = new THREE.Shape();
      const steps = 24;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 2 - 1;
        const x = t * halfSpan;
        const lift = Math.pow(Math.abs(t), 2.35) * liftAtTip;
        const y = heightAtCenter + lift;
        if (i === 0) shape.moveTo(x - tipFlare, y + thickness);
        else shape.lineTo(x, y + thickness);
      }
      shape.lineTo(halfSpan + tipFlare, heightAtCenter + liftAtTip + thickness);
      for (let i = steps; i >= 0; i--) {
        const t = (i / steps) * 2 - 1;
        const x = t * halfSpan;
        const lift = Math.pow(Math.abs(t), 2.35) * liftAtTip;
        const y = heightAtCenter + lift;
        shape.lineTo(x, y);
      }
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.035,
        bevelSegments: 2,
      });
      geo.translate(0, 0, -depth / 2);
      return geo;
    };

    const shimakiGeo = createCurvedBeamGeo(5.35, 4.12, 0.56, 0.24, 0.58, 0.12);
    const kasagiGeo = createCurvedBeamGeo(5.85, 4.34, 0.78, 0.36, 0.86, 0.24);
    const roofCapGeo = createCurvedBeamGeo(6.05, 4.68, 0.86, 0.18, 1.06, 0.28);
    const ridgeGeo = createCurvedBeamGeo(5.95, 4.86, 0.86, 0.1, 0.32, 0.2);

    const mainPillarGeo = new THREE.CylinderGeometry(0.32, 0.41, 7.65, 28);
    const nemakiSleeveGeo = new THREE.CylinderGeometry(0.44, 0.47, 0.95, 24);
    const nemakiBandGeo = new THREE.TorusGeometry(0.455, 0.032, 8, 24);
    const stoneUpperGeo = new THREE.CylinderGeometry(0.56, 0.68, 0.55, 8);
    const stoneLowerGeo = new THREE.CylinderGeometry(0.76, 0.88, 0.45, 8);

    const daiwaGeo = new THREE.CylinderGeometry(0.43, 0.35, 0.36, 24);
    const daiwaGoldGeo = new THREE.TorusGeometry(0.39, 0.038, 10, 24);

    const nukiGeo = new THREE.BoxGeometry(9.6, 0.4, 0.32);
    const nukiTrimGeo = new THREE.BoxGeometry(0.16, 0.44, 0.38);
    const kusabiGeo = new THREE.BoxGeometry(0.14, 0.68, 0.46);

    const chigoPillarGeo = new THREE.CylinderGeometry(0.17, 0.21, 4.1, 18);
    const chigoBaseGeo = new THREE.CylinderGeometry(0.28, 0.34, 0.55, 8);
    const chigoBraceGeo = new THREE.BoxGeometry(0.2, 0.22, 2.95);
    const chigoRoofGeo = new THREE.ConeGeometry(0.36, 0.28, 4);

    const strutGeo = new THREE.BoxGeometry(0.28, 1.15, 0.24);
    const plaqueBodyGeo = new THREE.BoxGeometry(0.86, 1.34, 0.22);
    const plaqueFaceGeo = new THREE.PlaneGeometry(0.78, 1.24);
    const plaqueCapGeo = new THREE.BoxGeometry(0.98, 0.12, 0.32);

    const lanternCordGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.42, 6);
    const lanternCapGeo = new THREE.ConeGeometry(0.28, 0.16, 4);
    const lanternBodyGeo = new THREE.BoxGeometry(0.26, 0.38, 0.26);
    const lanternBaseGeo = new THREE.BoxGeometry(0.32, 0.08, 0.32);

    const createToriiGate = () => {
      const gate = new THREE.Group();

      [-1, 1].forEach((side) => {
        const pillar = new THREE.Mesh(mainPillarGeo, vermilionMat);
        pillar.position.set(side * 3.45, 0.62, 0);
        pillar.rotation.z = side * 0.032;
        gate.add(pillar);

        const sleeve = new THREE.Mesh(nemakiSleeveGeo, obsidianRoofMat);
        sleeve.position.set(side * 3.55, -2.18, 0);
        gate.add(sleeve);

        const bandTop = new THREE.Mesh(nemakiBandGeo, goldMetalMat);
        bandTop.position.set(side * 3.54, -1.72, 0);
        bandTop.rotation.x = Math.PI / 2;
        gate.add(bandTop);

        const stoneUpper = new THREE.Mesh(stoneUpperGeo, stoneMat);
        stoneUpper.position.set(side * 3.57, -2.72, 0);
        gate.add(stoneUpper);

        const stoneLower = new THREE.Mesh(stoneLowerGeo, stoneMat);
        stoneLower.position.set(side * 3.58, -3.08, 0);
        gate.add(stoneLower);

        const daiwa = new THREE.Mesh(daiwaGeo, obsidianRoofMat);
        daiwa.position.set(side * 3.33, 4.18, 0);
        gate.add(daiwa);

        const daiwaGold = new THREE.Mesh(daiwaGoldGeo, goldMetalMat);
        daiwaGold.position.set(side * 3.33, 4.02, 0);
        daiwaGold.rotation.x = Math.PI / 2;
        gate.add(daiwaGold);

        const kusabiOut = new THREE.Mesh(kusabiGeo, obsidianRoofMat);
        kusabiOut.position.set(side * 3.74, 2.9, 0);
        gate.add(kusabiOut);

        const kusabiIn = new THREE.Mesh(kusabiGeo, obsidianRoofMat);
        kusabiIn.position.set(side * 3.04, 2.9, 0);
        gate.add(kusabiIn);

        const nukiTrim = new THREE.Mesh(nukiTrimGeo, goldMetalMat);
        nukiTrim.position.set(side * 4.82, 2.9, 0);
        gate.add(nukiTrim);

        [-1, 1].forEach((zSide) => {
          const chigo = new THREE.Mesh(chigoPillarGeo, vermilionMat);
          chigo.position.set(side * 3.55, -1.05, zSide * 1.25);
          gate.add(chigo);

          const cBase = new THREE.Mesh(chigoBaseGeo, stoneMat);
          cBase.position.set(side * 3.55, -2.98, zSide * 1.25);
          gate.add(cBase);

          const cRoof = new THREE.Mesh(chigoRoofGeo, obsidianRoofMat);
          cRoof.position.set(side * 3.55, 1.12, zSide * 1.25);
          cRoof.rotation.y = Math.PI / 4;
          gate.add(cRoof);
        });

        const braceTop = new THREE.Mesh(chigoBraceGeo, vermilionMat);
        braceTop.position.set(side * 3.52, 0.55, 0);
        gate.add(braceTop);

        const braceLow = new THREE.Mesh(chigoBraceGeo, deepLacquerMat);
        braceLow.position.set(side * 3.54, -0.95, 0);
        gate.add(braceLow);

        const cord = new THREE.Mesh(lanternCordGeo, obsidianRoofMat);
        cord.position.set(side * 2.15, 2.52, 0);
        gate.add(cord);

        const lCap = new THREE.Mesh(lanternCapGeo, obsidianRoofMat);
        lCap.position.set(side * 2.15, 2.34, 0);
        lCap.rotation.y = Math.PI / 4;
        gate.add(lCap);

        const lBody = new THREE.Mesh(lanternBodyGeo, lanternPaperMat);
        lBody.position.set(side * 2.15, 2.08, 0);
        gate.add(lBody);

        const lBase = new THREE.Mesh(lanternBaseGeo, obsidianRoofMat);
        lBase.position.set(side * 2.15, 1.86, 0);
        gate.add(lBase);
      });

      const nuki = new THREE.Mesh(nukiGeo, vermilionMat);
      nuki.position.set(0, 2.9, 0);
      gate.add(nuki);

      const strut = new THREE.Mesh(strutGeo, deepLacquerMat);
      strut.position.set(0, 3.58, 0);
      gate.add(strut);

      const plaqueBody = new THREE.Mesh(plaqueBodyGeo, obsidianRoofMat);
      plaqueBody.position.set(0, 3.58, 0);
      gate.add(plaqueBody);

      const plaqueFront = new THREE.Mesh(plaqueFaceGeo, plaqueFaceMat);
      plaqueFront.position.set(0, 3.58, 0.115);
      gate.add(plaqueFront);

      const plaqueBack = new THREE.Mesh(plaqueFaceGeo, plaqueFaceMat);
      plaqueBack.position.set(0, 3.58, -0.115);
      plaqueBack.rotation.y = Math.PI;
      gate.add(plaqueBack);

      const plaqueCap = new THREE.Mesh(plaqueCapGeo, goldMetalMat);
      plaqueCap.position.set(0, 4.26, 0);
      gate.add(plaqueCap);

      gate.add(new THREE.Mesh(shimakiGeo, deepLacquerMat));
      gate.add(new THREE.Mesh(kasagiGeo, vermilionMat));
      gate.add(new THREE.Mesh(roofCapGeo, obsidianRoofMat));
      gate.add(new THREE.Mesh(ridgeGeo, goldMetalMat));

      return gate;
    };

    const gateCount = 7;
    const spacing = 13.5;
    const tunnelLength = gateCount * spacing;
    const gates: THREE.Group[] = [];

    for (let i = 0; i < gateCount; i++) {
      const gate = createToriiGate();
      gate.position.z = -i * spacing;
      scene.add(gate);
      gates.push(gate);
    }

    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const goldColor = new THREE.Color(0xe5c17a);
    const crimsonColor = new THREE.Color(0xd93829);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = Math.random() * 12 - 2.7;
      positions[i * 3 + 2] = -Math.random() * tunnelLength + 10;

      const c = i % 3 === 0 ? crimsonColor : goldColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let animId = 0;

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / width - 0.5) * 2;
      mouse.ty = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);

    const animate = () => {
      const currentScroll = window.scrollY;
      const delta = Math.abs(currentScroll - lastScrollY);
      lastScrollY = currentScroll;
      scrollVelocity += (Math.min(delta, 90) - scrollVelocity) * 0.12;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const speed = 0.014 + scrollVelocity * 0.016;

      waterBump.offset.y -= 0.0008 + scrollVelocity * 0.00045;
      waterBump.offset.x += 0.00025;

      for (let i = 0; i < gates.length; i++) {
        gates[i].position.z += speed;
        if (gates[i].position.z > 13) {
          gates[i].position.z -= tunnelLength;
        }
      }

      const posAttr = pGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let z = posAttr.getZ(i) + speed * 1.35;
        if (z > 13) {
          z -= tunnelLength;
        }
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;

      camera.position.x = mouse.x * 0.9;
      camera.position.y = -1.15 - mouse.y * 0.35;
      camera.lookAt(mouse.x * 0.35, 0.75, -20);

      crimsonPoint.position.x = mouse.x * 4;
      crimsonPoint.position.y = 3.5 - mouse.y * 1.4;
      waterReflectLight.position.x = -mouse.x * 3.5;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      woodTex.dispose();
      stoneTex.dispose();
      plaqueTex.dispose();
      waterBump.dispose();
      pGeo.dispose();
      pMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      shimakiGeo.dispose();
      kasagiGeo.dispose();
      roofCapGeo.dispose();
      ridgeGeo.dispose();
      mainPillarGeo.dispose();
      nemakiSleeveGeo.dispose();
      nemakiBandGeo.dispose();
      stoneUpperGeo.dispose();
      stoneLowerGeo.dispose();
      daiwaGeo.dispose();
      daiwaGoldGeo.dispose();
      nukiGeo.dispose();
      nukiTrimGeo.dispose();
      kusabiGeo.dispose();
      chigoPillarGeo.dispose();
      chigoBaseGeo.dispose();
      chigoBraceGeo.dispose();
      chigoRoofGeo.dispose();
      strutGeo.dispose();
      plaqueBodyGeo.dispose();
      plaqueFaceGeo.dispose();
      plaqueCapGeo.dispose();
      lanternCordGeo.dispose();
      lanternCapGeo.dispose();
      lanternBodyGeo.dispose();
      lanternBaseGeo.dispose();
      vermilionMat.dispose();
      deepLacquerMat.dispose();
      obsidianRoofMat.dispose();
      goldMetalMat.dispose();
      stoneMat.dispose();
      plaqueFaceMat.dispose();
      lanternPaperMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}