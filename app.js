const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");

const controls = {
  language: document.querySelector("#languageSelect"),
  media: document.querySelector("#mediaInput"),
  prompt: document.querySelector("#promptInput"),
  generate: document.querySelector("#generateButton"),
  clearMedia: document.querySelector("#clearMediaButton"),
  aiStatus: document.querySelector("#aiStatus"),
  artist: document.querySelector("#artistInput"),
  track: document.querySelector("#trackInput"),
  template: document.querySelector("#templateSelect"),
  duration: document.querySelector("#durationRange"),
  grain: document.querySelector("#grainRange"),
  colorA: document.querySelector("#colorA"),
  colorB: document.querySelector("#colorB"),
  colorC: document.querySelector("#colorC"),
  text: document.querySelector("#textToggle"),
  badge: document.querySelector("#badgeToggle"),
  play: document.querySelector("#playButton"),
  export: document.querySelector("#exportButton"),
  download: document.querySelector("#downloadLink"),
  durationValue: document.querySelector("#durationValue"),
  grainValue: document.querySelector("#grainValue"),
  loopMeter: document.querySelector("#loopMeter"),
  status: document.querySelector("#statusText"),
};

const translations = {
  tr: {
    tagline: "Spotify icin 9:16 kisa loop hazirla.",
    languageLabel: "Dil",
    uploadTitle: "Kapak, fotograf veya video yukle",
    uploadHint: "JPG, PNG, WebP, MP4 ya da WebM",
    promptLabel: "AI prompt",
    promptPlaceholder: "gece arabasi, neon yesil, hizli ve karanlik",
    generateButton: "AI canvas uret",
    clearMediaButton: "Medya olmadan",
    aiStatusReady: "AI uretici aktif",
    aiStatusGenerating: "Yeni canvas uretiliyor...",
    artistLabel: "Sanatci",
    trackLabel: "Parca",
    motionLabel: "Hareket",
    motionDrift: "Yavas Kayma",
    motionPulse: "Nabiz",
    motionZoom: "Sinema Zoom",
    motionWave: "Dalga",
    motionOrbit: "Orbit",
    motionParallax: "Paralaks",
    motionGlitch: "Glitch",
    motionTunnel: "Tunel",
    motionVinyl: "Plak Donusu",
    motionStrobe: "Strobe",
    durationLabel: "Sure",
    grainLabel: "Doku",
    colorsLabel: "Renkler",
    showText: "Yazilari goster",
    showBadge: "Mini etiket",
    pauseButton: "Duraklat",
    playButton: "Oynat",
    previewStatus: "Canli onizleme",
    pausedStatus: "Duraklatildi",
    exportTitle: "Disa aktar",
    specText: "720 x 1280 px, 9:16, 3-8 saniye. Tarayici WebM video uretir.",
    exportButton: "Video olustur",
    busyExport: "Olusturuluyor...",
    downloadButton: "Videoyu indir",
    loopLabel: "Loop uyumu",
    tipsTitle: "Hizli kontrol",
    tipOne: "Metni az tut; Canvas sessiz oynar.",
    tipTwo: "Ilk ve son kare benzer olursa loop daha temiz akar.",
    tipThree: "Spotify yukleme ekraninda gerekirse MP4'e donustur.",
    imageLoaded: "Gorsel yuklendi",
    videoLoaded: "Video yuklendi",
    aiReady: "AI canvas hazir",
    mediaCleared: "Medya olmadan uretim",
    recording: "Kayit aliniyor",
    videoReady: "Video hazir",
    seconds: "sn",
  },
  en: {
    tagline: "Make a short 9:16 loop for Spotify.",
    languageLabel: "Language",
    uploadTitle: "Upload cover, photo or video",
    uploadHint: "JPG, PNG, WebP, MP4 or WebM",
    promptLabel: "AI prompt",
    promptPlaceholder: "night car, neon green, fast and dark",
    generateButton: "Generate AI canvas",
    clearMediaButton: "No media",
    aiStatusReady: "AI generator active",
    aiStatusGenerating: "Generating new canvas...",
    artistLabel: "Artist",
    trackLabel: "Track",
    motionLabel: "Motion",
    motionDrift: "Slow Drift",
    motionPulse: "Pulse",
    motionZoom: "Cinematic Zoom",
    motionWave: "Wave",
    motionOrbit: "Orbit",
    motionParallax: "Parallax",
    motionGlitch: "Glitch",
    motionTunnel: "Tunnel",
    motionVinyl: "Vinyl Spin",
    motionStrobe: "Strobe",
    durationLabel: "Duration",
    grainLabel: "Texture",
    colorsLabel: "Colors",
    showText: "Show text",
    showBadge: "Mini badge",
    pauseButton: "Pause",
    playButton: "Play",
    previewStatus: "Live preview",
    pausedStatus: "Paused",
    exportTitle: "Export",
    specText: "720 x 1280 px, 9:16, 3-8 seconds. Browser exports WebM video.",
    exportButton: "Create video",
    busyExport: "Creating...",
    downloadButton: "Download video",
    loopLabel: "Loop fit",
    tipsTitle: "Quick check",
    tipOne: "Keep text minimal; Canvas plays silently.",
    tipTwo: "Similar first and last frames make a cleaner loop.",
    tipThree: "Convert to MP4 if Spotify upload asks for it.",
    imageLoaded: "Image loaded",
    videoLoaded: "Video loaded",
    aiReady: "AI canvas ready",
    mediaCleared: "Generating without media",
    recording: "Recording",
    videoReady: "Video ready",
    seconds: "sec",
  },
};

