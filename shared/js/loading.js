/* =========================================================
   loading.js — tela de loading 2s com ASCII, barra e som
   ========================================================= */
(function () {
  const scriptSrc = document.currentScript ? document.currentScript.src : "";
  const DISKETTE_URL = scriptSrc
    ? new URL("../assets/diskette.mp3", scriptSrc).href
    : "shared/assets/diskette.mp3";

  const SCREEN_HTML = `
    <div class="loading-screen" id="loading-screen" role="status" aria-live="polite">
      <button class="loading-mute" id="loading-mute" type="button" aria-label="Mute/unmute">[ MUTE ]</button>
      <pre class="loading-ascii" aria-hidden="true">
                                                               
                                                             
                                                             
                                    @@                       
     @@@   @@@ @@@ @@@@@@@     @@@@@@@           @@@@        
     @@@   @@@ @@@ @@@@@@@@ @@@@@@@@@@        @@@@@@@@@@     
     @@@   @@@     @@@   @@@@@@    @@@@       @@@    @@@@    
     @@@@@@@@@ @@@ @@@@@@@@ @@@    @@@@       @@@    @@@@    
     @@@@@@@@@ @@@ @@@@@@@  @@@@@@@@@@   @@@  @@@@@@@@@@     
     @@@   @@@ @@@ @@@ @@@@   @@@@@@    @@@@@   @@@@@@       
           @@@     @@@  @@@@                                 
        @@@@@@           @@@                                 
                                                             
                                                             


  &gt;&gt;&gt; ヒロ // HIRO &middot; ATELIÊ DIGITAL // PORTFOLIO &lt;&lt;&lt;
      </pre>
      <div class="loading-text"><span id="loading-label">${window.LVi18n ? LVi18n.t("loading.text") : "CARREGANDO"}</span><span class="loading-cursor"></span></div>
      <div class="loading-bar" id="loading-bar"></div>
      <div class="loading-meta">
        <span>v.0.2.0</span>
        <span id="loading-pct">0%</span>
        <span>boot_seq</span>
      </div>
    </div>`;

  function mount() {
    if (document.getElementById("loading-screen")) return;
    document.body.insertAdjacentHTML("afterbegin", SCREEN_HTML);

    const DURATION = 2000;
    const CHUNKS = 24;
    const bar = document.getElementById("loading-bar");
    const pct = document.getElementById("loading-pct");
    const screen = document.getElementById("loading-screen");
    const muteBtn = document.getElementById("loading-mute");

    // Cria chunks
    const chunks = [];
    for (let i = 0; i < CHUNKS; i++) {
      const el = document.createElement("div");
      el.className = "loading-bar__chunk";
      bar.appendChild(el);
      chunks.push(el);
    }

    // Som de disquete (MP3 real + fallback via sintetizador WebAudio)
    let muted = LV.storage.get("lv-mute", "0") === "1";
    muteBtn.textContent = muted ? "[ UNMUTE ]" : "[ MUTE ]";

    let audio = null;
    let ctxAudio = null;
    let synthInt = null;
    let finished = false;

    function synthDiskette() {
      if (muted || finished) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        ctxAudio = new AudioCtx();
        const startTicks = () => {
          if (muted || finished || !ctxAudio || ctxAudio.state !== "running") return;
          if (synthInt) return;
          const tick = () => {
            if (!ctxAudio || ctxAudio.state !== "running") return;
            const o = ctxAudio.createOscillator();
            const g = ctxAudio.createGain();
            o.type = "square";
            o.frequency.value = 80 + Math.random() * 60;
            g.gain.value = 0.02;
            o.connect(g).connect(ctxAudio.destination);
            o.start();
            o.stop(ctxAudio.currentTime + 0.04);
          };
          tick();
          synthInt = setInterval(tick, 90);
        };
        if (ctxAudio.state === "running") {
          startTicks();
        } else {
          ctxAudio.resume().then(startTicks).catch(() => {});
        }
      } catch {}
    }

    function startSound() {
      if (muted || finished) return;
      stopSound();
      try {
        audio = new Audio(DISKETTE_URL);
        audio.volume = 0.22;
        audio.loop = true;
        audio.addEventListener("error", () => {
          if (audio) { audio = null; }
          synthDiskette();
        }, { once: true });
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            audio = null;
            synthDiskette();
          });
        }
      } catch {
        synthDiskette();
      }
    }

    function stopSound() {
      if (audio) {
        try { audio.pause(); audio.src = ""; } catch {}
        audio = null;
      }
      if (synthInt) { clearInterval(synthInt); synthInt = null; }
      if (ctxAudio) { try { ctxAudio.close(); } catch {} ctxAudio = null; }
    }

    muteBtn.addEventListener("click", () => {
      muted = !muted;
      LV.storage.set("lv-mute", muted ? "1" : "0");
      muteBtn.textContent = muted ? "[ UNMUTE ]" : "[ MUTE ]";
      if (muted) stopSound(); else startSound();
    });

    startSound();

    // Progresso
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / DURATION);
      const filled = Math.floor(p * CHUNKS);
      chunks.forEach((c, i) => c.classList.toggle("is-on", i < filled));
      pct.textContent = Math.floor(p * 100) + "%";
      if (p < 1) requestAnimationFrame(tick);
      else end();
    }
    function end() {
      finished = true;
      stopSound();
      screen.classList.add("is-hidden");
      setTimeout(() => screen.remove(), 700);
      document.dispatchEvent(new CustomEvent("lv:loaded"));
    }
    requestAnimationFrame(tick);
  }

  // Monta assim que <body> existir no DOM (mantém HTML válido sem inserir div antes do <head>)
  if (document.body) {
    mount();
  } else {
    const obs = new MutationObserver(() => {
      if (document.body) {
        obs.disconnect();
        mount();
      }
    });
    obs.observe(document.documentElement, { childList: true });
    document.addEventListener("DOMContentLoaded", () => {
      obs.disconnect();
      mount();
    }, { once: true });
  }
})();
