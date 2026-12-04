/* =========================================================
   background-3d.js — Three.js: objetos flutuantes reativos
   Three.js carregado via CDN (UMD r128 com fallback)
   ========================================================= */
(function () {
  const THREE_CDNS = [
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
    "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"
  ];

  let renderer = null, scene = null, camera = null, raf = null, container = null;
  let objs = [], geos = [];
  let active = false, loadToken = 0;
  const mouse = { x: 0, y: 0 };

  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = res;
      s.onerror = () => { s.remove(); rej(new Error("Failed to load " + src)); };
      document.head.appendChild(s);
    });
  }

  async function ensureThree() {
    if (window.THREE) return window.THREE;
    for (const url of THREE_CDNS) {
      try {
        await loadScript(url);
        if (window.THREE) return window.THREE;
      } catch {}
    }
    throw new Error("Não foi possível carregar Three.js via CDN.");
  }

  async function attach() {
    if (active || document.getElementById("bg-canvas-3d")) return true;
    if (LV.isMobile()) return false;

    const token = ++loadToken;
    active = true;

    try {
      const THREE = await ensureThree();
      // Abortar caso detach() tenha sido chamado durante o download da CDN
      if (!active || token !== loadToken) return false;

      container = document.createElement("div");
      container.id = "bg-canvas-3d";
      document.body.appendChild(container);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 9;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      const colors = [0x54D930, 0x04B2D9, 0x05AFF2, 0xF2A03D, 0xF25430];
      geos = [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.TorusGeometry(0.9, 0.25, 8, 24),
        new THREE.BoxGeometry(1.2, 1.2, 1.2),
        new THREE.ConeGeometry(0.9, 1.6, 5)
      ];
      objs = [];
      for (let i = 0; i < 14; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: colors[i % colors.length],
          wireframe: false,
          transparent: true,
          opacity: 0.8
        });
        const m = new THREE.Mesh(geos[i % geos.length], mat);
        const bx = (Math.random() - 0.5) * 12;
        const by = (Math.random() - 0.5) * 8;
        const bz = (Math.random() - 0.5) * 6;
        m.position.set(bx, by, bz);
        m.userData = {
          basePos: { x: bx, y: by, z: bz },
          parallax: 0.4 + Math.random() * 0.9,
          rs: { x: (Math.random() - 0.5) * 0.01, y: (Math.random() - 0.5) * 0.01 }
        };
        scene.add(m);
        objs.push(m);
      }

      window.addEventListener("resize", onResize);
      window.addEventListener("mousemove", onMouse);
      document.addEventListener("visibilitychange", onVisibilityChange);

      if (LV.prefersReduced()) {
        renderer.render(scene, camera);
      } else {
        animate();
      }
      return true;
    } catch (err) {
      console.warn("[LVBg3D]", err.message || err);
      detach();
      return false;
    }
  }

  function onResize() {
    if (!renderer || !camera) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (LV.prefersReduced() && scene) renderer.render(scene, camera);
  }

  function onMouse(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  function onVisibilityChange() {
    if (!renderer || LV.prefersReduced()) return;
    if (document.hidden) {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    } else if (!raf) {
      animate();
    }
  }

  function animate() {
    if (!renderer || !scene || !camera) return;
    raf = requestAnimationFrame(animate);
    for (const o of objs) {
      const { basePos, parallax, rs } = o.userData;
      o.rotation.x += rs.x;
      o.rotation.y += rs.y;
      const targetX = basePos.x + mouse.x * parallax;
      const targetY = basePos.y + mouse.y * parallax;
      o.position.x += (targetX - o.position.x) * 0.04;
      o.position.y += (targetY - o.position.y) * 0.04;
    }
    camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.06;
    camera.position.y += (mouse.y * 2.0 - camera.position.y) * 0.06;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  function detach() {
    active = false;
    loadToken++;
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMouse);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    objs.forEach(o => { if (o.material) o.material.dispose(); });
    geos.forEach(g => g.dispose());
    if (renderer) renderer.dispose();
    if (container) container.remove();
    renderer = null; scene = null; camera = null; container = null;
    objs = []; geos = [];
  }

  window.LVBg3D = { attach, detach };
})();