const promptPalettes = [
  { keys: ["neon", "club", "dance", "gece", "night"], colors: ["#00f5d4", "#ff2e88", "#090b1f"], energy: 0.92 },
  { keys: ["sad", "blue", "rain", "melankoli", "yagmur"], colors: ["#76a9ff", "#2b3a67", "#080b12"], energy: 0.42 },
  { keys: ["sun", "summer", "beach", "yaz", "gunes"], colors: ["#ffd166", "#ef476f", "#073b4c"], energy: 0.68 },
  { keys: ["dark", "trap", "karanlik", "smoke"], colors: ["#8a5cf6", "#14f195", "#09090b"], energy: 0.78 },
  { keys: ["love", "romantic", "ask", "kalp"], colors: ["#ff5d8f", "#ffc2d1", "#2b0f1f"], energy: 0.55 },
  { keys: ["rock", "fire", "ates", "guitar"], colors: ["#ff4d00", "#ffd000", "#15100c"], energy: 0.84 },
  { keys: ["space", "dream", "uzay", "ruya"], colors: ["#7b2ff7", "#22d3ee", "#07011a"], energy: 0.62 },
];

const state = {
  playing: true,
  startedAt: performance.now(),
  mediaEl: null,
  mediaKind: null,
  objectUrl: null,
  generated: {
    active: true,
    seed: 9217,
    prompt: "",
    mood: "default",
    energy: 0.64,
    shapes: [],
  },
};

function t(key) {
  return translations[controls.language.value][key] || translations.tr[key] || key;
}

