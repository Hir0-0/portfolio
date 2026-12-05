/* =========================================================
   beats.js — Toca-discos virtual com capa, seek, volume,
   prev/next, auto-advance e link externo (SoundCloud + YT)
   ========================================================= */
(function () {
  const VOL_KEY = "lv-beats-vol";

  const TRACKS = {
    autorais: [
      { id:"a1",  type:"sc", title:"Check Your R34L1TY",                artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/890760337" },
      { id:"a2",  type:"sc", title:"A A A A Tari Tari",                 artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/889398301" },
      { id:"a3",  type:"sc", title:"Não faço ideia do que to fazendo",  artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/764409193" },
      { id:"a4",  type:"sc", title:"Space Thunderstorm",                artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/743655190" },
      { id:"a5",  type:"sc", title:"Campo Aberto",                      artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/680418941" },
      { id:"a6",  type:"sc", title:"Glitch",                            artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/678158142" },
      { id:"a7",  type:"sc", title:"Tsuki",                             artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/665037935" },
      { id:"a8",  type:"sc", title:"Escreveu Não Leu O Pau Comeu",      artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/655963163" },
      { id:"a9",  type:"sc", title:"Joji - Attention (Hiro Flip)",      artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/606926862" },
      { id:"a10", type:"sc", title:"breathe in, Chillout",              artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/532064787" },
      { id:"a11", type:"sc", title:"Happy Dot",                         artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/529829370" },
      { id:"a12", type:"sc", title:"Ghost Boss Fight",                  artist:"ヒロ - Hiro", scUrl:"https://api.soundcloud.com/tracks/524902401" }
    ],
    radinho: [
      { id:"r1",  type:"yt", title:"BRVXO - CORAL CRIAS & GHOSTLY GROOVES (FT. DJ SHADOW NEGÃO)", artist:"BRVXO e DJ SHADOW NEG4O",         ytId:"5Ujvz32vZ4U" },
      { id:"r2",  type:"yt", title:"I Didn't Come Here for Art",        artist:"Lynks",                           ytId:"o45cxJBn5aI" },
      { id:"r3",  type:"yt", title:"Mr. Producer (feat. BC Kingdom)",   artist:"Kim Petras",                      ytId:"ukNXJLYk9yQ" },
      { id:"r4",  type:"yt", title:"Femme Hysteria",                    artist:"Haute & Freddy",                  ytId:"ZA9FdL5PP-k" },
      { id:"r5",  type:"yt", title:"EVERYTHING I'VE EVER WANTED",       artist:"Tiffany Day",                     ytId:"eaYz6MbOPjA" },
      { id:"r6",  type:"yt", title:"Feel Good Inc.",                    artist:"Dorian Electra",                  ytId:"WtYGHlZGRAI" },
      { id:"r7",  type:"yt", title:"MOBILE",                            artist:"DJ ARANA",                        ytId:"-qQ2OQk9to4" },
      { id:"r8",  type:"yt", title:"Bolhas de Samael",                  artist:"DJ ARANA Feat. MC NITO",          ytId:"T8NnVX9qGNs" },
      { id:"r9",  type:"yt", title:"FRLET3 (DJ DENGUE REMIX)",          artist:"DJ DENGUE, MARIASSS",             ytId:"I8wTB7R1PyY" },
      { id:"r10", type:"yt", title:"9090 Te Ligam",                     artist:"ogoin, Linguini e Mylena Drague", ytId:"Uq53NwBPaRs" }
    ]
  };

  function t(key, fallback) {
    return window.LVi18n ? LVi18n.t(key, fallback) : fallback;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function defaultCover(track) {
    if (track.cover) return track.cover;
    if (track.type === "yt" && track.ytId) return `https://i.ytimg.com/vi/${track.ytId}/hqdefault.jpg`;
    return "";
  }

  function defaultExternalUrl(track) {
    if (track.externalUrl) return track.externalUrl;
    if (track.type === "yt" && track.ytId) return `https://www.youtube.com/watch?v=${track.ytId}`;
    return `https://soundcloud.com/search?q=${encodeURIComponent(track.title + " " + track.artist)}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("grid");
    const canvas = document.getElementById("viz");
    const deck = document.getElementById("beats-deck");
    const deckArt = document.getElementById("deck-art");
    const deckTitle = document.getElementById("deck-title");
    const deckArtist = document.getElementById("deck-artist");
    const deckExt = document.getElementById("deck-ext");
    const btnPrev = document.getElementById("deck-prev");
    const btnPlayPause = document.getElementById("deck-playpause");
    const btnStop = document.getElementById("deck-stop");
    const btnNext = document.getElementById("deck-next");
    const seekSlider = document.getElementById("deck-seek");
    const timeCur = document.getElementById("deck-cur");
    const timeDur = document.getElementById("deck-dur");
    const volSlider = document.getElementById("deck-vol");
    const volMuteBtn = document.getElementById("deck-mute");
    if (!grid || !canvas) return;

    const ctx = canvas.getContext("2d");
    let curTab = "autorais";
    let activeListKey = "autorais";
    let current = null;
    let isPlaying = false;
    let ytReady = false;
    let pendingYtId = null;
    let ytPlayer = null;
    let scWidget = null;
    let progress = 0;
    let curSec = 0;
    let durSec = 0;
    let seeking = false;

    let volume = Number(window.LV ? LV.storage.get(VOL_KEY, "80") : "80");
    if (Number.isNaN(volume) || volume < 0 || volume > 100) volume = 80;
    let prevVolume = volume || 80;
    if (volSlider) volSlider.value = String(volume);

    function applyVolume() {
      if (volSlider) volSlider.value = String(volume);
      if (volMuteBtn) volMuteBtn.textContent = volume === 0 ? "✕" : (volume < 45 ? "🔈" : "🔊");
      if (window.LV) LV.storage.set(VOL_KEY, String(volume));
      if (scWidget) {
        try { scWidget.setVolume(volume); } catch {}
      }
      if (ytReady && ytPlayer && typeof ytPlayer.setVolume === "function") {
        try { ytPlayer.setVolume(volume); } catch {}
      }
    }

    // SoundCloud Widget
    if (window.SC && typeof window.SC.Widget === "function") {
      try {
        scWidget = SC.Widget(document.getElementById("sc-player"));
        scWidget.bind(SC.Widget.Events.READY, () => {
          applyVolume();
        });
        scWidget.bind(SC.Widget.Events.FINISH, () => {
          if (current && current.type === "sc") stepTrack(1);
        });
        scWidget.bind(SC.Widget.Events.PLAY, () => {
          scWidget.getCurrentSound((sound) => {
            if (!sound || !current || current.type !== "sc") return;
            if (sound.artwork_url) {
              current.cover = sound.artwork_url.replace("-large", "-t300x300");
              updateDeckUI();
              const cardVinyl = grid.querySelector(`.beat-card[data-id="${current.id}"] .vinyl`);
              if (cardVinyl && !cardVinyl.querySelector("img")) {
                cardVinyl.innerHTML = `<img src="${escapeHtml(current.cover)}" alt="" loading="lazy" />`;
              }
            }
            if (sound.permalink_url) {
              current.externalUrl = sound.permalink_url;
              updateDeckUI();
            }
          });
        });
      } catch {}
    }

    // YouTube IFrame API
    function initYouTubePlayer() {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new YT.Player("yt-player", {
        videoId: TRACKS.radinho[0].ytId,
        events: {
          onReady: () => {
            ytReady = true;
            applyVolume();
            if (pendingYtId) {
              const id = pendingYtId;
              pendingYtId = null;
              ytPlayer.loadVideoById(id);
              ytPlayer.playVideo();
            }
          },
          onStateChange: (ev) => {
            if (window.YT && ev.data === YT.PlayerState.ENDED && current && current.type === "yt") {
              stepTrack(1);
            }
          }
        }
      });
    }

    window.onYouTubeIframeAPIReady = initYouTubePlayer;
    if (window.YT && window.YT.Player) {
      initYouTubePlayer();
    } else {
      const ytScript = document.createElement("script");
      ytScript.src = "https://www.youtube.com/iframe_api";
      ytScript.async = true;
      document.head.appendChild(ytScript);
    }

    function stopOtherPlayers(exceptType) {
      if (exceptType !== "sc" && scWidget) {
        try { scWidget.pause(); } catch {}
      }
      if (exceptType !== "yt" && ytReady && ytPlayer) {
        try { ytPlayer.pauseVideo(); } catch {}
      }
    }

    function updateDeckUI() {
      if (deck) deck.classList.toggle("is-playing", Boolean(isPlaying && current));
      if (btnPlayPause) btnPlayPause.textContent = isPlaying ? "‖" : "▶";

      if (!current) {
        if (deckTitle) deckTitle.textContent = t("beats.nothingPlaying", "Selecione uma faixa abaixo para tocar");
        if (deckArtist) deckArtist.textContent = "—";
        if (deckArt) deckArt.innerHTML = "";
        if (deckExt) deckExt.hidden = true;
        if (timeCur) timeCur.textContent = "0:00";
        if (timeDur) timeDur.textContent = "0:00";
        if (seekSlider && !seeking) seekSlider.value = "0";
        return;
      }

      const cover = defaultCover(current);
      if (deckArt) {
        deckArt.innerHTML = cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(current.title)}" />` : "";
      }
      if (deckTitle) deckTitle.textContent = current.title;
      if (deckArtist) deckArtist.textContent = `${current.artist} · ${current.type.toUpperCase()}`;
      if (deckExt) {
        deckExt.hidden = false;
        deckExt.href = defaultExternalUrl(current);
        deckExt.textContent = t("beats.openExternal", "Abrir fonte ↗");
      }
    }

    function syncPlayingUI() {
      document.querySelectorAll(".beat-card").forEach(c => {
        const active = isPlaying && current && c.dataset.id === current.id;
        c.classList.toggle("is-playing", Boolean(active));
      });
      updateDeckUI();
    }

    function playTrack(track, listKey) {
      if (!track) return;
      const isSameTrack = current && current.id === track.id;
      activeListKey = listKey || activeListKey;
      stopOtherPlayers(track.type);
      current = track;
      isPlaying = true;

      if (track.type === "sc" && scWidget) {
        if (isSameTrack) {
          scWidget.play();
        } else {
          progress = 0; curSec = 0; durSec = 0;
          scWidget.load(track.scUrl, {
            auto_play: true,
            callback: () => applyVolume()
          });
        }
      } else if (track.type === "yt") {
        if (ytReady && ytPlayer) {
          if (isSameTrack) {
            ytPlayer.playVideo();
          } else {
            progress = 0; curSec = 0; durSec = 0;
            ytPlayer.loadVideoById(track.ytId);
            ytPlayer.setVolume(volume);
            ytPlayer.playVideo();
          }
        } else {
          pendingYtId = track.ytId;
        }
      }
      syncPlayingUI();
    }

    function pauseTrack() {
      if (!current) return;
      isPlaying = false;
      if (current.type === "sc" && scWidget) scWidget.pause();
      else if (current.type === "yt" && ytReady && ytPlayer) ytPlayer.pauseVideo();
      syncPlayingUI();
    }

    function stopTrack() {
      if (!current) return;
      isPlaying = false;
      progress = 0; curSec = 0; durSec = 0;
      if (current.type === "sc" && scWidget) {
        scWidget.pause();
        try { scWidget.seekTo(0); } catch {}
      } else if (current.type === "yt" && ytReady && ytPlayer) {
        ytPlayer.stopVideo();
      }
      current = null;
      syncPlayingUI();
    }

    function stepTrack(delta) {
      const list = TRACKS[activeListKey] || TRACKS[curTab];
      if (!list.length) return;
      if (!current) {
        playTrack(list[0], curTab);
        return;
      }
      const idx = list.findIndex(x => x.id === current.id);
      const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
      playTrack(list[nextIdx], activeListKey);
    }

    function seekToFraction(frac) {
      const f = Math.max(0, Math.min(1, frac));
      if (!current || durSec <= 0) return;
      progress = f;
      curSec = f * durSec;
      if (timeCur) timeCur.textContent = fmtTime(curSec);
      if (seekSlider && !seeking) seekSlider.value = String(Math.round(f * 1000));

      if (current.type === "sc" && scWidget) {
        try { scWidget.seekTo(curSec * 1000); } catch {}
      } else if (current.type === "yt" && ytReady && ytPlayer) {
        try { ytPlayer.seekTo(curSec, true); } catch {}
      }
    }

    function render() {
      const list = TRACKS[curTab];
      grid.innerHTML = list.map(tr => {
        const cover = defaultCover(tr);
        const ext = defaultExternalUrl(tr);
        return `
          <article class="beat-card" data-id="${escapeHtml(tr.id)}">
            <div class="vinyl">${cover ? `<img src="${escapeHtml(cover)}" alt="" loading="lazy" />` : ""}</div>
            <div>
              <h3>${escapeHtml(tr.title)}</h3>
              <div class="artist">${escapeHtml(tr.artist)} · ${tr.type.toUpperCase()}</div>
              <div class="ctrls">
                <button type="button" data-act="play">▶ Play</button>
                <button type="button" data-act="pause" aria-label="Pausar">‖</button>
                <button type="button" data-act="stop" aria-label="Parar">■</button>
                <a class="beat-card__ext" href="${escapeHtml(ext)}" target="_blank" rel="noopener" aria-label="${escapeHtml(t("beats.openExternal", "Abrir fonte ↗"))}">↗</a>
              </div>
            </div>
          </article>`;
      }).join("");
      syncPlayingUI();
    }

    // Eventos das abas e cards
    document.getElementById("tabs").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      document.querySelectorAll("#tabs button").forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active");
      curTab = b.dataset.tab;
      render();
    });

    grid.addEventListener("click", e => {
      const btn = e.target.closest("button[data-act]"); if (!btn) return;
      const card = e.target.closest(".beat-card"); if (!card) return;
      const track = TRACKS[curTab].find(x => x.id === card.dataset.id);
      if (!track) return;
      const act = btn.dataset.act;
      if (act === "play") playTrack(track, curTab);
      else if (act === "pause" && current && current.id === track.id) pauseTrack();
      else if (act === "stop" && current && current.id === track.id) stopTrack();
    });

    // Eventos do Deck
    if (btnPrev) btnPrev.addEventListener("click", () => stepTrack(-1));
    if (btnNext) btnNext.addEventListener("click", () => stepTrack(1));
    if (btnStop) btnStop.addEventListener("click", stopTrack);
    if (btnPlayPause) {
      btnPlayPause.addEventListener("click", () => {
        if (!current) {
          const list = TRACKS[curTab];
          if (list.length) playTrack(list[0], curTab);
        } else if (isPlaying) {
          pauseTrack();
        } else {
          playTrack(current, activeListKey);
        }
      });
    }

    if (seekSlider) {
      seekSlider.addEventListener("input", () => {
        seeking = true;
        const frac = Number(seekSlider.value) / 1000;
        if (durSec > 0 && timeCur) timeCur.textContent = fmtTime(frac * durSec);
      });
      seekSlider.addEventListener("change", () => {
        seeking = false;
        seekToFraction(Number(seekSlider.value) / 1000);
      });
    }

    // Clicar no canvas do visualizador também faz seek
    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0) seekToFraction((e.clientX - rect.left) / rect.width);
    });

    if (volSlider) {
      volSlider.addEventListener("input", () => {
        volume = Number(volSlider.value);
        if (volume > 0) prevVolume = volume;
        applyVolume();
      });
    }

    if (volMuteBtn) {
      volMuteBtn.addEventListener("click", () => {
        volume = volume > 0 ? 0 : (prevVolume || 80);
        applyVolume();
      });
    }

    // Atualização de progresso / duração
    function tickProgress() {
      if (isPlaying && current && current.type === "sc" && scWidget) {
        try {
          scWidget.getPosition(p => {
            scWidget.getDuration(d => {
              if (d > 0) {
                curSec = p / 1000;
                durSec = d / 1000;
                progress = Math.min(1, curSec / durSec);
                if (!seeking) {
                  if (seekSlider) seekSlider.value = String(Math.round(progress * 1000));
                  if (timeCur) timeCur.textContent = fmtTime(curSec);
                  if (timeDur) timeDur.textContent = fmtTime(durSec);
                }
              }
            });
          });
        } catch {}
      } else if (isPlaying && current && current.type === "yt" && ytReady && ytPlayer && ytPlayer.getDuration) {
        try {
          const d = ytPlayer.getDuration();
          const p = ytPlayer.getCurrentTime();
          if (d > 0) {
            curSec = p;
            durSec = d;
            progress = Math.min(1, p / d);
            if (!seeking) {
              if (seekSlider) seekSlider.value = String(Math.round(progress * 1000));
              if (timeCur) timeCur.textContent = fmtTime(curSec);
              if (timeDur) timeDur.textContent = fmtTime(durSec);
            }
          }
        } catch {}
      }
      setTimeout(tickProgress, 450);
    }
    tickProgress();

    // =========================================================
    // Visualizador Audio Bars FFT (engine portada de prototipos/audio-bars)
    // Modos: Barras FFT (com picos), Espelho e Radial 360° + Mic FFT opcional
    // =========================================================
    const VIZ_MODE_KEY = "lv-beats-viz-mode";
    const vizWrap = document.getElementById("beats-viz");
    const vizModeSel = document.getElementById("viz-mode");
    const vizMicBtn = document.getElementById("viz-mic");
    const VIZ_PALETTE = ["#54D930", "#04B2D9", "#05AFF2", "#F2A03D", "#F25430"];
    const BIN_COUNT = 64;
    const peaks = new Float32Array(BIN_COUNT);
    const smoothBins = new Float32Array(BIN_COUNT);

    let vizMode = window.LV ? LV.storage.get(VIZ_MODE_KEY, "bars") : "bars";
    if (!["bars", "mirror", "radial"].includes(vizMode)) vizMode = "bars";
    if (vizModeSel) vizModeSel.value = vizMode;

    let audioCtx = null;
    let analyser = null;
    let freqData = null;
    let micStream = null;
    let micActive = false;

    function syncVizModeUI() {
      if (vizWrap) vizWrap.classList.toggle("is-radial", vizMode === "radial");
      resizeViz();
    }

    if (vizModeSel) {
      vizModeSel.addEventListener("change", () => {
        vizMode = vizModeSel.value;
        if (window.LV) LV.storage.set(VIZ_MODE_KEY, vizMode);
        syncVizModeUI();
      });
    }

    function stopMic() {
      if (micStream) {
        micStream.getTracks().forEach(tr => tr.stop());
        micStream = null;
      }
      micActive = false;
      if (vizMicBtn) {
        vizMicBtn.classList.remove("is-on");
        vizMicBtn.textContent = "🎙 Mic FFT";
      }
    }

    async function toggleMic() {
      if (micActive) {
        stopMic();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      try {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AC();
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.8;
          freqData = new Uint8Array(analyser.frequencyBinCount);
        }
        if (audioCtx.state === "suspended") await audioCtx.resume();
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const src = audioCtx.createMediaStreamSource(micStream);
        src.connect(analyser);
        micActive = true;
        if (vizMicBtn) {
          vizMicBtn.classList.add("is-on");
          vizMicBtn.textContent = "■ Mic ON";
        }
      } catch {
        stopMic();
      }
    }

    if (vizMicBtn) vizMicBtn.addEventListener("click", toggleMic);
    window.addEventListener("beforeunload", stopMic);

    let vizW = 1, vizH = 1;
    function resizeViz() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vizW = Math.max(1, canvas.offsetWidth);
      vizH = Math.max(1, canvas.offsetHeight);
      canvas.width = vizW * dpr;
      canvas.height = vizH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0a0d0a";
      ctx.fillRect(0, 0, vizW, vizH);
      if (LV.prefersReduced()) drawViz(0);
    }
    window.addEventListener("resize", resizeViz);
    syncVizModeUI();

    function sampleSpectrum(ts) {
      const values = new Float32Array(BIN_COUNT);
      if (micActive && analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < BIN_COUNT; i++) values[i] = freqData[i] / 255;
        return values;
      }

      if (isPlaying) {
        const gain = Math.max(0.18, volume / 100);
        const beatPhase = (ts * 0.00205) % 1;
        const kick = Math.pow(Math.max(0, 1 - beatPhase * 3.4), 2.2);
        const snarePhase = ((ts * 0.00205) + 0.5) % 1;
        const snare = Math.pow(Math.max(0, 1 - snarePhase * 4.5), 2.0);

        for (let i = 0; i < BIN_COUNT; i++) {
          const norm = i / BIN_COUNT;
          const bassWeight = Math.exp(-norm * 5.2) * kick * 0.92;
          const midWeight = Math.exp(-Math.pow((norm - 0.34) / 0.22, 2)) * (0.28 + 0.55 * snare);
          const wave = 0.5 + 0.5 * Math.sin(ts * 0.0055 + i * 0.42 + Math.cos(ts * 0.002 + i * 0.15));
          const highShimmer = norm > 0.55 ? (0.14 + 0.34 * wave * (0.5 + 0.5 * Math.sin(ts * 0.011 + i * 1.7))) : 0;
          const target = Math.min(1, (bassWeight + midWeight * wave + highShimmer + 0.07) * gain);
          smoothBins[i] += (target - smoothBins[i]) * 0.35;
          values[i] = smoothBins[i];
        }
      } else {
        for (let i = 0; i < BIN_COUNT; i++) {
          const idle = 0.06 + 0.1 * (Math.sin(ts * 0.002 + i * 0.25) * 0.5 + 0.5);
          smoothBins[i] += (idle - smoothBins[i]) * 0.15;
          values[i] = smoothBins[i];
        }
      }
      return values;
    }

    function drawViz(ts) {
      const W = vizW, H = vizH;
      ctx.fillStyle = "rgba(10, 13, 10, 0.28)";
      ctx.fillRect(0, 0, W, H);

      const values = sampleSpectrum(ts);

      if (vizMode === "radial") {
        const cx = W / 2, cy = H / 2;
        const baseR = Math.min(W, H) * 0.2;
        const maxLen = Math.min(W, H) * 0.26;
        for (let i = 0; i < BIN_COUNT; i++) {
          const ang = (i / BIN_COUNT) * Math.PI * 2 - Math.PI / 2;
          const v = values[i];
          const len = 6 + v * maxLen;
          ctx.strokeStyle = VIZ_PALETTE[i % VIZ_PALETTE.length];
          ctx.globalAlpha = (i / BIN_COUNT) <= progress || !current ? 0.95 : 0.45;
          ctx.lineWidth = Math.max(2, (Math.PI * 2 * baseR) / BIN_COUNT - 2);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * baseR, cy + Math.sin(ang) * baseR);
          ctx.lineTo(cx + Math.cos(ang) * (baseR + len), cy + Math.sin(ang) * (baseR + len));
          ctx.stroke();
        }
        // Arco de progresso ao redor do núcleo
        if (current && progress > 0) {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = "#F25430";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, baseR - 6, -Math.PI / 2, -Math.PI / 2 + progress * Math.PI * 2);
          ctx.stroke();
        }
      } else {
        const padX = 16;
        const usableW = Math.max(1, W - padX * 2);
        const stepW = usableW / BIN_COUNT;
        const barW = Math.max(2, stepW - 3);

        for (let i = 0; i < BIN_COUNT; i++) {
          const v = values[i];
          peaks[i] = Math.max(v, peaks[i] - 0.01);
          const x = padX + i * stepW;
          const color = VIZ_PALETTE[i % VIZ_PALETTE.length];
          ctx.globalAlpha = (i / BIN_COUNT) <= progress || !current ? 0.95 : 0.5;

          if (vizMode === "mirror") {
            const halfH = Math.max(2, v * (H * 0.42));
            ctx.fillStyle = color;
            ctx.fillRect(x, H / 2 - halfH, barW, halfH * 2);
          } else {
            const h = Math.max(3, v * (H * 0.78));
            const y = H - 14 - h;
            ctx.fillStyle = color;
            ctx.fillRect(x, y, barW, h);
            // Indicador de pico (falling peak cap)
            const py = H - 14 - Math.max(3, peaks[i] * (H * 0.78));
            ctx.globalAlpha = 0.95;
            ctx.fillStyle = "#F2E8D5";
            ctx.fillRect(x, py - 3, barW, 2);
          }
        }

        // Marcador de progresso clicável (seek)
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#F25430";
        ctx.fillRect(progress * W - 1, 0, 2, H);
      }
      ctx.globalAlpha = 1;
    }

    function vizLoop(ts) {
      if (!document.hidden) drawViz(ts);
      requestAnimationFrame(vizLoop);
    }

    if (LV.prefersReduced()) drawViz(0);
    else requestAnimationFrame(vizLoop);

    document.addEventListener("lv:langchange", updateDeckUI);
    applyVolume();
    render();
  });
})();
