/* TEOS Radio · UI, live stream, shared player, playlists, moderation, ledger */
(function () {
  "use strict";

  const catalog = window.TEOS_CATALOG;
  const config = window.TEOS_CONFIG || {};
  if (!catalog) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const audio = $("#stationAudio");
  const liveAudio = $("#liveAudio");
  const heroPlayer = $("#heroPlayer");
  const miniPlayer = $("#miniPlayer");
  const heroSeek = $("#heroSeek");
  const miniSeek = $("#miniSeek");
  const heroCurrent = $("#heroCurrent");
  const heroDuration = $("#heroDuration");
  const toast = $("#toast");
  const toastPath = $("#toastPath");

  let currentId = catalog.playlist[0];
  let activePlaylist = "idents";
  let hlsInstance = null;
  let toastTimer = null;

  /* ---------------- Helpers ---------------- */
  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function showToast(path, heading) {
    if (heading) $(".toast__head strong", toast).textContent = heading;
    toastPath.textContent = path;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 9000);
  }
  function hideToast() { toast.classList.remove("is-visible"); }
  $("#toastClose").addEventListener("click", hideToast);

  /* ---------------- Cotton candy visual identity slot ---------------- */
  if (config.heroImageUploaded) {
    const img = $("#cottonHeroImage");
    img.src = config.heroImage || "assets/img/cotton-candy-hero.png";
    img.hidden = false;
    img.addEventListener("load", () => {
      $(".cotton-hero__fallback").hidden = true;
      $$(".cotton-hero__caption .badge").forEach((b) => {
        b.classList.remove("badge--placeholder");
        b.classList.add("badge--voice");
        b.textContent = "الهوية البصرية · Cotton Candy";
      });
      $(".cotton-hero__caption code").textContent = config.heroImage;
    });
    img.addEventListener("error", () => {
      img.hidden = true;
      showToast(config.heroImage, "صورة الهوية البصرية غير مرفوعة بعد");
    });
  }

  /* ---------------- Live stream ---------------- */
  const liveStatusBadge = $("#liveStatusBadge");
  const liveStatusText = $("#liveStatusText");
  const livePlayBtn = $("#livePlayBtn");
  const streamStage = $("#streamStage");
  const streamUrl = (config.liveStreamUrl || "").trim();

  if (streamUrl) {
    liveStatusBadge.innerHTML = '<span class="dot" aria-hidden="true"></span> البث متاح';
    liveStatusText.textContent = "البث المباشر جاهز للتشغيل · Live Stream Ready";
    streamStage.classList.add("is-live");
    liveAudio.hidden = false;

    livePlayBtn.addEventListener("click", async () => {
      if (!hlsInstance && /\.m3u8(\?|$)/i.test(streamUrl)) {
        if (liveAudio.canPlayType("application/vnd.apple.mpegurl")) {
          liveAudio.src = streamUrl;
        } else if (typeof Hls !== "undefined" && Hls.isSupported()) {
          hlsInstance = new Hls();
          hlsInstance.loadSource(streamUrl);
          hlsInstance.attachMedia(liveAudio);
        } else {
          await loadHlsScript();
          if (typeof Hls !== "undefined" && Hls.isSupported()) {
            hlsInstance = new Hls();
            hlsInstance.loadSource(streamUrl);
            hlsInstance.attachMedia(liveAudio);
          } else {
            showToast("HLS not supported in this browser", "تعذّر تشغيل البث");
            return;
          }
        }
      } else if (!liveAudio.src) {
        liveAudio.src = streamUrl;
      }
      try {
        await liveAudio.play();
        liveStatusBadge.innerHTML = '<span class="dot" aria-hidden="true"></span> بث مباشر الآن';
      } catch (_) {
        showToast(streamUrl, "تعذّر الاتصال بالبث المباشر");
      }
    });

    liveAudio.addEventListener("pause", () => {
      liveStatusBadge.innerHTML = '<span class="dot" aria-hidden="true"></span> البث متاح';
    });
    liveAudio.addEventListener("error", () => {
      liveStatusBadge.innerHTML = '<span class="dot" aria-hidden="true"></span> البث غير متاح حالياً';
      showToast(streamUrl, "تعذّر الاتصال بالبث المباشر");
    });
  } else {
    livePlayBtn.addEventListener("click", () => {
      showToast("assets/js/config.js → liveStreamUrl", "رابط البث المباشر لم يُضبط بعد");
    });
  }

  function loadHlsScript() {
    return new Promise((resolve) => {
      if (typeof Hls !== "undefined") return resolve();
      const s = document.createElement("script");
      s.src = config.hlsJsCdn || "https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js";
      s.onload = resolve;
      s.onerror = resolve;
      document.head.appendChild(s);
    });
  }

  /* ---------------- Shared player ---------------- */
  function currentList() {
    return (catalog.playlists && catalog.playlists[activePlaylist]) || catalog.playlist;
  }

  function setPlayState(isPlaying) {
    document.body.classList.toggle("is-audio-playing", isPlaying);
    heroPlayer.classList.toggle("is-playing", isPlaying);
    miniPlayer.classList.toggle("is-playing", isPlaying);

    $$("[data-track-item]").forEach((el) => {
      el.classList.toggle("is-playing", isPlaying && el.dataset.trackItem === currentId);
    });
    $$("[data-track-card]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.trackCard === currentId);
    });
    $$("[data-play]").forEach((btn) => {
      if (btn.dataset.play === currentId) btn.setAttribute("aria-pressed", String(isPlaying));
      else btn.removeAttribute("aria-pressed");
    });
  }

  function updateTrackUI(id) {
    const t = catalog.tracks[id];
    if (!t) return;
    $("#heroTrackTitle").textContent = t.ar;
    $("#miniTitle").textContent = t.ar;
    $("#miniSub").textContent = (t.voice || "أيمن سيف") + " · " + t.status;
    $$("[data-track-item]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.trackItem === id);
    });
    setPlayState(!audio.paused && !audio.ended);
  }

  function showMini() {
    miniPlayer.classList.add("is-visible");
    document.body.classList.add("has-miniplayer");
  }
  function hideMini() {
    miniPlayer.classList.remove("is-visible");
    document.body.classList.remove("has-miniplayer");
  }

  function loadTrack(id, autoplay = true) {
    const t = catalog.tracks[id];
    if (!t) return;
    currentId = id;
    if (liveAudio && !liveAudio.paused) liveAudio.pause();
    updateTrackUI(id);

    audio.pause();
    audio.src = t.path;
    audio.load();
    heroCurrent.textContent = "0:00";
    heroDuration.textContent = "0:00";
    heroSeek.value = 0;
    heroSeek.style.setProperty("--pct", "0%");
    miniSeek.value = 0;
    miniSeek.style.setProperty("--pct", "0%");
    setPlayState(false);

    if (autoplay) {
      const p = audio.play();
      if (p && typeof p.catch === "function") p.then(showMini).catch(() => {});
      else showMini();
    }
  }

  function togglePlay() {
    if (!audio.src) return loadTrack(currentId, true);
    if (audio.paused || audio.ended) {
      if (liveAudio && !liveAudio.paused) liveAudio.pause();
      const p = audio.play();
      if (p && typeof p.catch === "function") p.then(showMini).catch(() => {});
    } else {
      audio.pause();
    }
  }

  function step(delta) {
    const list = currentList();
    const idx = list.indexOf(currentId);
    const base = idx === -1 ? 0 : idx;
    const next = (base + delta + list.length) % list.length;
    loadTrack(list[next], true);
  }

  /* Grouped playlist rendering */
  const dynamicPlaylist = $("#dynamicPlaylist");
  function renderPlaylist(group) {
    activePlaylist = group;
    const list = (catalog.playlists && catalog.playlists[group]) || catalog.playlist;
    dynamicPlaylist.innerHTML = "";
    list.forEach((id) => {
      const t = catalog.tracks[id];
      if (!t) return;
      const li = document.createElement("li");
      li.className = "track-item";
      li.dataset.trackItem = id;
      if (id === currentId) li.classList.add("is-active");

      const num = document.createElement("span");
      num.className = "track-num";
      num.textContent = t.number;

      const main = document.createElement("div");
      main.className = "track-main";
      const ar = document.createElement("p");
      ar.className = "track-ar";
      ar.textContent = t.ar;
      const en = document.createElement("p");
      en.className = "track-en";
      en.lang = "en";
      en.dir = "ltr";
      en.textContent = t.en;
      const tags = document.createElement("div");
      tags.className = "track-tags";
      const b1 = document.createElement("span");
      b1.className = "badge badge--placeholder";
      b1.textContent = t.status || "ملف قيد الرفع";
      const b2 = document.createElement("span");
      b2.className = "badge";
      b2.textContent = t.disclosure;
      tags.append(b1, b2);
      main.append(ar, en, tags);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "track-play";
      btn.dataset.play = id;
      btn.setAttribute("aria-label", "تشغيل: " + t.ar);
      btn.innerHTML = '<svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
      btn.addEventListener("click", () => {
        if (id === currentId && audio.src && !audio.paused) audio.pause();
        else loadTrack(id, true);
      });

      li.append(num, main, btn);
      dynamicPlaylist.appendChild(li);
    });
  }

  $$("[data-playlist-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$("[data-playlist-tab]").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      renderPlaylist(tab.dataset.playlistTab);
    });
  });
  renderPlaylist("idents");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-play]");
    if (!btn || !btn.dataset.play) return;
    if (btn.closest("#dynamicPlaylist")) return; // handled above
    const id = btn.dataset.play;
    if (id === currentId && audio.src && !audio.paused) audio.pause();
    else loadTrack(id, true);
  });

  $("#heroPlayToggle").addEventListener("click", togglePlay);
  $("#miniPlayToggle").addEventListener("click", togglePlay);
  $("#prevBtn").addEventListener("click", () => step(-1));
  $("#nextBtn").addEventListener("click", () => step(1));
  $("#miniClose").addEventListener("click", () => {
    audio.pause();
    hideMini();
    setPlayState(false);
  });

  audio.addEventListener("play", () => setPlayState(true));
  audio.addEventListener("playing", () => setPlayState(true));
  audio.addEventListener("pause", () => setPlayState(false));
  audio.addEventListener("ended", () => setPlayState(false));
  audio.addEventListener("loadedmetadata", () => {
    heroDuration.textContent = fmtTime(audio.duration);
    showMini();
  });
  audio.addEventListener("timeupdate", () => {
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    heroCurrent.textContent = fmtTime(audio.currentTime);
    heroSeek.value = pct;
    heroSeek.style.setProperty("--pct", pct + "%");
    miniSeek.value = pct;
    miniSeek.style.setProperty("--pct", pct + "%");
  });
  audio.addEventListener("error", () => {
    const t = catalog.tracks[currentId];
    setPlayState(false);
    hideMini();
    if (t) showToast(t.path);
  });

  [heroSeek, miniSeek].forEach((slider) => {
    slider.addEventListener("input", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(slider.value) / 100) * audio.duration;
      }
    });
  });

  updateTrackUI(currentId);

  /* ---------------- Navigation ---------------- */
  const menuToggle = $("#menuToggle");
  const nav = $("#siteNav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  });
  $$("#siteNav a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "فتح القائمة");
    });
  });

  if ("IntersectionObserver" in window) {
    const sections = $$("main section[id]");
    const navLinks = $$("#siteNav a");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------------- Transparency ledger ---------------- */
  const ledgerBody = $("#ledgerBody");
  catalog.ledger.forEach((row) => {
    const tr = document.createElement("tr");
    [row.work, row.human, row.tool, row.disclosure, row.status].forEach((text) => {
      const td = document.createElement("td");
      td.textContent = text;
      tr.appendChild(td);
    });
    ledgerBody.appendChild(tr);
  });

  /* ---------------- Wall + local moderation system ---------------- */
  const STORAGE_KEY = "teosRadio.wall.moderated.v2";
  let activeTab = "text";
  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(items)) items = [];
  } catch (_) { items = []; }
  function saveItems() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (_) {}
  }

  const tabText = $("#tabText");
  const tabVoice = $("#tabVoice");
  const paneText = $("#paneText");
  const paneVoice = $("#paneVoice");
  const wallMessage = $("#wallMessage");
  const charCount = $("#charCount");
  const wallForm = $("#wallForm");
  const wallError = $("#wallError");
  const draftList = $("#draftList");
  const draftEmpty = $("#draftEmpty");
  const approvedList = $("#approvedList");
  const approvedEmpty = $("#approvedEmpty");

  function selectTab(which) {
    activeTab = which;
    const isText = which === "text";
    tabText.setAttribute("aria-selected", String(isText));
    tabVoice.setAttribute("aria-selected", String(!isText));
    paneText.hidden = !isText;
    paneVoice.hidden = isText;
    wallError.hidden = true;
  }
  tabText.addEventListener("click", () => selectTab("text"));
  tabVoice.addEventListener("click", () => selectTab("voice"));

  wallMessage.addEventListener("input", () => {
    charCount.textContent = wallMessage.value.length + " / 240";
    wallError.hidden = true;
  });

  /* Automated first-pass screening — never a substitute for human approval. */
  const PII_PATTERNS = [
    { re: /(?:\+?20)?01[0125]\d{8}/, why: "يبدو أن الرسالة تحتوي رقم هاتف" },
    { re: /[\w.+-]+@[\w-]+\.[\w.-]+/, why: "يبدو أن الرسالة تحتوي بريداً إلكترونياً" },
    { re: /\b[2-9]\d{13}\b/, why: "يبدو أن الرسالة تحتوي رقماً قومياً أو رقم بطاقة" },
    { re: /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/, why: "يبدو أن الرسالة تحتوي رقم بطاقة بنكية" }
  ];
  function screenSubmission(text, name) {
    if ((name + " " + text).trim().length > 300) return "الرسالة طويلة جداً";
    for (const p of PII_PATTERNS) {
      if (p.re.test(name + " " + text)) return p.why + "؛ يُرجى حذف البيانات الشخصية قبل الإرسال.";
    }
    return null;
  }

  /* Voice recorder */
  const recToggle = $("#recToggle");
  const recLabel = $("#recLabel");
  const recTimer = $("#recTimer");
  const recStatus = $("#recStatus");
  const recPlayback = $("#recPlayback");
  let mediaRecorder = null;
  let chunks = [];
  let voiceBlobUrl = null;
  let recSeconds = 0;
  let recInterval = null;

  function resetRecorderUI() {
    recToggle.classList.remove("is-recording");
    recLabel.textContent = "بدء التسجيل";
    recTimer.textContent = "00:00";
  }
  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
    clearInterval(recInterval);
    recInterval = null;
    resetRecorderUI();
  }
  recToggle.addEventListener("click", async () => {
    if (mediaRecorder && mediaRecorder.state === "recording") return stopRecording();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      recStatus.textContent = "التسجيل الصوتي غير مدعوم في هذا المتصفح؛ استخدم الرسالة النصية.";
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ["audio/webm", "audio/mp4", "audio/ogg"].find((m) => MediaRecorder.isTypeSupported(m)) || "";
      mediaRecorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      chunks = [];
      recSeconds = 0;
      recTimer.textContent = "00:00";
      recStatus.textContent = "جارٍ التسجيل… حتى ٣٠ ثانية.";
      mediaRecorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (voiceBlobUrl) URL.revokeObjectURL(voiceBlobUrl);
        if (!chunks.length) return;
        voiceBlobUrl = URL.createObjectURL(new Blob(chunks, { type: mediaRecorder.mimeType || "audio/webm" }));
        recPlayback.src = voiceBlobUrl;
        recPlayback.hidden = false;
        recStatus.textContent = "تم التسجيل محلياً — استمع إليه ثم أرسله إلى طابور المراجعة.";
      };
      mediaRecorder.start();
      recToggle.classList.add("is-recording");
      recLabel.textContent = "إيقاف التسجيل";
      recInterval = setInterval(() => {
        recSeconds += 1;
        recTimer.textContent = "00:" + String(recSeconds).padStart(2, "0");
        if (recSeconds >= 30) stopRecording();
      }, 1000);
    } catch (_) {
      recStatus.textContent = "تعذّر الوصول إلى الميكروفون. اسمح بالإذن أو استخدم الرسالة النصية.";
      resetRecorderUI();
    }
  });

  function renderModerationLists() {
    draftList.innerHTML = "";
    approvedList.innerHTML = "";
    const pending = items.filter((i) => i.status === "pending");
    const approved = items.filter((i) => i.status === "approved");
    draftEmpty.hidden = pending.length > 0;
    approvedEmpty.hidden = approved.length > 0;

    pending.forEach((d) => {
      const li = document.createElement("li");
      li.className = "draft-item";
      const head = document.createElement("div");
      head.className = "draft-item__head";
      const who = document.createElement("strong");
      who.textContent = d.name || "زائر";
      const meta = document.createElement("span");
      meta.className = "badge badge--placeholder";
      meta.textContent = "بانتظار المراجعة · غير منشورة";
      head.append(who, meta);
      li.appendChild(head);
      if (d.text) {
        const p = document.createElement("p");
        p.className = "draft-item__text";
        p.textContent = d.text;
        li.appendChild(p);
      }
      if (d.audioDataUrl) {
        const a = document.createElement("audio");
        a.controls = true;
        a.src = d.audioDataUrl;
        li.appendChild(a);
      }
      const actions = document.createElement("div");
      actions.className = "mod-actions";
      const ok = document.createElement("button");
      ok.type = "button";
      ok.className = "btn btn--gold btn--sm";
      ok.textContent = "اعتماد";
      ok.addEventListener("click", () => setStatus(d.id, "approved"));
      const no = document.createElement("button");
      no.type = "button";
      no.className = "btn btn--outline btn--sm";
      no.textContent = "رفض";
      no.addEventListener("click", () => setStatus(d.id, "rejected"));
      actions.append(ok, no);
      li.appendChild(actions);
      draftList.appendChild(li);
    });

    approved.forEach((d) => {
      const li = document.createElement("li");
      li.className = "draft-item";
      const head = document.createElement("div");
      head.className = "draft-item__head";
      const who = document.createElement("strong");
      who.textContent = d.name || "زائر";
      const meta = document.createElement("span");
      meta.className = "badge badge--voice";
      meta.textContent = "معتمدة";
      head.append(who, meta);
      li.appendChild(head);
      if (d.text) {
        const p = document.createElement("p");
        p.className = "draft-item__text";
        p.textContent = d.text;
        li.appendChild(p);
      }
      if (d.audioDataUrl) {
        const a = document.createElement("audio");
        a.controls = true;
        a.src = d.audioDataUrl;
        li.appendChild(a);
      }
      approvedList.appendChild(li);
    });
  }

  function setStatus(id, status) {
    const item = items.find((x) => x.id === id);
    if (!item) return;
    item.status = status;
    item.reviewedAt = new Date().toISOString();
    saveItems();
    renderModerationLists();
  }

  function showError(msg) {
    wallError.textContent = msg;
    wallError.hidden = false;
  }

  function pushItem(draft) {
    const reason = screenSubmission(draft.name, draft.text || "");
    if (reason) return showError(reason);
    wallError.hidden = true;
    draft.id = "sub-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
    draft.createdAt = new Date().toISOString();
    draft.status = "pending";
    items.unshift(draft);
    if (items.length > 50) items = items.slice(0, 50);
    saveItems();
    renderModerationLists();
    clearWallInputs();
  }

  wallForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#wallName").value.trim();
    if (activeTab === "text" && !wallMessage.value.trim()) return showError("اكتب رسالة قصيرة أولاً.");
    if (activeTab === "voice" && !voiceBlobUrl) {
      recStatus.textContent = "سجّل رسالة صوتية أولاً، أو انتقل إلى الرسالة النصية.";
      return showError("سجّل رسالة صوتية أولاً، أو اختر «رسالة نصية».");
    }
    const draft = { name, kind: activeTab, text: "", audioDataUrl: "" };
    if (activeTab === "text") {
      draft.text = wallMessage.value.trim();
      return pushItem(draft);
    }
    const reader = new FileReader();
    reader.onload = () => {
      draft.audioDataUrl = String(reader.result);
      pushItem(draft);
    };
    reader.readAsDataURL(new Blob(chunks, { type: mediaRecorder ? mediaRecorder.mimeType || "audio/webm" : "audio/webm" }));
  });

  function clearWallInputs() {
    wallMessage.value = "";
    charCount.textContent = "٠ / ٢٤٠";
    chunks = [];
    if (voiceBlobUrl) URL.revokeObjectURL(voiceBlobUrl);
    voiceBlobUrl = null;
    recPlayback.removeAttribute("src");
    recPlayback.hidden = true;
    recStatus.textContent = "يُحفظ التسجيل محلياً في متصفحك فقط.";
  }

  $("#exportQueueBtn").addEventListener("click", () => {
    const payload = {
      station: "TEOS Radio · صوت المحروسة",
      domain: config.domain || "radio.teosegypt.com",
      exportedAt: new Date().toISOString(),
      note: "Pending items require human review and approval by Ayman Seif before publication.",
      items
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "teos-radio-moderation-queue.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  $("#clearQueueBtn").addEventListener("click", () => {
    items = items.filter((i) => i.status === "approved");
    saveItems();
    renderModerationLists();
  });

  renderModerationLists();
})();