function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function randomFromSeed(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function pickPromptProfile(prompt) {
  const clean = prompt.toLowerCase();
  return promptPalettes.find((profile) => profile.keys.some((key) => clean.includes(key))) || {
    colors: [controls.colorA.value, controls.colorB.value, controls.colorC.value],
    energy: 0.64,
  };
}

function buildGeneratedScene(prompt) {
  const profile = pickPromptProfile(prompt);
  const seed = hashText(`${prompt || controls.track.value || "canvas"}-${Date.now()}-${Math.random()}`);
  const rand = randomFromSeed(seed);
  const shapes = Array.from({ length: 26 }, (_, index) => ({
    x: rand() * canvas.width,
    y: rand() * canvas.height,
    radius: 28 + rand() * 170,
    speed: 0.18 + rand() * 0.95,
    phase: rand() * Math.PI * 2,
    alpha: 0.05 + rand() * 0.2,
    sides: 3 + Math.floor(rand() * 5),
    spin: rand() > 0.48 ? 1 : -1,
    index,
  }));

  state.generated = {
    active: true,
    seed,
    prompt,
    mood: prompt || "generated",
    energy: profile.energy,
    shapes,
  };

  [controls.colorA.value, controls.colorB.value, controls.colorC.value] = profile.colors;
  state.startedAt = performance.now();
}

function applyLanguage() {
  document.documentElement.lang = controls.language.value;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  controls.play.textContent = state.playing ? t("pauseButton") : t("playButton");
  controls.export.textContent = t("exportButton");
  controls.aiStatus.textContent = t("aiStatusReady");
  updateReadouts();
  controls.status.textContent = state.playing ? t("previewStatus") : t("pausedStatus");
}

function fitCover(sourceWidth, sourceHeight, targetWidth, targetHeight, scale = 1, panX = 0, panY = 0) {
  const baseScale = Math.max(targetWidth / sourceWidth, targetHeight / sourceHeight) * scale;
  const width = sourceWidth * baseScale;
  const height = sourceHeight * baseScale;
  return {
    x: (targetWidth - width) / 2 + panX,
    y: (targetHeight - height) / 2 + panY,
    width,
    height,
  };
}

function drawWrappedText(text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(" ").filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) {
      line = test;
    } else {
      lines.push(line);
      line = word;
    }
  }

  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((item, index) => ctx.fillText(item, x, y + index * lineHeight));
}

function drawPolygon(x, y, radius, sides, rotation) {
  ctx.beginPath();
  for (let i = 0; i < sides; i += 1) {
    const angle = rotation + (i / sides) * Math.PI * 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawGeneratedArt(tValue, colors, template) {
  const motion = Math.sin(tValue * Math.PI * 2);
  const energy = state.generated.energy;
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, colors.a);
  gradient.addColorStop(0.45 + motion * 0.08, colors.b);
  gradient.addColorStop(1, colors.c);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (template === "tunnel") {
    for (let i = 0; i < 18; i += 1) {
      const depth = (i + tValue * 18) % 18;
      const size = 70 + depth * 42;
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.24 - depth * 0.01})`;
      ctx.lineWidth = 5;
      ctx.strokeRect(360 - size / 2, 640 - size * 0.9, size, size * 1.8);
    }
  }

  state.generated.shapes.forEach((shape) => {
    const orbit = tValue * Math.PI * 2 * shape.speed * (0.5 + energy) + shape.phase;
    let x = shape.x + Math.cos(orbit) * 70 * energy;
    let y = shape.y + Math.sin(orbit * 0.78) * 120 * energy;
    let radius = shape.radius * (0.78 + Math.sin(orbit) * 0.1);

    if (template === "parallax") {
      x += Math.sin(tValue * Math.PI * 2 + shape.index) * shape.radius * 0.55;
    }
    if (template === "orbit") {
      x = 360 + Math.cos(orbit + shape.index) * (90 + shape.index * 11);
      y = 640 + Math.sin(orbit + shape.index) * (150 + shape.index * 14);
    }
    if (template === "vinyl") {
      const ring = 25 + shape.index * 12;
      x = 360 + Math.cos(orbit) * ring;
      y = 640 + Math.sin(orbit) * ring;
      radius *= 0.35;
    }
    if (template === "pulse") radius *= 0.82 + Math.sin(tValue * Math.PI * 4) * 0.22;

    ctx.save();
    ctx.globalCompositeOperation = shape.index % 3 === 0 ? "screen" : "source-over";
    ctx.fillStyle = shape.index % 2 === 0 ? `rgba(255,255,255,${shape.alpha})` : `${colors.b}55`;
    ctx.strokeStyle = `${colors.a}88`;
    ctx.lineWidth = 2;
    ctx.translate(x, y);
    ctx.rotate(orbit * shape.spin);
    drawPolygon(0, 0, radius, shape.sides, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  if (template === "vinyl") {
    ctx.beginPath();
    ctx.fillStyle = "rgba(0, 0, 0, 0.46)";
    ctx.arc(360, 640, 225, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    for (let i = 0; i < 7; i += 1) {
      ctx.moveTo(360 + 40 * i, 640);
      ctx.arc(360, 640, 46 + i * 27, 0, Math.PI * 2);
    }
    ctx.stroke();
  }

  if (template === "glitch" || template === "strobe") {
    const flashes = template === "strobe" ? 9 : 4;
    for (let i = 0; i < flashes; i += 1) {
      const y = (Math.sin(tValue * Math.PI * 2 * (i + 2)) * 0.5 + 0.5) * canvas.height;
      ctx.fillStyle = i % 2 === 0 ? `${colors.a}44` : `${colors.b}38`;
      ctx.fillRect(0, y, canvas.width, 9 + energy * 18);
    }
  }
}

function drawMedia(tValue, template) {
  if (!state.mediaEl) return false;

  const el = state.mediaEl;
  const sourceWidth = state.mediaKind === "video" ? el.videoWidth : el.naturalWidth;
  const sourceHeight = state.mediaKind === "video" ? el.videoHeight : el.naturalHeight;
  if (!sourceWidth || !sourceHeight) return false;

  let scale = 1.05;
  let panX = 0;
  let panY = 0;
  let rotation = 0;

  if (template === "zoom") scale = 1.03 + Math.sin(tValue * Math.PI) * 0.09;
  if (template === "drift") panX = Math.sin(tValue * Math.PI * 2) * 42;
  if (template === "wave") panY = Math.sin(tValue * Math.PI * 2) * 34;
  if (template === "pulse") scale = 1.04 + Math.sin(tValue * Math.PI * 4) * 0.025;
  if (template === "orbit") {
    panX = Math.cos(tValue * Math.PI * 2) * 34;
    panY = Math.sin(tValue * Math.PI * 2) * 42;
  }
  if (template === "parallax") {
    scale = 1.09;
    panX = Math.sin(tValue * Math.PI * 2) * 58;
  }
  if (template === "vinyl") rotation = tValue * Math.PI * 2;
  if (template === "tunnel") scale = 1.02 + tValue * 0.12;
  if (template === "strobe") scale = 1.04 + (Math.sin(tValue * Math.PI * 18) > 0 ? 0.03 : 0);

  const box = fitCover(sourceWidth, sourceHeight, canvas.width, canvas.height, scale, panX, panY);

  ctx.save();
  if (rotation) {
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rotation);
    ctx.drawImage(el, box.x - canvas.width / 2, box.y - canvas.height / 2, box.width, box.height);
  } else {
    ctx.drawImage(el, box.x, box.y, box.width, box.height);
  }
  ctx.restore();

  if (template === "glitch") {
    for (let i = 0; i < 5; i += 1) {
      const sliceY = Math.floor((Math.sin(tValue * 32 + i) * 0.5 + 0.5) * canvas.height);
      const offset = Math.sin(tValue * 80 + i) * 18;
      ctx.drawImage(canvas, 0, sliceY, canvas.width, 18, offset, sliceY, canvas.width, 18);
    }
  }

  return true;
}

function drawOverlays(tValue, colors) {
  const vignette = ctx.createRadialGradient(360, 560, 120, 360, 640, 760);
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignette.addColorStop(1, "rgba(0, 0, 0, 0.58)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.globalAlpha = Number(controls.grain.value) / 100;
  for (let y = 0; y < canvas.height; y += 9) {
    for (let x = 0; x < canvas.width; x += 9) {
      const shade = Math.random() > 0.5 ? 255 : 0;
      ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.10)`;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
  ctx.fillRect(0, 980, canvas.width, 300);

  if (controls.badge.checked) {
    ctx.save();
    ctx.translate(58, 82);
    ctx.rotate(-0.03 + Math.sin(tValue * Math.PI * 2) * 0.02);
    ctx.fillStyle = colors.a;
    ctx.beginPath();
    ctx.roundRect(0, 0, 176, 46, 23);
    ctx.fill();
    ctx.fillStyle = "#06130b";
    ctx.font = "800 22px Arial";
    ctx.fillText("CANVAS", 24, 31);
    ctx.restore();
  }

  if (controls.text.checked) {
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 18;
    ctx.font = "800 56px Arial";
    drawWrappedText(controls.track.value || "Track Title", 54, 1060, 612, 62, 2);
    ctx.font = "600 30px Arial";
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    drawWrappedText(controls.artist.value || "Artist Name", 56, 1190, 600, 36, 1);
    ctx.shadowBlur = 0;
  }
}

function render(now) {
  if (state.playing) {
    const duration = Number(controls.duration.value) * 1000;
    const tValue = ((now - state.startedAt) % duration) / duration;
    const colors = {
      a: controls.colorA.value,
      b: controls.colorB.value,
      c: controls.colorC.value,
    };

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const hasMedia = drawMedia(tValue, controls.template.value);
    if (!hasMedia) drawGeneratedArt(tValue, colors, controls.template.value);
    drawOverlays(tValue, colors);
  }

  requestAnimationFrame(render);
}

function updateReadouts() {
  const duration = Number(controls.duration.value);
  const grain = Number(controls.grain.value);
  controls.durationValue.textContent = `${duration} ${t("seconds")}`;
  controls.grainValue.textContent = `${grain}%`;

  const score = Math.max(35, Math.min(98, 100 - Math.abs(duration - 6) * 9 - grain * 0.35));
  controls.loopMeter.style.width = `${score}%`;
}

function clearMedia() {
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  state.objectUrl = null;
  state.mediaEl = null;
  state.mediaKind = null;
  controls.media.value = "";
  state.generated.active = true;
}

function loadMedia(file) {
  clearMedia();
  state.objectUrl = URL.createObjectURL(file);
  state.generated.active = false;

  if (file.type.startsWith("video/")) {
    const video = document.createElement("video");
    video.src = state.objectUrl;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.addEventListener("loadeddata", () => {
      video.play();
      controls.status.textContent = t("videoLoaded");
    });
    state.mediaEl = video;
    state.mediaKind = "video";
    return;
  }

  const image = new Image();
  image.onload = () => {
    controls.status.textContent = t("imageLoaded");
  };
  image.src = state.objectUrl;
  state.mediaEl = image;
  state.mediaKind = "image";
}

async function exportVideo() {
  controls.export.disabled = true;
  controls.export.textContent = t("busyExport");
  controls.status.textContent = t("recording");
  controls.download.classList.add("hidden");

  const stream = canvas.captureStream(30);
  const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : "video/webm";
  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size) chunks.push(event.data);
  };

  const duration = Number(controls.duration.value) * 1000;
  state.startedAt = performance.now();
  recorder.start();

  await new Promise((resolve) => setTimeout(resolve, duration));
  recorder.stop();
  await new Promise((resolve) => {
    recorder.onstop = resolve;
  });

  const blob = new Blob(chunks, { type: "video/webm" });
  const url = URL.createObjectURL(blob);
  controls.download.href = url;
  controls.download.classList.remove("hidden");
  controls.export.disabled = false;
  controls.export.textContent = t("exportButton");
  controls.status.textContent = t("videoReady");
}

controls.language.addEventListener("change", applyLanguage);

controls.media.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (file) loadMedia(file);
});

controls.generate.addEventListener("click", () => {
  clearMedia();
  controls.generate.disabled = true;
  controls.aiStatus.textContent = t("aiStatusGenerating");
  buildGeneratedScene(controls.prompt.value.trim());
  controls.status.textContent = t("aiReady");
  setTimeout(() => {
    controls.generate.disabled = false;
    controls.aiStatus.textContent = t("aiStatusReady");
  }, 350);
});

controls.clearMedia.addEventListener("click", () => {
  clearMedia();
  buildGeneratedScene(controls.prompt.value.trim());
  controls.status.textContent = t("mediaCleared");
});

for (const key of ["artist", "track", "template", "duration", "grain", "colorA", "colorB", "colorC", "text", "badge"]) {
  controls[key].addEventListener("input", updateReadouts);
  controls[key].addEventListener("change", updateReadouts);
}

controls.prompt.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    controls.generate.click();
  }
});

controls.play.addEventListener("click", () => {
  state.playing = !state.playing;
  controls.play.textContent = state.playing ? t("pauseButton") : t("playButton");
  controls.status.textContent = state.playing ? t("previewStatus") : t("pausedStatus");
  if (state.playing) state.startedAt = performance.now();
});

controls.export.addEventListener("click", exportVideo);

buildGeneratedScene("neon night canvas");
applyLanguage();
requestAnimationFrame(render);
