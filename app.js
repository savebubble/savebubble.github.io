/* =========================================================
   버블 채팅 — 화면 동작
   ========================================================= */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const CACHE_KEY = "bubble-settings-cache-v1";

  const DEFAULT_THEME = {
    accent: "#33609c",
    badge: "#3dbce2",
    uiBg: "#ffffff",
    uiText: "#111111",
    myBubbleBg: "#2e5c9c",
    myBubbleText: "#ffffff",
    otherBubbleBg: "#ffffff",
    otherBubbleText: "#111111",
    quoteBg: "#e4e9f3",
    quoteText: "#6f7480",
    chatBg: "#0f3b49",
    homeBg: "#e8e3f5",
    chatName: "#ffffff",
    homeName: "#1d1d1f",
  };

  const DEFAULT_ALPHA = {
    accent: 100,
    badge: 100,
    uiBg: 100,
    uiText: 100,
    myBubbleBg: 92,
    myBubbleText: 100,
    otherBubbleBg: 100,
    otherBubbleText: 100,
    quoteBg: 84,
    quoteText: 100,
    chatBg: 100,
    homeBg: 100,
    chatName: 100,
    homeName: 100,
  };

  const THEME_PRESETS = {
    default: {
      theme: { ...DEFAULT_THEME },
      effect: "none",
    },
    autumn: {
      theme: {
        accent: "#c45d35",
        badge: "#df7832",
        uiBg: "#fffcf7",
        uiText: "#2b1d14",
        myBubbleBg: "#b85530",
        myBubbleText: "#ffffff",
        otherBubbleBg: "#fffaf2",
        otherBubbleText: "#2b1d14",
        quoteBg: "#f2e4d3",
        quoteText: "#7a5c46",
        chatBg: "#3d2217",
        homeBg: "#f3e1cf",
        chatName: "#fff3e4",
        homeName: "#3b2316",
      },
      effect: "autumn",
    },
    winter: {
      theme: {
        accent: "#3d6da8",
        badge: "#5db7e8",
        uiBg: "#f9fcff",
        uiText: "#162233",
        myBubbleBg: "#365f96",
        myBubbleText: "#ffffff",
        otherBubbleBg: "#f8fbff",
        otherBubbleText: "#162233",
        quoteBg: "#dce7f5",
        quoteText: "#556880",
        chatBg: "#12263a",
        homeBg: "#dce9f8",
        chatName: "#eef6ff",
        homeName: "#162233",
      },
      effect: "snow",
    },
    sakura: {
      theme: {
        accent: "#d96b94",
        badge: "#f08ab0",
        uiBg: "#fffafc",
        uiText: "#2d1a22",
        myBubbleBg: "#d46a92",
        myBubbleText: "#ffffff",
        otherBubbleBg: "#ffffff",
        otherBubbleText: "#2d1a22",
        quoteBg: "#f7e3ec",
        quoteText: "#805a6a",
        chatBg: "#4a2538",
        homeBg: "#fae5ef",
        chatName: "#fff0f6",
        homeName: "#3b1f2c",
      },
      effect: "sakura",
    },
    night: {
      theme: {
        accent: "#5e8bff",
        badge: "#7aa2ff",
        uiBg: "#181b26",
        uiText: "#eef1f8",
        myBubbleBg: "#4468c7",
        myBubbleText: "#ffffff",
        otherBubbleBg: "#252938",
        otherBubbleText: "#eef1f8",
        quoteBg: "#32374a",
        quoteText: "#a9b2c8",
        chatBg: "#0d111d",
        homeBg: "#1a2035",
        chatName: "#e6ecff",
        homeName: "#f5f7ff",
      },
      effect: "snow",
    },
    mint: {
      theme: {
        accent: "#2d8f7e",
        badge: "#3fc4aa",
        uiBg: "#f8fdfb",
        uiText: "#152622",
        myBubbleBg: "#2a8475",
        myBubbleText: "#ffffff",
        otherBubbleBg: "#ffffff",
        otherBubbleText: "#152622",
        quoteBg: "#ddf0eb",
        quoteText: "#4f7068",
        chatBg: "#143d36",
        homeBg: "#dcf2ec",
        chatName: "#ebfff9",
        homeName: "#152622",
      },
      effect: "none",
    },
  };

  const el = {
    home: $("#screen-home"),
    chat: $("#screen-chat"),
    messages: $("#messages"),
    input: $("#chat-input"),
    composer: $("#composer"),
    send: $("#btn-send"),
    attach: $("#btn-attach"),
    attachInput: $("#attach-input"),
    menu: $("#menu"),
    menuBtn: $("#btn-menu"),
    searchInput: $("#search-input"),
    searchNav: $("#search-nav"),
    searchCount: $("#search-count"),
    searchUp: $("#btn-search-up"),
    searchDown: $("#btn-search-down"),
    replyBar: $("#reply-bar"),
    replyQuote: $("#reply-bar-quote"),
    loginModal: $("#login-modal"),
    loginForm: $("#login-form"),
    loginPw: $("#login-password"),
    loginErr: $("#login-error"),
    loginBtn: $("#btn-login"),
    sheetModal: $("#sheet-modal"),
    sheetImage: $("#sheet-image"),
    sheetText: $("#sheet-text"),
    viewerModal: $("#viewer-modal"),
    viewerImage: $("#viewer-image"),
    sheetActions: $("#sheet-actions"),
    settingsModal: $("#settings-modal"),
    cropModal: $("#crop-modal"),
    homeNote: $("#home-note"),
    homeNoteText: $("#home-note-text"),
    setNote: $("#set-note"),
    setEmptyText: $("#set-empty-text"),
    setNickname: $("#set-nickname"),
    setBubble: $("#set-bubble"),
    setFontSize: $("#set-font-size"),
    valFontSize: $("#val-font-size"),
    setUiScale: $("#set-ui-scale"),
    valUiScale: $("#val-ui-scale"),
    setHomeProfileScale: $("#set-home-profile-scale"),
    valHomeProfileScale: $("#val-home-profile-scale"),
    setHomeNameScale: $("#set-home-name-scale"),
    valHomeNameScale: $("#val-home-name-scale"),
    setHomeNoteScale: $("#set-home-note-scale"),
    valHomeNoteScale: $("#val-home-note-scale"),
    setHomeBtnScale: $("#set-home-btn-scale"),
    valHomeBtnScale: $("#val-home-btn-scale"),
    setChatAvatarScale: $("#set-chat-avatar-scale"),
    valChatAvatarScale: $("#val-chat-avatar-scale"),
    metaThemeColor: $("#meta-theme-color"),
    toast: $("#toast"),
  };

  const state = {
    store: null,
    loaded: false,
    settingsReady: false,
    loadingSlow: false,
    loadError: "",
    messages: [],
    remote: {},
    isArtist: false,
    replyTarget: null,
    search: { active: false, query: "", marks: [], index: -1 },
    scrollOnNextRender: true,
    sending: false,
    lastFanSend: 0,
    previewDraft: null,
  };

  /* ---------------- 색상 계산 유틸 ---------------- */
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const normalizeHex = (v, fallback) =>
    typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim().toLowerCase() : fallback;

  function hexToRgb(hex) {
    const clean = normalizeHex(hex, "#000000").slice(1);
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function rgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function shadeHex(hex, percent) {
    const { r, g, b } = hexToRgb(hex);
    const t = percent >= 0 ? 255 : 0;
    const p = Math.abs(percent) / 100;
    const mix = (c) => Math.round(c + (t - c) * p).toString(16).padStart(2, "0");
    return `#${mix(r)}${mix(g)}${mix(b)}`;
  }

  function isDarkHex(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 135;
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    const s = max === 0 ? 0 : d / max;
    return { h: Math.round(h) % 360, s, v: max };
  }

  function hsvToHex(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    const toHex = (n) => Math.round((n + m) * 255).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function parseFlexibleHex(str) {
    const s = String(str || "").trim().replace(/^#/, "");
    if (/^[0-9a-f]{6}$/i.test(s)) return `#${s.toLowerCase()}`;
    if (/^[0-9a-f]{3}$/i.test(s)) {
      return `#${s[0]}${s[0]}${s[1]}${s[1]}${s[2]}${s[2]}`.toLowerCase();
    }
    return null;
  }

  const TARGET_LABELS = {
    myBubbleBg: "내 말풍선",
    myBubbleText: "내 글자",
    otherBubbleBg: "상대 말풍선",
    otherBubbleText: "상대 글자",
    chatBg: "채팅 배경",
    homeBg: "프로필 배경",
    uiBg: "UI 배경",
    uiText: "UI 글자",
    accent: "포인트 색",
    badge: "배지·하트",
    quoteBg: "답장 카드",
    quoteText: "답장 글자",
    chatName: "채팅 닉네임",
    homeName: "프로필 닉네임",
  };

  const PALETTE_SWATCHES = [
    "#ffffff", "#fffaf2", "#f4effa", "#e4e9f3", "#d5d8e0", "#8b8f98", "#252938", "#111111",
    "#ffd6e7", "#f7a1c4", "#d96b94", "#e05a47", "#c45d35", "#e89242", "#f2c14e", "#f7e6a3",
    "#dff3e4", "#7ecfa6", "#2d8f7e", "#0f3b49", "#d6ecff", "#5db7e8", "#33609c", "#12263a",
    "#e8e3f5", "#b89df2", "#7a5af8", "#4a2538", "#3d2217", "#6b3e26", "#181b26", "#0d111d",
  ];

  /* ---------------- 로컬 캐시 (첫 화면 고양이 깜빡임 제거) ---------------- */
  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(all) {
    if (!all || typeof all !== "object") return;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(all));
      return;
    } catch (e) {
      // 큰 배경 사진이 용량 한도를 넘기면 핵심 항목(프로필·닉네임·테마·상태메시지)만 우선 캐시
    }
    try {
      const slim = {};
      for (const k of ["main", "note", "bubble", "profile"]) {
        if (all[k]) slim[k] = all[k];
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(slim));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  /* ---------------- 설정값 ---------------- */
  const imageOf = (docData) => {
    const d = docData && docData.data;
    return typeof d === "string" && d.startsWith("data:image/") ? d : "";
  };
  const mainSettings = () => state.remote.main || {};

  function getTheme(override) {
    const saved = (mainSettings().theme && typeof mainSettings().theme === "object") ? mainSettings().theme : {};
    const merged = { ...DEFAULT_THEME, ...saved, ...(override || {}) };
    const out = {};
    for (const k of Object.keys(DEFAULT_THEME)) {
      out[k] = normalizeHex(merged[k], DEFAULT_THEME[k]);
    }
    return out;
  }

  function getThemeAlpha(override) {
    const saved = (mainSettings().themeAlpha && typeof mainSettings().themeAlpha === "object") ? mainSettings().themeAlpha : {};
    const merged = { ...DEFAULT_ALPHA, ...saved, ...(override || {}) };
    const out = {};
    for (const k of Object.keys(DEFAULT_ALPHA)) {
      const n = Number(merged[k]);
      out[k] = Number.isFinite(n) ? clamp(Math.round(n), 0, 100) : DEFAULT_ALPHA[k];
    }
    return out;
  }

  function getFontSize(override) {
    const raw = override != null ? override : mainSettings().fontSize;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 12, 24) : 17;
  }

  function getUiScale(override) {
    const raw = override != null ? override : mainSettings().uiScale;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 70, 115) : 100;
  }

  function getHomeProfileScale(override) {
    const raw = override != null ? override : mainSettings().homeProfileScale;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 40, 130) : 100;
  }

  function getHomeNameScale(override) {
    const raw = override != null ? override : mainSettings().homeNameScale;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 60, 160) : 100;
  }

  function getHomeNoteScale(override) {
    const raw = override != null ? override : mainSettings().homeNoteScale;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 60, 160) : 100;
  }

  function getHomeBtnScale(override) {
    const raw = override != null ? override : mainSettings().homeBtnScale;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 60, 150) : 100;
  }

  function getChatAvatarScale(override) {
    const raw = override != null ? override : mainSettings().chatAvatarScale;
    const n = Number(raw);
    return Number.isFinite(n) ? clamp(n, 50, 130) : 85;
  }

  function setting(key) {
    const r = state.remote;
    switch (key) {
      case "nickname": return mainSettings().nickname || config.nickname || "아티스트";
      case "emptyText": {
        const t = mainSettings().emptyText;
        return typeof t === "string" && t.trim() ? t.trim() : "아직 메시지가 없어요.\n첫 메시지를 보내 보세요 🫧";
      }
      case "effect": return mainSettings().effect || "none";
      case "note": return (r.note && typeof r.note.text === "string" && r.note.text.trim()) || "";
      case "profile": return imageOf(r.profile) || config.profileImage || "assets/profile.svg";
      case "homeBg": return imageOf(r.homeBg) || config.homeBackground || "";
      case "chatBg": return imageOf(r.chatBg) || config.chatBackground || "";
      default: return "";
    }
  }

  function applyAppearance(draft) {
    const root = document.documentElement.style;
    const theme = getTheme(draft && draft.theme);
    const alpha = getThemeAlpha(draft && draft.themeAlpha);
    const a = (k) => +(alpha[k] / 100).toFixed(3);
    const fontSize = getFontSize(draft && draft.fontSize);
    const uiScale = getUiScale(draft && draft.uiScale);
    const homeProfileScale = getHomeProfileScale(draft && draft.homeProfileScale);
    const homeNameScale = getHomeNameScale(draft && draft.homeNameScale);
    const homeNoteScale = getHomeNoteScale(draft && draft.homeNoteScale);
    const homeBtnScale = getHomeBtnScale(draft && draft.homeBtnScale);
    const chatAvatarScale = getChatAvatarScale(draft && draft.chatAvatarScale);
    const profileRatio = homeProfileScale / 100;
    const homeUiRatio = clamp(0.45 + 0.55 * profileRatio, 0.65, 1.3);
    const darkUi = isDarkHex(theme.uiBg);
    const darkHome = isDarkHex(theme.homeBg);
    const darkQuote = isDarkHex(theme.quoteBg);

    root.setProperty("--ui-scale", String(uiScale / 100));
    root.setProperty("--chat-font-size", `${fontSize}px`);
    root.setProperty("--font-scale", (fontSize / 17).toFixed(4));
    root.setProperty("--home-profile-scale", String(profileRatio));
    root.setProperty("--home-ui-scale", homeUiRatio.toFixed(4));
    root.setProperty("--home-name-scale", String(homeNameScale / 100));
    root.setProperty("--home-note-scale", String(homeNoteScale / 100));
    root.setProperty("--home-btn-scale", String(homeBtnScale / 100));
    root.setProperty("--chat-avatar-scale", String(chatAvatarScale / 100));
    root.setProperty("--home-name-color", rgba(theme.homeName, a("homeName")));
    root.setProperty(
      "--home-name-shadow",
      isDarkHex(theme.homeName) ? "0 1px 8px rgba(255, 255, 255, .65)" : "0 1px 10px rgba(0, 0, 0, .48)"
    );
    root.setProperty("--chat-name-color", rgba(theme.chatName, a("chatName")));
    root.setProperty(
      "--chat-name-shadow",
      isDarkHex(theme.chatName) ? "0 1px 4px rgba(255, 255, 255, .55)" : "0 1px 3px rgba(0, 0, 0, .4)"
    );

    root.setProperty("--accent", rgba(theme.accent, a("accent")));
    root.setProperty("--my-bubble-bg", rgba(theme.myBubbleBg, a("myBubbleBg")));
    root.setProperty("--my-bubble-text", rgba(theme.myBubbleText, a("myBubbleText")));
    root.setProperty("--other-bubble-bg", rgba(theme.otherBubbleBg, a("otherBubbleBg")));
    root.setProperty("--other-bubble-text", rgba(theme.otherBubbleText, a("otherBubbleText")));
    root.setProperty("--quote-bg", rgba(theme.quoteBg, a("quoteBg")));
    root.setProperty("--quote-title", darkQuote ? "#f2f4f8" : "#222222");
    root.setProperty("--quote-text", rgba(theme.quoteText, a("quoteText")));

    root.setProperty("--ui-bg", rgba(theme.uiBg, a("uiBg")));
    root.setProperty("--ui-text", rgba(theme.uiText, a("uiText")));
    root.setProperty("--ui-footer-bg", rgba(darkUi ? shadeHex(theme.uiBg, 6) : shadeHex(theme.uiBg, -4), +(a("uiBg") * 0.97).toFixed(3)));
    root.setProperty("--ui-input-bg", rgba(darkUi ? shadeHex(theme.uiBg, 10) : theme.uiBg, Math.max(0.25, a("uiBg"))));
    root.setProperty("--ui-input-border", rgba(darkUi ? shadeHex(theme.uiBg, 18) : shadeHex(theme.uiBg, -12), Math.max(0.3, a("uiBg"))));
    root.setProperty("--ui-search-bg", rgba(darkUi ? shadeHex(theme.uiBg, 12) : shadeHex(theme.uiBg, -6), Math.max(0.35, a("uiBg"))));
    root.setProperty("--ui-muted", darkUi ? "#9aa0b0" : "#8b8f98");

    root.setProperty("--chat-bg-1", rgba(shadeHex(theme.chatBg, 12), a("chatBg")));
    root.setProperty("--chat-bg-2", rgba(theme.chatBg, a("chatBg")));
    root.setProperty("--chat-bg-3", rgba(shadeHex(theme.chatBg, -22), a("chatBg")));

    root.setProperty("--home-bg-1", rgba(shadeHex(theme.homeBg, 14), a("homeBg")));
    root.setProperty("--home-bg-2", rgba(theme.homeBg, a("homeBg")));
    root.setProperty("--home-bg-3", rgba(shadeHex(theme.homeBg, -12), a("homeBg")));
    root.setProperty("--home-glow-1", rgba(shadeHex(theme.homeBg, darkHome ? 24 : 38), +((darkHome ? 0.25 : 0.72) * a("homeBg")).toFixed(3)));
    root.setProperty("--home-glow-2", rgba(shadeHex(theme.badge, darkHome ? -10 : 55), +((darkHome ? 0.22 : 0.45) * a("homeBg")).toFixed(3)));
    root.setProperty("--home-glow-3", rgba(shadeHex(theme.accent, darkHome ? 5 : 65), +((darkHome ? 0.22 : 0.35) * a("homeBg")).toFixed(3)));

    root.setProperty("--badge-1", rgba(shadeHex(theme.badge, 14), a("badge")));
    root.setProperty("--badge-2", rgba(shadeHex(theme.badge, -14), a("badge")));
    root.setProperty("--heart-1", shadeHex(theme.badge, 62));
    root.setProperty("--heart-2", shadeHex(theme.badge, 28));
    root.setProperty("--heart-3", theme.badge);

    document.body.classList.toggle("is-dark-home", darkHome && !setting("homeBg"));
    if (el.metaThemeColor) el.metaThemeColor.setAttribute("content", theme.uiBg);

    requestAnimationFrame(() => Effects.resize());
  }

  function setBackground(node, url) {
    node.style.backgroundImage = url ? `url("${String(url).replace(/"/g, "%22")}")` : "";
    node.classList.toggle("has-image", !!url);
  }

  function finishBoot() {
    state.settingsReady = true;
    document.body.classList.remove("is-booting");
  }

  function applySettings() {
    applyAppearance(state.previewDraft);
    const nick = setting("nickname");
    $$(".js-nickname").forEach((n) => { n.textContent = nick; });
    $$(".js-bubble-label").forEach((n) => { n.textContent = config.bubbleLabel || "bubble"; });

    // 설정을 불러오기 전에는 기본 고양이 사진을 넣지 않음 (깜빡임 방지)
    if (state.settingsReady) {
      const avatarSrc = setting("profile");
      $$(".js-avatar").forEach((img) => {
        if (img.getAttribute("src") !== avatarSrc) img.src = avatarSrc;
      });
    }

    setBackground($(".js-home-bg"), setting("homeBg"));
    setBackground($(".js-chat-bg"), setting("chatBg"));
    const eff = (state.previewDraft && state.previewDraft.effect) || setting("effect");
    Effects.set(eff);
    if (typeof Bgm !== "undefined") Bgm.apply();
    renderNote();
    renderBubble();
    renderMessages();
  }

  /* 상태메시지 말풍선: 팬에게는 내용이 있을 때만, 아티스트에게는 비어 있어도 '+ 상태메시지' 로 보여요 */
  function renderNote() {
    const text = setting("note");
    const showPlaceholder = !text && state.isArtist;
    el.homeNote.hidden = !text && !showPlaceholder;
    el.homeNote.classList.toggle("is-empty", showPlaceholder);
    el.homeNoteText.textContent = text || "+ 상태메시지";
    if (state.isArtist) {
      el.homeNote.setAttribute("role", "button");
      el.homeNote.tabIndex = 0;
      el.homeNote.setAttribute("aria-label", "상태메시지 바꾸기");
    } else {
      el.homeNote.removeAttribute("role");
      el.homeNote.removeAttribute("tabindex");
      el.homeNote.removeAttribute("aria-label");
    }
  }

  /* ---------------- 버블 숫자 (매일 자정 KST +1) ---------------- */
  const DAY = 86400000;
  const KST_OFFSET = 9 * 3600000; // 한국은 서머타임이 없어서 항상 +9시간
  const kstDay = (ms) => Math.floor((ms + KST_OFFSET) / DAY);
  const todayKst = () => new Date(Date.now() + KST_OFFSET).toISOString().slice(0, 10);

  function parseDay(str) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(str || "").trim());
    return m ? Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / DAY) : null;
  }

  function bubbleCount() {
    const saved = state.remote.bubble;
    let count, day;
    if (saved && Number.isFinite(Number(saved.count)) && parseDay(saved.date) !== null) {
      count = Number(saved.count);
      day = parseDay(saved.date);
    } else {
      const c = config.bubble || {};
      count = Number(c.startCount) || 0;
      day = parseDay(c.startDate);
      if (day === null) day = kstDay(Date.now());
    }
    return count + Math.max(0, kstDay(Date.now()) - day);
  }

  function renderBubble() {
    const n = bubbleCount().toLocaleString("ko-KR");
    $$(".js-bubble-count").forEach((node) => { node.textContent = n; });
  }

  let bubbleTimer = 0;
  function scheduleBubble() {
    clearTimeout(bubbleTimer);
    renderBubble();
    const msUntilMidnight = DAY - ((Date.now() + KST_OFFSET) % DAY);
    bubbleTimer = setTimeout(scheduleBubble, msUntilMidnight + 1000);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) scheduleBubble(); });

  /* ---------------- 메시지 그리기 ---------------- */
  function make(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function buildMessage(m, prev) {
    const fromArtist = m.sender === "artist";
    const right = state.isArtist ? fromArtist : !fromArtist;
    const row = make("div", "msg " + (right ? "is-right" : "is-left"));
    row.dataset.id = m.id;

    const body = make("div", "msg-body");
    const withAvatar = !state.isArtist && fromArtist;
    if (withAvatar) {
      const continued = prev && prev.sender === "artist";
      row.classList.add("has-avatar");
      if (continued) row.classList.add("is-cont");
      const av = make("div", "msg-avatar");
      const img = make("img");
      if (state.settingsReady) img.src = setting("profile");
      img.alt = "";
      av.appendChild(img);
      row.appendChild(av);
      if (!continued) body.appendChild(make("div", "msg-name", setting("nickname")));
    }

    if (m.type === "image") {
      if (typeof m.image === "string" && m.image.startsWith("data:image/")) {
        const img = make("img", "msg-image");
        img.src = m.image;
        img.alt = "사진";
        img.loading = "lazy";
        img.dataset.tap = "1";
        body.appendChild(img);
      }
    } else {
      if (m.type === "reply" && m.replyTo) {
        const card = make("div", "quote-card");
        card.dataset.tap = "1";
        const title = make("div", "quote-title");
        title.appendChild(make("b", null, setting("nickname")));
        title.appendChild(document.createTextNode("의 답장"));
        card.appendChild(title);
        card.appendChild(make("div", "quote-text", m.replyTo.text || ""));
        body.appendChild(card);
      }
      const bubble = make("div", "bubble " + (right ? "bubble-blue" : "bubble-white"), m.text || "");
      bubble.dataset.search = "1";
      bubble.dataset.tap = "1";
      body.appendChild(bubble);
    }

    if (state.replyTarget && state.replyTarget.id === m.id) {
      const target = body.querySelector(".bubble, .msg-image");
      if (target) target.classList.add("is-reply-target");
    }

    row.appendChild(body);
    return row;
  }

  function renderMessages() {
    const box = el.messages;
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 150;
    box.textContent = "";

    if (state.loadError) {
      box.appendChild(make("p", "empty-state", state.loadError));
      return;
    }
    if (!state.loaded) {
      if (state.loadingSlow) {
        box.appendChild(make("p", "empty-state", "메시지를 불러오는 중이에요…\n오래 걸리면 config.js 의 Firebase 설정을 확인해 주세요."));
      }
      return;
    }
    if (!state.messages.length) {
      box.appendChild(make("p", "empty-state", setting("emptyText")));
      return;
    }

    const frag = document.createDocumentFragment();
    let prev = null;
    for (const m of state.messages) {
      frag.appendChild(buildMessage(m, prev));
      prev = m;
    }
    box.appendChild(frag);

    if (state.search.active && state.search.query) {
      applySearch(false);
    } else if (state.scrollOnNextRender || nearBottom) {
      scrollToBottom();
    }
    state.scrollOnNextRender = false;
  }

  function scrollToBottom() {
    requestAnimationFrame(() => { el.messages.scrollTop = el.messages.scrollHeight; });
  }

  /* ---------------- 보내기 ---------------- */
  function autosize() {
    el.input.style.height = "auto";
    el.input.style.height = Math.min(el.input.scrollHeight, 120) + "px";
  }

  async function send() {
    const text = el.input.value.trim();
    if (!text || state.sending || !state.store) return;
    if (!state.isArtist && Date.now() - state.lastFanSend < 1500) {
      toast("조금만 천천히 보내 주세요 🫧");
      return;
    }

    const target = state.isArtist ? state.replyTarget : null;
    state.sending = true;
    el.send.disabled = true;
    el.input.value = "";
    autosize();
    clearReply();
    state.scrollOnNextRender = true;

    try {
      if (state.isArtist) {
        await state.store.sendArtist(
          target
            ? { type: "reply", text, replyTo: { id: target.id, text: target.text } }
            : { type: "text", text }
        );
      } else {
        await state.store.sendFan(text);
        state.lastFanSend = Date.now();
      }
    } catch (err) {
      console.error(err);
      el.input.value = text;
      autosize();
      if (target) setReply(target);
      toast("전송에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      state.sending = false;
      el.send.disabled = false;
    }
  }

  const FAN_IMAGE_MAX = 290000;
  const ARTIST_IMAGE_MAX = 900000;

  async function sendImage(file) {
    if (!file || !state.store) return;
    if (!state.isArtist && Date.now() - state.lastFanSend < 1500) {
      toast("조금만 천천히 보내 주세요 🫧");
      return;
    }
    let image;
    try {
      toast("사진을 준비하는 중…", 10000);
      image = state.isArtist
        ? await compressImage(file, 1280, ARTIST_IMAGE_MAX)
        : await compressImage(file, 1080, FAN_IMAGE_MAX);
      el.toast.hidden = true;
    } catch (err) {
      console.error(err);
      toast(err.message || "사진을 열 수 없어요.");
      return;
    }
    const note = state.isArtist ? "이 사진을 보낼까요?" : "이 사진을 보낼까요?\n보낸 뒤에는 지울 수 없어요.";
    openSheet(note, [
      { label: "취소" },
      { label: "보내기", bold: true, onClick: () => uploadImage(image) },
    ], image);
  }

  async function uploadImage(image) {
    try {
      toast("사진을 보내는 중…", 15000);
      state.scrollOnNextRender = true;
      if (state.isArtist) {
        await state.store.sendArtist({ type: "image", image });
      } else {
        await state.store.sendFanImage(image);
        state.lastFanSend = Date.now();
      }
      toast("사진을 보냈어요");
    } catch (err) {
      console.error(err);
      toast(err.message && err.message.includes("저장 공간") ? err.message : "사진을 보내지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  }

  function openViewer(src) {
    if (typeof src !== "string" || !src.startsWith("data:image/")) return;
    el.viewerImage.src = src;
    openModal(el.viewerModal);
  }

  function loadImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("사진을 열 수 없어요.")); };
      img.src = url;
    });
  }

  async function compressImage(file, maxSide, maxChars = 900000) {
    if (!/^image\//.test(file.type)) throw new Error("사진 파일만 올릴 수 있어요.");
    const img = await loadImage(file);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    let side = maxSide;
    let quality = 0.82;
    let url = "";
    for (let i = 0; i < 10; i++) {
      const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      url = canvas.toDataURL("image/jpeg", quality);
      if (url.length <= maxChars) return url;
      quality = Math.max(0.5, quality - 0.08);
      side = Math.round(side * 0.85);
    }
    throw new Error("사진이 너무 커요. 다른 사진을 골라 주세요.");
  }

  /* ---------------- 아티스트: 답장 / 삭제 ---------------- */
  const quoteOf = (m) => (m.type === "image" ? "📷 사진" : m.text || "");

  function setReply(target) {
    const text = target.type ? quoteOf(target) : target.text;
    state.replyTarget = { id: target.id, text };
    el.replyQuote.textContent = text;
    el.replyBar.hidden = false;
    $$(".is-reply-target").forEach((n) => n.classList.remove("is-reply-target"));
    const node = el.messages.querySelector(
      `.msg[data-id="${CSS.escape(target.id)}"] .bubble, .msg[data-id="${CSS.escape(target.id)}"] .msg-image`
    );
    if (node) node.classList.add("is-reply-target");
    el.input.focus();
  }

  function clearReply() {
    state.replyTarget = null;
    el.replyBar.hidden = true;
    $$(".is-reply-target").forEach((n) => n.classList.remove("is-reply-target"));
  }

  function confirmDelete(m) {
    openSheet("이 메시지를 삭제할까요?\n모든 사람에게서 사라져요.", [
      { label: "취소" },
      {
        label: "삭제하기",
        danger: true,
        bold: true,
        onClick: async () => {
          try {
            await state.store.deleteMessage(m.id);
            if (state.replyTarget && state.replyTarget.id === m.id) clearReply();
            toast("삭제했어요");
          } catch (err) {
            console.error(err);
            toast("삭제하지 못했어요.");
          }
        },
      },
    ]);
  }

  function onMessageTap(m) {
    if (!state.isArtist) {
      if (m.type === "image") openViewer(m.image);
      return;
    }
    const isImage = m.type === "image";
    const view = { label: "크게 보기", onClick: () => openViewer(m.image) };
    if (m.sender === "fan") {
      openSheet(isImage ? "이 사진에 답장할까요? 😆" : "이 메시지에 답장할까요? 😆", [
        { label: "답장하기", bold: true, onClick: () => setReply(m) },
        ...(isImage ? [view] : []),
        { label: "삭제하기", danger: true, onClick: () => confirmDelete(m) },
        { label: "취소" },
      ]);
    } else if (isImage) {
      openSheet("사진", [view, { label: "삭제하기", danger: true, onClick: () => confirmDelete(m) }, { label: "취소" }]);
    } else {
      confirmDelete(m);
    }
  }

  /* ---------------- 검색 ---------------- */
  function openSearch() {
    closeMenu();
    state.search.active = true;
    el.chat.classList.add("is-searching");
    el.searchInput.value = "";
    state.search.query = "";
    el.searchInput.focus();
  }

  function closeSearch() {
    state.search.active = false;
    state.search.query = "";
    el.searchInput.value = "";
    el.chat.classList.remove("is-searching");
    clearHighlights();
    el.searchNav.hidden = true;
    scrollToBottom();
  }

  function clearHighlights() {
    el.messages.querySelectorAll("[data-search]").forEach((node) => {
      if (node.querySelector("mark")) node.textContent = node.textContent;
    });
    state.search.marks = [];
  }

  function applySearch(jumpToNewest) {
    clearHighlights();
    const q = state.search.query;
    if (!q) {
      el.searchNav.hidden = true;
      return;
    }
    const qLower = q.toLowerCase();
    const marks = [];
    el.messages.querySelectorAll("[data-search]").forEach((node) => {
      const text = node.textContent;
      const lower = text.toLowerCase();
      const hay = lower.length === text.length ? lower : text;
      const needle = lower.length === text.length ? qLower : q;
      if (!hay.includes(needle)) return;
      node.textContent = "";
      let from = 0;
      let idx;
      while ((idx = hay.indexOf(needle, from)) !== -1) {
        node.append(text.slice(from, idx));
        const mark = make("mark", null, text.slice(idx, idx + needle.length));
        node.append(mark);
        marks.push(mark);
        from = idx + needle.length;
      }
      node.append(text.slice(from));
    });

    state.search.marks = marks;
    el.searchNav.hidden = false;
    if (!marks.length) {
      state.search.index = -1;
      el.searchCount.textContent = "0 / 0";
      el.searchUp.disabled = true;
      el.searchDown.disabled = true;
      return;
    }
    if (jumpToNewest || state.search.index < 0) state.search.index = marks.length - 1;
    state.search.index = Math.min(state.search.index, marks.length - 1);
    focusMatch();
  }

  function focusMatch() {
    const { marks, index } = state.search;
    marks.forEach((mk, i) => mk.classList.toggle("is-current", i === index));
    const current = marks[index];
    if (current) current.scrollIntoView({ block: "center", behavior: "smooth" });
    el.searchCount.textContent = `${index + 1} / ${marks.length}`;
    el.searchUp.disabled = index <= 0;
    el.searchDown.disabled = index >= marks.length - 1;
  }

  function moveMatch(step) {
    const { marks, index } = state.search;
    const next = index + step;
    if (next < 0 || next >= marks.length) return;
    state.search.index = next;
    focusMatch();
  }

  /* ---------------- 메뉴 / 모달 / 토스트 ---------------- */
  function toggleMenu(force) {
    const open = typeof force === "boolean" ? force : el.menu.hidden;
    el.menu.hidden = !open;
    el.menuBtn.setAttribute("aria-expanded", String(open));
  }
  const closeMenu = () => toggleMenu(false);

  let lastFocus = null;
  function openModal(modal) {
    lastFocus = document.activeElement;
    modal.hidden = false;
  }
  function closeModal(modal) {
    modal.hidden = true;
    if (modal === el.cropModal && typeof ImageCropper !== "undefined") {
      ImageCropper.onClosed();
    }
    if (modal === el.settingsModal && state.previewDraft) {
      state.previewDraft = null;
      applySettings();
    }
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  const allModals = () => [el.loginModal, el.sheetModal, el.settingsModal, el.viewerModal, el.cropModal].filter(Boolean);
  const openModals = () => allModals().filter((m) => !m.hidden);

  /* ---------------- 공용 사진 크기·위치 편집기 (크롭 / 확대·축소 / 드래그) ---------------- */
  const ImageCropper = (function () {
    const modal = $("#crop-modal");
    const titleEl = $("#crop-title");
    const stage = $("#crop-stage");
    const canvas = $("#crop-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const zoomSlider = $("#crop-zoom");
    const zoomVal = $("#val-crop-zoom");
    const zoomInBtn = $("#btn-crop-in");
    const zoomOutBtn = $("#btn-crop-out");
    const resetBtn = $("#btn-crop-reset");
    const applyBtn = $("#btn-crop-apply");

    let img = null;
    let opts = null;
    let resolver = null;
    let stageW = 340;
    let stageH = 310;
    let cropX = 0, cropY = 0, cropW = 240, cropH = 240;
    let baseScale = 1;
    let zoom = 1;
    let ox = 0;
    let oy = 0;

    const pointers = new Map();
    let dragStart = null;
    let pinchStart = null;

    function computeMetrics() {
      const rect = stage.getBoundingClientRect();
      stageW = Math.max(200, rect.width || 340);
      stageH = Math.max(200, rect.height || 310);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = 18;
      const maxW = stageW - pad * 2;
      const maxH = stageH - pad * 2;
      const aspect = opts.aspect || 1;
      if (maxW / maxH > aspect) {
        cropH = maxH;
        cropW = cropH * aspect;
      } else {
        cropW = maxW;
        cropH = cropW / aspect;
      }
      cropX = (stageW - cropW) / 2;
      cropY = (stageH - cropH) / 2;

      baseScale = Math.max(cropW / img.naturalWidth, cropH / img.naturalHeight);
    }

    function clampOffset() {
      if (!img) return;
      const scale = baseScale * zoom;
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const maxOx = Math.abs(drawW - cropW) / 2;
      const maxOy = Math.abs(drawH - cropH) / 2;
      ox = clamp(ox, -maxOx, maxOx);
      oy = clamp(oy, -maxOy, maxOy);
    }

    function draw() {
      if (!ctx || !img) return;
      clampOffset();
      const cx = stageW / 2;
      const cy = stageH / 2;
      const scale = baseScale * zoom;
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;

      ctx.clearRect(0, 0, stageW, stageH);
      ctx.fillStyle = "#14161f";
      ctx.fillRect(0, 0, stageW, stageH);

      // 축소(< 100%)해서 여백이 생길 때는 원본 사진을 은은하게 블러 배경으로 채움
      if (zoom < 0.999) {
        ctx.save();
        ctx.beginPath();
        if (opts.shape === "circle" || opts.shape === "vinyl") {
          ctx.arc(cx, cy, cropW / 2, 0, Math.PI * 2);
        } else {
          ctx.rect(cropX, cropY, cropW, cropH);
        }
        ctx.clip();
        ctx.filter = "blur(18px) brightness(0.75)";
        const bw = img.naturalWidth * baseScale * 1.1;
        const bh = img.naturalHeight * baseScale * 1.1;
        ctx.drawImage(img, cx - bw / 2, cy - bh / 2, bw, bh);
        ctx.restore();
      }

      // 실제 사진 그리기
      ctx.drawImage(img, cx + ox - drawW / 2, cy + oy - drawH / 2, drawW, drawH);

      // 크롭 영역 바깥 어둡게 마스킹
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, stageW, stageH);
      if (opts.shape === "circle" || opts.shape === "vinyl") {
        ctx.moveTo(cx + cropW / 2, cy);
        ctx.arc(cx, cy, cropW / 2, 0, Math.PI * 2, true);
      } else {
        ctx.rect(cropX, cropY, cropW, cropH);
      }
      ctx.fillStyle = "rgba(10, 12, 20, 0.62)";
      ctx.fill("evenodd");
      ctx.restore();

      // 크롭 가이드 테두리 & 3분할 격자
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = 2;
      if (opts.shape === "circle" || opts.shape === "vinyl") {
        ctx.beginPath();
        ctx.arc(cx, cy, cropW / 2, 0, Math.PI * 2);
        ctx.stroke();

        // 중앙 십자 약한 가이드
        ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - cropW / 2, cy);
        ctx.lineTo(cx + cropW / 2, cy);
        ctx.moveTo(cx, cy - cropH / 2);
        ctx.lineTo(cx, cy + cropH / 2);
        ctx.stroke();

        if (opts.shape === "vinyl") {
          ctx.beginPath();
          ctx.arc(cx, cy, cropW * 0.14, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.fill();
          ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      } else {
        ctx.strokeRect(cropX, cropY, cropW, cropH);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.26)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 1; i <= 2; i++) {
          const gx = cropX + (cropW * i) / 3;
          const gy = cropY + (cropH * i) / 3;
          ctx.moveTo(gx, cropY);
          ctx.lineTo(gx, cropY + cropH);
          ctx.moveTo(cropX, gy);
          ctx.lineTo(cropX + cropW, gy);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    function setZoom(nextZoom) {
      zoom = clamp(nextZoom, 0.5, 3.5);
      const pct = Math.round(zoom * 100);
      if (zoomSlider) zoomSlider.value = String(pct);
      if (zoomVal) zoomVal.textContent = `${pct}%`;
      draw();
    }

    function exportDataUrl() {
      const outW = opts.outW || 480;
      const outH = opts.outH || 480;
      const maxChars = opts.maxChars || 900000;
      const out = document.createElement("canvas");
      const octx = out.getContext("2d");

      const ratio = outW / cropW;
      const scale = baseScale * zoom * ratio;
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;

      let mult = 1;
      let quality = 0.88;
      for (let i = 0; i < 8; i++) {
        out.width = Math.max(1, Math.round(outW * mult));
        out.height = Math.max(1, Math.round(outH * mult));
        octx.fillStyle = "#ffffff";
        octx.fillRect(0, 0, out.width, out.height);

        if (zoom < 0.999) {
          octx.save();
          octx.filter = `blur(${Math.round(22 * mult)}px) brightness(0.78)`;
          const bScale = Math.max(out.width / img.naturalWidth, out.height / img.naturalHeight) * 1.1;
          const bw = img.naturalWidth * bScale;
          const bh = img.naturalHeight * bScale;
          octx.drawImage(img, (out.width - bw) / 2, (out.height - bh) / 2, bw, bh);
          octx.restore();
        }

        const dw = drawW * mult;
        const dh = drawH * mult;
        octx.drawImage(
          img,
          out.width / 2 + ox * ratio * mult - dw / 2,
          out.height / 2 + oy * ratio * mult - dh / 2,
          dw,
          dh
        );

        const url = out.toDataURL("image/jpeg", quality);
        if (url.length <= maxChars) return url;
        quality = Math.max(0.52, quality - 0.08);
        mult *= 0.88;
      }
      throw new Error("사진 용량이 너무 커요. 다른 사진을 골라 주세요.");
    }

    function finish(result) {
      const cb = resolver;
      resolver = null;
      img = null;
      opts = null;
      if (cb) cb(result);
    }

    function onClosed() {
      if (resolver) finish(null);
    }

    async function open(file, options = {}) {
      if (!/^image\//.test(file.type)) throw new Error("사진 파일만 고를 수 있어요.");
      const loaded = await loadImage(file);
      return openImage(loaded, options);
    }

    function openImage(loadedImg, options = {}) {
      return new Promise((resolve) => {
        if (resolver) finish(null);
        img = loadedImg;
        opts = {
          title: options.title || "사진 크기 · 위치 조정",
          shape: options.shape || "circle",
          aspect: options.aspect || 1,
          outW: options.outW || 480,
          outH: options.outH || 480,
          maxChars: options.maxChars || 900000,
        };
        resolver = resolve;
        zoom = 1;
        ox = 0;
        oy = 0;
        pointers.clear();
        dragStart = null;
        pinchStart = null;
        if (titleEl) titleEl.textContent = opts.title;
        if (zoomSlider) zoomSlider.value = "100";
        if (zoomVal) zoomVal.textContent = "100%";
        openModal(modal);
        requestAnimationFrame(() => {
          computeMetrics();
          draw();
        });
      });
    }

    function bind() {
      if (!stage) return;
      stage.addEventListener("pointerdown", (e) => {
        if (!img) return;
        stage.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 1) {
          dragStart = { x: e.clientX, y: e.clientY, ox, oy };
          pinchStart = null;
        } else if (pointers.size === 2) {
          const [a, b] = Array.from(pointers.values());
          pinchStart = {
            dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
            zoom,
          };
          dragStart = null;
        }
      });

      stage.addEventListener("pointermove", (e) => {
        if (!img || !pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2 && pinchStart) {
          const [a, b] = Array.from(pointers.values());
          const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
          setZoom(pinchStart.zoom * (dist / pinchStart.dist));
        } else if (pointers.size === 1 && dragStart) {
          ox = dragStart.ox + (e.clientX - dragStart.x);
          oy = dragStart.oy + (e.clientY - dragStart.y);
          draw();
        }
      });

      const endPointer = (e) => {
        pointers.delete(e.pointerId);
        if (pointers.size === 1) {
          const [only] = Array.from(pointers.values());
          dragStart = { x: only.x, y: only.y, ox, oy };
          pinchStart = null;
        } else {
          dragStart = null;
          pinchStart = null;
        }
      };
      stage.addEventListener("pointerup", endPointer);
      stage.addEventListener("pointercancel", endPointer);

      stage.addEventListener("wheel", (e) => {
        if (!img) return;
        e.preventDefault();
        setZoom(zoom + (e.deltaY < 0 ? 0.1 : -0.1));
      }, { passive: false });

      zoomSlider?.addEventListener("input", () => {
        setZoom(Number(zoomSlider.value) / 100);
      });
      zoomInBtn?.addEventListener("click", () => setZoom(zoom + 0.15));
      zoomOutBtn?.addEventListener("click", () => setZoom(zoom - 0.15));
      resetBtn?.addEventListener("click", () => {
        ox = 0;
        oy = 0;
        setZoom(1);
      });
      applyBtn?.addEventListener("click", () => {
        if (!img) return;
        try {
          const dataUrl = exportDataUrl();
          modal.hidden = true;
          finish(dataUrl);
        } catch (err) {
          toast(err.message || "사진을 처리하지 못했어요.");
        }
      });
    }

    return { bind, open, openImage, onClosed };
  })();

  function openSheet(text, actions, imageSrc) {
    el.sheetImage.hidden = !imageSrc;
    if (imageSrc) el.sheetImage.src = imageSrc;
    else el.sheetImage.removeAttribute("src");
    el.sheetText.textContent = text;
    el.sheetActions.textContent = "";
    el.sheetActions.classList.toggle("is-stacked", actions.length > 2);
    actions.forEach((a) => {
      const b = make("button", "sheet-btn", a.label);
      b.type = "button";
      if (a.bold) b.classList.add("is-bold");
      if (a.danger) b.classList.add("is-danger");
      b.addEventListener("click", () => {
        closeModal(el.sheetModal);
        if (a.onClick) a.onClick();
      });
      el.sheetActions.appendChild(b);
    });
    openModal(el.sheetModal);
    const primary = el.sheetActions.querySelector(".is-bold") || el.sheetActions.firstChild;
    if (primary) primary.focus();
  }

  let toastTimer = 0;
  function toast(text, ms = 2200) {
    el.toast.textContent = text;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, ms);
  }

  /* ---------------- 로그인 ---------------- */
  function openLogin() {
    closeMenu();
    el.loginPw.value = "";
    el.loginErr.hidden = true;
    el.loginBtn.disabled = true;
    el.loginBtn.textContent = "로그인";
    openModal(el.loginModal);
    setTimeout(() => el.loginPw.focus(), 50);
  }

  async function submitLogin(e) {
    e.preventDefault();
    const pw = el.loginPw.value;
    if (!pw || !state.store) return;
    el.loginBtn.disabled = true;
    el.loginBtn.textContent = "확인 중…";
    el.loginErr.hidden = true;
    try {
      const ok = await state.store.login(pw);
      if (ok) {
        closeModal(el.loginModal);
        toast("아티스트 모드로 바뀌었어요");
      } else {
        el.loginErr.textContent = "비밀번호가 올바르지 않아요.";
        el.loginErr.hidden = false;
        el.loginPw.select();
      }
    } catch (err) {
      el.loginErr.textContent = err.message || "로그인하지 못했어요.";
      el.loginErr.hidden = false;
    } finally {
      el.loginBtn.textContent = "로그인";
      el.loginBtn.disabled = !el.loginPw.value;
    }
  }

  function setArtist(isArtist) {
    state.isArtist = !!isArtist;
    document.body.classList.toggle("is-artist", state.isArtist);
    document.body.classList.toggle("is-fan", !state.isArtist);
    clearReply();
    if (!state.isArtist && !el.settingsModal.hidden) closeModal(el.settingsModal);
    state.scrollOnNextRender = true;
    renderNote();
    renderMessages();
  }

  /* ---------------- 인터랙티브 컬러 팔레트 ---------------- */
  const Palette = (function () {
    const svWrap = $("#palette-sv-wrap");
    const svCanvas = $("#palette-sv");
    const svCtx = svCanvas ? svCanvas.getContext("2d") : null;
    const svThumb = $("#palette-sv-thumb");
    const hueSlider = $("#palette-hue");
    const alphaSlider = $("#palette-alpha");
    const alphaVal = $("#val-palette-alpha");
    const hexInput = $("#palette-hex");
    const nativeInput = $("#palette-native");
    const previewDot = $("#palette-preview");
    const targetLabel = $("#palette-target-label");
    const swatchBox = $("#palette-swatches");

    let activeKey = "myBubbleBg";
    let hsv = { h: 215, s: 0.7, v: 0.61 };
    let dragging = false;

    function buildSwatches() {
      if (!swatchBox || swatchBox.childElementCount) return;
      const frag = document.createDocumentFragment();
      PALETTE_SWATCHES.forEach((hex) => {
        const b = make("button", "palette-swatch");
        b.type = "button";
        b.dataset.swatch = hex;
        b.style.background = hex;
        b.setAttribute("aria-label", hex);
        frag.appendChild(b);
      });
      swatchBox.appendChild(frag);
    }

    function drawSV() {
      if (!svCtx) return;
      const cw = svCanvas.width;
      const ch = svCanvas.height;
      svCtx.fillStyle = hsvToHex(hsv.h, 1, 1);
      svCtx.fillRect(0, 0, cw, ch);

      const whiteGrad = svCtx.createLinearGradient(0, 0, cw, 0);
      whiteGrad.addColorStop(0, "rgba(255,255,255,1)");
      whiteGrad.addColorStop(1, "rgba(255,255,255,0)");
      svCtx.fillStyle = whiteGrad;
      svCtx.fillRect(0, 0, cw, ch);

      const blackGrad = svCtx.createLinearGradient(0, 0, 0, ch);
      blackGrad.addColorStop(0, "rgba(0,0,0,0)");
      blackGrad.addColorStop(1, "rgba(0,0,0,1)");
      svCtx.fillStyle = blackGrad;
      svCtx.fillRect(0, 0, cw, ch);
    }

    function currentAlphaMap() {
      return state.previewDraft ? state.previewDraft.themeAlpha : getThemeAlpha();
    }

    function renderIndicator(hex) {
      const alphaMap = currentAlphaMap();
      const pct = clamp(Number(alphaMap[activeKey] ?? DEFAULT_ALPHA[activeKey] ?? 100), 0, 100);
      const rgbaStr = rgba(hex, +(pct / 100).toFixed(3));
      if (svThumb) {
        svThumb.style.left = `${(hsv.s * 100).toFixed(2)}%`;
        svThumb.style.top = `${((1 - hsv.v) * 100).toFixed(2)}%`;
        svThumb.style.background = hex;
      }
      if (hueSlider) hueSlider.value = String(Math.round(hsv.h));
      if (alphaSlider) {
        alphaSlider.value = String(pct);
        alphaSlider.style.background = `linear-gradient(90deg, ${rgba(hex, 0)} 0%, ${rgba(hex, 1)} 100%)`;
      }
      if (alphaVal) alphaVal.textContent = `${pct}%`;
      if (hexInput && document.activeElement !== hexInput) hexInput.value = hex.toUpperCase();
      if (nativeInput) nativeInput.value = hex;
      if (previewDot) previewDot.style.background = rgbaStr;
      if (targetLabel) targetLabel.textContent = TARGET_LABELS[activeKey] || activeKey;
      if (swatchBox) {
        swatchBox.querySelectorAll(".palette-swatch").forEach((b) => {
          b.classList.toggle("is-picked", b.dataset.swatch === hex);
        });
      }
    }

    function setFromHex(hex, updateHue = true) {
      const clean = normalizeHex(hex, DEFAULT_THEME[activeKey] || "#33609c");
      const { r, g, b } = hexToRgb(clean);
      const next = rgbToHsv(r, g, b);
      // 무채색(흰색·검정·회색)일 때는 기존 hue를 유지해 팔레트가 갑자기 빨강으로 튀지 않게 함
      if (updateHue && next.s > 0.02 && next.v > 0.02) hsv.h = next.h;
      hsv.s = next.s;
      hsv.v = next.v;
      drawSV();
      renderIndicator(clean);
    }

    function commitColor(hex) {
      const draft = ensureDraft();
      draft.theme[activeKey] = hex;
      syncTargetDots(draft.theme);
      syncPresetSelection(draft.theme);
      renderIndicator(hex);
      applyAppearance(draft);
    }

    function updateFromPointer(e) {
      const rect = svWrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      hsv.s = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      hsv.v = clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
      const hex = hsvToHex(hsv.h, hsv.s, hsv.v);
      commitColor(hex);
    }

    function syncTargetDots(theme) {
      const alphaMap = currentAlphaMap();
      $$(".color-target-btn").forEach((btn) => {
        const k = btn.dataset.target;
        btn.classList.toggle("is-active", k === activeKey);
        const dot = btn.querySelector(".target-dot");
        if (dot && theme[k]) {
          const pct = clamp(Number(alphaMap[k] ?? DEFAULT_ALPHA[k] ?? 100), 0, 100);
          dot.style.background = rgba(theme[k], +(pct / 100).toFixed(3));
        }
      });
    }

    function syncPresetSelection(theme) {
      $$(".preset-btn").forEach((btn) => {
        const p = THEME_PRESETS[btn.dataset.preset];
        const match = p && Object.keys(DEFAULT_THEME).every((k) => p.theme[k] === theme[k]);
        btn.classList.toggle("is-selected", !!match);
      });
    }

    function selectTarget(key) {
      if (!DEFAULT_THEME[key]) return;
      activeKey = key;
      const theme = state.previewDraft ? state.previewDraft.theme : getTheme();
      syncTargetDots(theme);
      setFromHex(theme[activeKey], true);
    }

    function sync(theme) {
      buildSwatches();
      syncTargetDots(theme);
      syncPresetSelection(theme);
      setFromHex(theme[activeKey], true);
    }

    function bind() {
      buildSwatches();
      $$(".color-target-btn").forEach((btn) => {
        btn.addEventListener("click", () => selectTarget(btn.dataset.target));
      });
      if (svWrap) {
        svWrap.addEventListener("pointerdown", (e) => {
          dragging = true;
          svWrap.setPointerCapture(e.pointerId);
          updateFromPointer(e);
        });
        svWrap.addEventListener("pointermove", (e) => {
          if (dragging) updateFromPointer(e);
        });
        svWrap.addEventListener("pointerup", () => { dragging = false; });
        svWrap.addEventListener("pointercancel", () => { dragging = false; });
      }
      if (hueSlider) {
        hueSlider.addEventListener("input", () => {
          hsv.h = Number(hueSlider.value) % 360;
          drawSV();
          const hex = hsvToHex(hsv.h, hsv.s, hsv.v);
          commitColor(hex);
        });
      }
      if (alphaSlider) {
        alphaSlider.addEventListener("input", () => {
          const draft = ensureDraft();
          draft.themeAlpha[activeKey] = clamp(Math.round(Number(alphaSlider.value)), 0, 100);
          syncTargetDots(draft.theme);
          renderIndicator(draft.theme[activeKey]);
          applyAppearance(draft);
        });
      }
      if (hexInput) {
        hexInput.addEventListener("input", () => {
          const parsed = parseFlexibleHex(hexInput.value);
          if (!parsed) return;
          setFromHex(parsed, true);
          commitColor(parsed);
        });
        hexInput.addEventListener("blur", () => {
          const theme = state.previewDraft ? state.previewDraft.theme : getTheme();
          hexInput.value = (theme[activeKey] || DEFAULT_THEME[activeKey]).toUpperCase();
        });
      }
      if (nativeInput) {
        nativeInput.addEventListener("input", () => {
          const hex = normalizeHex(nativeInput.value, DEFAULT_THEME[activeKey]);
          setFromHex(hex, true);
          commitColor(hex);
        });
      }
      if (swatchBox) {
        swatchBox.addEventListener("click", (e) => {
          const btn = e.target.closest(".palette-swatch");
          if (!btn) return;
          const hex = btn.dataset.swatch;
          setFromHex(hex, true);
          commitColor(hex);
        });
      }
    }

    return { bind, sync, selectTarget };
  })();

  /* ---------------- 링크 공유 미리보기 사진 (OG 이미지) ---------------- */
  const ShareImage = (function () {
    const GH_TOKEN_KEY = "bubble-gh-token";
    const previewImg = $("#og-preview-img");
    const previewTitle = $("#og-preview-title");
    const previewDesc = $("#og-preview-desc");
    const fileInput = $("#set-og-file");
    const titleInput = $("#set-og-title");
    const descInput = $("#set-og-desc");
    const publishBtn = $("#btn-publish-og");
    const downloadBtn = $("#btn-download-og");
    const tokenBox = $("#gh-token-box");
    const tokenInput = $("#set-gh-token");
    const tokenStatus = $("#gh-token-status");

    let sourceImg = null;
    let renderedDataUrl = "";
    let publishing = false;

    const cleanToken = (raw) =>
      String(raw || "")
        .trim()
        .replace(/^["']|["']$/g, "")
        .replace(/^(?:Bearer|token)\s+/i, "")
        .replace(/\s+/g, "");

    const getToken = () => {
      const typed = tokenInput ? cleanToken(tokenInput.value) : "";
      if (typed) return typed;
      try { return cleanToken(localStorage.getItem(GH_TOKEN_KEY)); } catch (e) { return ""; }
    };
    const setToken = (tok) => {
      const cleaned = cleanToken(tok);
      try {
        if (cleaned) localStorage.setItem(GH_TOKEN_KEY, cleaned);
        else localStorage.removeItem(GH_TOKEN_KEY);
      } catch (e) {}
      syncTokenStatus();
    };

    function syncTokenStatus() {
      if (!tokenStatus) return;
      const connected = !!getToken();
      tokenStatus.textContent = connected ? "연결됨 ✓" : "미연결";
      tokenStatus.classList.toggle("is-connected", connected);
    }

    function getGithubRepo() {
      const g = config.github || {};
      const hostMatch = /^([^.]+)\.github\.io$/i.exec(location.hostname);
      return {
        owner: g.owner || (hostMatch ? hostMatch[1] : "savebubble"),
        repo: g.repo || (hostMatch ? `${hostMatch[1]}.github.io` : "savebubble.github.io"),
        branch: g.branch || "main",
      };
    }

    function utf8ToBase64(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin);
    }

    function base64ToUtf8(b64) {
      const bin = atob(String(b64 || "").replace(/\s/g, ""));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    }

    function escapeAttr(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    function drawCover(ctx, img, w, h) {
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    }

    function renderCanvas(img) {
      const W = 1200;
      const H = 630;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);
      drawCover(ctx, img, W, H);
      return canvas.toDataURL("image/jpeg", 0.9);
    }

    function updatePreview() {
      const title = (titleInput && titleInput.value.trim()) || config.siteTitle || "버블 🫧";
      const desc = (descInput && descInput.value.trim()) || "여기를 눌러 링크를 확인하세요.";
      if (previewTitle) previewTitle.textContent = title;
      if (previewDesc) previewDesc.textContent = desc;
      if (sourceImg) {
        renderedDataUrl = renderCanvas(sourceImg);
        if (previewImg) {
          previewImg.src = renderedDataUrl;
          previewImg.hidden = false;
        }
      }
    }

    function sync() {
      syncTokenStatus();
      const saved = state.remote.share || {};
      const ogTitleMeta = document.querySelector('meta[property="og:title"]');
      const ogDescMeta = document.querySelector('meta[property="og:description"]');
      const defaultTitle = saved.title || (ogTitleMeta && ogTitleMeta.content) || config.siteTitle || "버블 🫧";
      const defaultDesc = saved.desc || (ogDescMeta && ogDescMeta.content) || "여기를 눌러 링크를 확인하세요.";

      if (titleInput) titleInput.value = defaultTitle;
      if (descInput) descInput.value = defaultDesc;
      if (previewTitle) previewTitle.textContent = defaultTitle;
      if (previewDesc) previewDesc.textContent = defaultDesc;
      if (!sourceImg && previewImg) {
        const savedThumb = imageOf(saved);
        if (savedThumb) {
          previewImg.src = savedThumb;
          previewImg.hidden = false;
        } else {
          previewImg.hidden = true;
          previewImg.removeAttribute("src");
        }
      }
    }

    async function ghRequest(path, token, opts = {}) {
      const cleaned = cleanToken(token);
      const { owner, repo, branch } = getGithubRepo();
      const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}` +
        (opts.method && opts.method !== "GET" ? "" : `?ref=${encodeURIComponent(branch)}`);
      const res = await fetch(url, {
        ...opts,
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          Authorization: `Bearer ${cleaned}`,
          ...(opts.body ? { "Content-Type": "application/json" } : {}),
        },
      });
      if (res.status === 404 && (!opts.method || opts.method === "GET")) return null;
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("토큰이 올바르지 않거나 만료됐어요 (401). github_pat_ 전체를 다시 복사해 연결해 주세요.");
        }
        if (res.status === 403) {
          throw new Error(`권한 부족 (403): GitHub 토큰에서 ${repo} 저장소의 Contents 권한을 'Read and write'로 켜주세요.`);
        }
        throw new Error(json.message || `GitHub 오류 (${res.status})`);
      }
      return json;
    }

    async function verifyToken(rawTok) {
      const cleaned = cleanToken(rawTok);
      if (!cleaned) throw new Error("토큰을 붙여넣어 주세요.");
      const { owner, repo } = getGithubRepo();
      const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          Authorization: `Bearer ${cleaned}`,
        },
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 401) {
        throw new Error("토큰이 유효하지 않아요 (401). github_pat_ 전체를 다시 복사해 붙여넣어 주세요.");
      }
      if (!res.ok) {
        throw new Error(json.message || `GitHub 연결 확인 실패 (${res.status})`);
      }
      if (json.permissions && json.permissions.push === false) {
        throw new Error(`토큰은 맞지만 ${repo} 의 'Contents → Read and write' 쓰기 권한이 꺼져 있어요!`);
      }
      return cleaned;
    }

    async function publishToGithub() {
      if (publishing) return;
      const token = getToken();
      if (!token) {
        if (tokenBox) tokenBox.open = true;
        if (tokenInput) tokenInput.focus();
        toast("아래 'GitHub 자동 반영 연결'에 토큰을 먼저 넣어 주세요 (또는 '파일 저장' 이용)", 3800);
        return;
      }

      const title = (titleInput && titleInput.value.trim()) || config.siteTitle || "버블 🫧";
      const desc = (descInput && descInput.value.trim()) || "여기를 눌러 링크를 확인하세요.";
      const { owner, branch } = getGithubRepo();
      const stamp = Date.now().toString(36);

      publishing = true;
      if (publishBtn) {
        publishBtn.disabled = true;
        publishBtn.textContent = "반영 중…";
      }

      try {
        toast("공유 사진·이름을 GitHub에 반영하는 중…", 15000);

        // 1) 새로 고른 사진이 있으면 assets/og-image.jpg 업데이트
        if (renderedDataUrl && renderedDataUrl.startsWith("data:image/jpeg;base64,")) {
          const base64Img = renderedDataUrl.split(",")[1];
          const existingImg = await ghRequest("assets/og-image.jpg", token);
          await ghRequest("assets/og-image.jpg", token, {
            method: "PUT",
            body: JSON.stringify({
              message: "Update link share preview image",
              content: base64Img,
              branch,
              ...(existingImg && existingImg.sha ? { sha: existingImg.sha } : {}),
            }),
          });
        }

        // 2) index.html 의 og:image (?v=캐시갱신) + 공유 이름(title, og:title, og:site_name) + 설명 업데이트
        const idxFile = await ghRequest("index.html", token);
        if (idxFile && idxFile.content) {
          let html = base64ToUtf8(idxFile.content);
          const ogUrl = `https://${owner}.github.io/assets/og-image.jpg?v=${stamp}`;
          const escTitle = escapeAttr(title);
          const escDesc = escapeAttr(desc);

          html = html
            .replace(/(<title>)[^<]*(<\/title>)/i, `$1${escTitle}$2`)
            .replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/i, `$1${ogUrl}$2`)
            .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/i, `$1${ogUrl}$2`)
            .replace(/(<meta\s+property="og:site_name"\s+content=")[^"]*(")/i, `$1${escTitle}$2`)
            .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${escTitle}$2`)
            .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, `$1${escTitle}$2`)
            .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${escDesc}$2`)
            .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${escDesc}$2`)
            .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${escDesc}$2`);

          await ghRequest("index.html", token, {
            method: "PUT",
            body: JSON.stringify({
              message: "Update link share preview title and image",
              content: utf8ToBase64(html),
              sha: idxFile.sha,
              branch,
            }),
          });
        }

        // 3) 설정 화면 미리보기용으로 Firestore에도 가볍게 보관
        let thumbData = imageOf(state.remote.share);
        if (sourceImg) {
          const small = document.createElement("canvas");
          small.width = 600;
          small.height = 315;
          const sctx = small.getContext("2d");
          const tempImg = await new Promise((resolve, reject) => {
            const i = new Image();
            i.onload = () => resolve(i);
            i.onerror = reject;
            i.src = renderedDataUrl;
          });
          sctx.drawImage(tempImg, 0, 0, 600, 315);
          thumbData = small.toDataURL("image/jpeg", 0.78);
        }
        await state.store.saveSettings("share", { title, desc, data: thumbData, updatedAt: Date.now() });
        document.title = title;

        toast("공유 사진과 이름이 반영됐어요! 1~2분 뒤 카톡·SNS 공유에 적용돼요 🫧", 4000);
      } catch (err) {
        console.error(err);
        toast(err.message || "공유 사진·이름을 반영하지 못했어요.", 3800);
      } finally {
        publishing = false;
        if (publishBtn) {
          publishBtn.disabled = false;
          publishBtn.textContent = "공유 사진·이름 바로 반영";
        }
      }
    }

    function downloadImage() {
      const href = renderedDataUrl || (previewImg && previewImg.src);
      if (!href) return toast("먼저 사진을 선택해 주세요.");
      const a = document.createElement("a");
      a.href = href;
      a.download = "og-image.jpg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      toast("og-image.jpg 파일을 저장했어요 · GitHub assets 폴더에 올려 주세요", 3400);
    }

    function bind() {
      if (fileInput) {
        fileInput.addEventListener("change", async () => {
          const file = fileInput.files[0];
          fileInput.value = "";
          if (!file) return;
          try {
            const cropped = await ImageCropper.open(file, {
              title: "공유 사진 크기·위치 조정",
              shape: "rect",
              aspect: 1200 / 630,
              outW: 1200,
              outH: 630,
              maxChars: 1200000,
            });
            if (!cropped) return;
            sourceImg = await new Promise((resolve, reject) => {
              const i = new Image();
              i.onload = () => resolve(i);
              i.onerror = () => reject(new Error("사진을 열 수 없어요."));
              i.src = cropped;
            });
            updatePreview();
            toast("공유 사진 미리보기가 준비됐어요");
          } catch (err) {
            toast(err.message || "사진을 열 수 없어요.");
          }
        });
      }
      if (titleInput) titleInput.addEventListener("input", updatePreview);
      if (descInput) descInput.addEventListener("input", updatePreview);
      if (publishBtn) publishBtn.addEventListener("click", publishToGithub);
      if (downloadBtn) downloadBtn.addEventListener("click", downloadImage);

      const saveTokBtn = $("#btn-save-gh-token");
      saveTokBtn?.addEventListener("click", async () => {
        const raw = (tokenInput && tokenInput.value) || "";
        if (!cleanToken(raw)) return toast("토큰을 붙여넣어 주세요.");
        saveTokBtn.disabled = true;
        saveTokBtn.textContent = "확인 중…";
        try {
          const valid = await verifyToken(raw);
          setToken(valid);
          if (tokenInput) tokenInput.value = "";
          if (tokenBox) tokenBox.open = false;
          toast("GitHub 자동 반영이 연결됐어요 ✓ (쓰기 권한 확인됨!)", 3200);
        } catch (err) {
          toast(err.message || "토큰 확인에 실패했어요.", 4500);
        } finally {
          saveTokBtn.disabled = false;
          saveTokBtn.textContent = "연결";
        }
      });
      $("#btn-clear-gh-token")?.addEventListener("click", () => {
        setToken("");
        if (tokenInput) tokenInput.value = "";
        toast("GitHub 연결을 해제했어요");
      });
    }

    function openTokenPrompt(msg) {
      if (tokenBox) tokenBox.open = true;
      if (tokenInput) tokenInput.focus();
      toast(msg || "아래 'GitHub 자동 반영 연결'에 토큰을 먼저 넣어 주세요", 3800);
    }

    return { bind, sync, getToken, ghRequest, getGithubRepo, openTokenPrompt };
  })();

  /* ---------------- 배경음악 (BGM: 파일 업로드 / 유튜브 / 구간 반복 / 음반 사진) ---------------- */
  const Bgm = (function () {
    const MAX_AUDIO_BYTES = 15 * 1024 * 1024; // 15MB
    const INLINE_AUDIO_LIMIT = 480 * 1024;    // 480KB (Base64 약 640KB, Firestore 직접 저장 가능)
    const audioEl = $("#bgm-audio");
    const ytHost = $("#bgm-yt-host");
    const homeBtn = $("#btn-bgm-home");
    const chatBtn = $("#btn-bgm-chat");
    const fileInput = $("#set-bgm-file");
    const coverInput = $("#set-bgm-cover");
    const resetCoverBtn = $("#btn-reset-bgm-cover");
    const titleInput = $("#set-bgm-title");
    const urlInput = $("#set-bgm-url");
    const startInput = $("#set-bgm-start");
    const endInput = $("#set-bgm-end");
    const markStartBtn = $("#btn-mark-start");
    const markEndBtn = $("#btn-mark-end");
    const seekWrap = $("#bgm-seek-wrap");
    const seekSlider = $("#bgm-seek");
    const timeCurEl = $("#bgm-time-cur");
    const timeTotalEl = $("#bgm-time-total");
    const volSlider = $("#set-bgm-vol");
    const volVal = $("#val-bgm-vol");
    const statusTitle = $("#bgm-current-title");
    const statusSub = $("#bgm-current-sub");
    const previewBtn = $("#btn-bgm-preview");
    const saveBtn = $("#btn-save-bgm");
    const clearBtn = $("#btn-clear-bgm");

    let pendingFile = null;
    let pendingObjectUrl = "";
    let pendingCover = undefined; // undefined = 유지, "" = 기본(프로필 사진), "data:image/..." = 새 사진
    let activeKey = "";
    let activeMode = "none"; // "none" | "audio" | "youtube"
    let isPlaying = false;
    let userPaused = false;
    let saving = false;
    let previewing = false;
    let seeking = false;
    let loopTimer = 0;
    let lastSeekAt = 0;
    let autoStarted = false;

    let ytApiPromise = null;
    let ytPlayer = null;
    let ytReady = false;
    let ytPendingId = "";
    let ytWantPlay = false;

    function parseTimeSec(raw) {
      const s = String(raw || "").trim();
      if (!s) return 0;
      if (/^\d+(?:\.\d+)?$/.test(s)) return Math.max(0, Math.floor(Number(s)));
      const parts = s.split(":").map((x) => x.trim());
      if (parts.some((x) => !/^\d+$/.test(x))) return NaN;
      if (parts.length === 2) return Number(parts[0]) * 60 + Number(parts[1]);
      if (parts.length === 3) return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2]);
      return NaN;
    }

    function formatTimeSec(sec) {
      const n = Math.max(0, Math.floor(Number(sec) || 0));
      const m = Math.floor(n / 60);
      const s = n % 60;
      return `${m}:${String(s).padStart(2, "0")}`;
    }

    function parseYoutubeId(raw) {
      const s = String(raw || "").trim();
      if (!s) return "";
      const m = /(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|music\.youtube\.com\/watch\?.*v=)([A-Za-z0-9_-]{11})/.exec(s);
      return m ? m[1] : "";
    }

    function fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("노래 파일을 읽지 못했어요."));
        reader.readAsDataURL(file);
      });
    }

    function loadYoutubeApi() {
      if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
      if (ytApiPromise) return ytApiPromise;
      ytApiPromise = new Promise((resolve) => {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prev === "function") prev();
          resolve(window.YT);
        };
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      });
      return ytApiPromise;
    }

    function getClipBounds() {
      const saved = state.remote.bgm || {};
      if (previewing) {
        const ps = parseTimeSec(startInput && startInput.value);
        const pe = parseTimeSec(endInput && endInput.value);
        const startSec = Number.isFinite(ps) ? Math.max(0, ps) : 0;
        const endSec = Number.isFinite(pe) && pe > startSec ? pe : 0;
        return { startSec, endSec };
      }
      const startSec = Math.max(0, Number(saved.startSec) || 0);
      const rawEnd = Number(saved.endSec) || 0;
      const endSec = rawEnd > startSec ? rawEnd : 0;
      return { startSec, endSec };
    }

    function currentCoverSrc() {
      if (typeof pendingCover === "string") {
        return pendingCover || (state.settingsReady ? setting("profile") : "");
      }
      const saved = state.remote.bgm || {};
      if (typeof saved.cover === "string" && saved.cover.startsWith("data:image/")) {
        return saved.cover;
      }
      return state.settingsReady ? setting("profile") : "";
    }

    function applyCovers() {
      const src = currentCoverSrc();
      $$(".js-bgm-cover").forEach((img) => {
        if (src) {
          if (img.getAttribute("src") !== src) img.src = src;
        } else {
          img.removeAttribute("src");
        }
      });
    }

    function updateSeekUI(cur, dur) {
      if (!seekWrap || !seekSlider) return;
      const hasDur = Number.isFinite(dur) && dur > 0;
      seekWrap.hidden = !hasDur;
      if (!hasDur) return;
      if (!seeking) {
        seekSlider.max = String(dur);
        seekSlider.value = String(clamp(cur, 0, dur));
      }
      if (timeCurEl) timeCurEl.textContent = formatTimeSec(cur);
      if (timeTotalEl) timeTotalEl.textContent = formatTimeSec(dur);
    }

    function currentPlaybackSec() {
      if (activeMode === "audio" && audioEl) return audioEl.currentTime || 0;
      if (activeMode === "youtube" && ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === "function") {
        return ytPlayer.getCurrentTime() || 0;
      }
      return 0;
    }

    function enforceLoopTick() {
      if (!isPlaying) return;
      const now = Date.now();
      const canSeek = now - lastSeekAt > 1200;
      const { startSec, endSec } = getClipBounds();
      if (activeMode === "audio" && audioEl) {
        const cur = audioEl.currentTime || 0;
        if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
          updateSeekUI(cur, audioEl.duration);
        }
        if (canSeek && endSec > startSec && cur >= endSec) {
          lastSeekAt = now;
          audioEl.currentTime = startSec;
        }
      } else if (activeMode === "youtube" && ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === "function") {
        const cur = ytPlayer.getCurrentTime() || 0;
        const dur = typeof ytPlayer.getDuration === "function" ? ytPlayer.getDuration() : 0;
        if (dur > 0) updateSeekUI(cur, dur);
        if (canSeek && endSec > startSec && cur >= endSec) {
          lastSeekAt = now;
          ytPlayer.seekTo(startSec, true);
        }
      }
    }

    function setPlayingUI(playing) {
      isPlaying = !!playing;
      document.body.classList.toggle("is-bgm-playing", isPlaying);
      if (previewBtn) {
        previewBtn.textContent = isPlaying ? "⏸ 정지" : "▶ 미리듣기";
      }
      clearInterval(loopTimer);
      if (isPlaying) {
        loopTimer = setInterval(enforceLoopTick, 220);
      }
    }

    function currentVolume() {
      const saved = state.remote.bgm || {};
      const v = Number(saved.volume);
      return Number.isFinite(v) ? clamp(v, 10, 100) : 45;
    }

    function applyVolume(pct) {
      const clamped = clamp(Number(pct) || 45, 10, 100);
      if (audioEl) audioEl.volume = clamped / 100;
      if (ytPlayer && ytReady && typeof ytPlayer.setVolume === "function") {
        ytPlayer.setVolume(clamped);
      }
    }

    async function ensureYoutubePlayer(videoId) {
      ytPendingId = videoId;
      const { startSec } = getClipBounds();
      // 이미 준비된 플레이어가 있으면 await 없이 즉시 동기 재생 (모바일 자동재생 차단 방지)
      if (ytPlayer && ytReady) {
        const curId = ytPlayer.getVideoData && ytPlayer.getVideoData().video_id;
        applyVolume(previewing ? Number(volSlider?.value || 45) : currentVolume());
        if (curId && curId !== videoId) {
          ytPlayer.loadVideoById({ videoId, startSeconds: startSec });
        } else {
          const curT = (typeof ytPlayer.getCurrentTime === "function" ? ytPlayer.getCurrentTime() : 0) || 0;
          if (startSec > 0 && curT < startSec - 0.5) {
            lastSeekAt = Date.now();
            ytPlayer.seekTo(startSec, true);
          }
          if (ytWantPlay) ytPlayer.playVideo();
        }
        return;
      }
      const YT = await loadYoutubeApi();
      if (!ytHost || ytPlayer) return;
      ytHost.innerHTML = '<div id="bgm-yt-frame"></div>';
      ytPlayer = new YT.Player("bgm-yt-frame", {
        height: "200",
        width: "200",
        videoId,
        playerVars: {
          autoplay: ytWantPlay ? 1 : 0,
          controls: 0,
          loop: 1,
          playlist: videoId,
          start: startSec,
          playsinline: 1,
          origin: location.origin,
        },
        events: {
          onReady: () => {
            ytReady = true;
            applyVolume(previewing ? Number(volSlider?.value || 45) : currentVolume());
            const b = getClipBounds();
            if (ytPendingId && ytPendingId !== videoId) {
              ytPlayer.loadVideoById({ videoId: ytPendingId, startSeconds: b.startSec });
            } else if (b.startSec > 0) {
              lastSeekAt = Date.now();
              ytPlayer.seekTo(b.startSec, true);
            }
            if (ytWantPlay) ytPlayer.playVideo();
          },
          onStateChange: (ev) => {
            if (ev.data === YT.PlayerState.PLAYING) {
              autoStarted = true;
              setPlayingUI(true);
            } else if (ev.data === YT.PlayerState.PAUSED) {
              setPlayingUI(false);
            } else if (ev.data === YT.PlayerState.ENDED) {
              const b = getClipBounds();
              lastSeekAt = Date.now();
              ytPlayer.seekTo(b.startSec, true);
              ytPlayer.playVideo();
            }
          },
          onError: () => {
            ytWantPlay = false;
            setPlayingUI(false);
            toast("이 유튜브 영상은 퍼가기가 막혀 있어요. 다른 링크나 MP3 파일을 써 주세요.", 3800);
          },
        },
      });
    }

    function stopAll() {
      ytWantPlay = false;
      if (audioEl) audioEl.pause();
      if (ytPlayer && ytReady && typeof ytPlayer.pauseVideo === "function") {
        ytPlayer.pauseVideo();
      }
      setPlayingUI(false);
    }

    function seekAudioToStartIfNeeded() {
      if (!audioEl) return;
      const { startSec, endSec } = getClipBounds();
      const cur = audioEl.currentTime || 0;
      if (cur < startSec - 0.5 || (endSec > startSec && cur >= endSec)) {
        try {
          lastSeekAt = Date.now();
          audioEl.currentTime = startSec;
        } catch (e) {}
      }
    }

    function playCurrent(fromUser) {
      if (activeMode === "none") return;
      if (fromUser) userPaused = false;
      if (activeMode === "audio" && audioEl && audioEl.src) {
        applyVolume(previewing ? Number(volSlider?.value || 45) : currentVolume());
        if (audioEl.readyState >= 1) seekAudioToStartIfNeeded();
        const p = audioEl.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            autoStarted = true;
            setPlayingUI(true);
          }).catch(() => setPlayingUI(false));
        }
      } else if (activeMode === "youtube" && ytPendingId) {
        ytWantPlay = true;
        ensureYoutubePlayer(ytPendingId);
      }
    }

    function togglePlay() {
      if (activeMode === "none") return;
      if (isPlaying || ytWantPlay) {
        userPaused = true;
        stopAll();
      } else {
        playCurrent(true);
      }
    }

    function apply() {
      applyCovers();
      const cfg = state.remote.bgm || {};
      const enabled = cfg.enabled !== false;
      const mode = cfg.mode || (cfg.videoId ? "youtube" : cfg.url ? "audio" : "none");
      const hasSong = enabled && ((mode === "youtube" && !!cfg.videoId) || (mode === "audio" && !!cfg.url));

      document.body.classList.toggle("has-bgm", hasSong);
      if (homeBtn) homeBtn.hidden = !hasSong;
      if (chatBtn) chatBtn.hidden = !hasSong;

      const label = (cfg.title && cfg.title.trim()) || "BGM";
      $$(".js-bgm-title").forEach((n) => { n.textContent = label; });

      if (previewing) return;

      if (!hasSong) {
        activeMode = "none";
        activeKey = "";
        stopAll();
        if (audioEl) {
          audioEl.removeAttribute("src");
          audioEl.load();
        }
        return;
      }

      const startSec = Math.max(0, Number(cfg.startSec) || 0);
      const endSec = Math.max(0, Number(cfg.endSec) || 0);
      const nextKey = `${mode}:${cfg.videoId || cfg.url}:${startSec}:${endSec}`;
      activeMode = mode;
      applyVolume(currentVolume());

      if (nextKey !== activeKey) {
        activeKey = nextKey;
        if (mode === "audio") {
          if (ytPlayer && ytReady) ytPlayer.pauseVideo();
          ytWantPlay = false;
          if (audioEl.getAttribute("src") !== cfg.url) {
            audioEl.src = cfg.url;
          }
          if (audioEl.readyState >= 1) seekAudioToStartIfNeeded();
          if (!userPaused) playCurrent(false);
        } else if (mode === "youtube") {
          if (audioEl) audioEl.pause();
          ytPendingId = cfg.videoId;
          if (!userPaused) playCurrent(false);
        }
      }
    }

    function syncSettings() {
      const cfg = state.remote.bgm || {};
      const enabled = cfg.enabled !== false;
      $$('input[name="bgmEnabled"]').forEach((r) => { r.checked = r.value === (enabled ? "on" : "off"); });
      const vol = currentVolume();
      if (volSlider) volSlider.value = String(vol);
      if (volVal) volVal.textContent = `${vol}%`;
      if (titleInput && !pendingFile) titleInput.value = cfg.title || "";
      if (urlInput && !pendingFile) {
        urlInput.value = cfg.url && !cfg.url.startsWith("data:audio/") && !cfg.url.startsWith("assets/bgm") ? cfg.url : "";
      }
      if (startInput) startInput.value = cfg.startSec ? formatTimeSec(cfg.startSec) : "";
      if (endInput) endInput.value = cfg.endSec ? formatTimeSec(cfg.endSec) : "";
      applyCovers();
      updateStatusCard();
    }

    function updateStatusCard() {
      if (!statusTitle || !statusSub) return;
      const cfg = state.remote.bgm || {};
      const clipNote = (s, e) => {
        if (!s && !e) return "";
        return ` · 구간 ${formatTimeSec(s || 0)}~${e ? formatTimeSec(e) : "끝"}`;
      };
      if (pendingFile) {
        const mb = (pendingFile.size / (1024 * 1024)).toFixed(2);
        statusTitle.textContent = pendingFile.name;
        statusSub.textContent = `선택된 파일 (${mb}MB) · '배경음 저장'을 눌러 반영하세요`;
        return;
      }
      if (cfg.videoId) {
        statusTitle.textContent = cfg.title || "유튜브 배경음악";
        statusSub.textContent = (cfg.enabled === false ? "유튜브 링크 (꺼짐)" : "유튜브 배경음악") + clipNote(cfg.startSec, cfg.endSec);
      } else if (cfg.url) {
        statusTitle.textContent = cfg.title || "배경음악";
        statusSub.textContent = (cfg.enabled === false ? "음원 설정됨 (꺼짐)" : "배경음악 재생 준비됨") + clipNote(cfg.startSec, cfg.endSec);
      } else {
        statusTitle.textContent = "설정된 노래가 없어요";
        statusSub.textContent = "MP3 · M4A · WAV 파일 또는 유튜브 링크";
      }
    }

    function previewSelected() {
      if (isPlaying) {
        previewing = false;
        stopAll();
        return;
      }
      const typedUrl = (urlInput && urlInput.value.trim()) || "";
      const ytId = parseYoutubeId(typedUrl);

      if (pendingObjectUrl) {
        previewing = true;
        activeMode = "audio";
        if (audioEl.src !== pendingObjectUrl) audioEl.src = pendingObjectUrl;
        playCurrent(true);
      } else if (ytId) {
        previewing = true;
        activeMode = "youtube";
        ytPendingId = ytId;
        playCurrent(true);
      } else if (typedUrl && /^https?:\/\//i.test(typedUrl)) {
        previewing = true;
        activeMode = "audio";
        if (audioEl.src !== typedUrl) audioEl.src = typedUrl;
        playCurrent(true);
      } else if (activeMode !== "none") {
        previewing = true;
        playCurrent(true);
      } else {
        toast("먼저 노래 파일을 고르거나 링크를 입력해 주세요.");
      }
    }

    async function saveBgm() {
      if (saving) return;
      const enabledEl = document.querySelector('input[name="bgmEnabled"]:checked');
      const enabled = !enabledEl || enabledEl.value === "on";
      const volume = clamp(Number(volSlider ? volSlider.value : 45) || 45, 10, 100);
      const typedUrl = (urlInput && urlInput.value.trim()) || "";
      let title = (titleInput && titleInput.value.trim()) || "";
      const prev = state.remote.bgm || {};

      const startSec = parseTimeSec(startInput && startInput.value);
      const endSec = parseTimeSec(endInput && endInput.value);
      if (!Number.isFinite(startSec) || !Number.isFinite(endSec)) {
        return toast("시간은 0:45 처럼 분:초 또는 초 단위로 입력해 주세요.");
      }
      if (endSec > 0 && endSec <= startSec) {
        return toast("끝 시간은 시작 시간보다 뒤여야 해요.");
      }

      const cover = pendingCover !== undefined ? pendingCover : (prev.cover || "");

      saving = true;
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "저장 중…";
      }

      try {
        let payload = null;

        if (pendingFile) {
          if (pendingFile.size > MAX_AUDIO_BYTES) {
            throw new Error("노래 파일은 15MB 이하로 올려 주세요.");
          }
          if (!title) title = pendingFile.name.replace(/\.[^.]+$/, "").slice(0, 40) || "BGM";
          const dataUrl = await fileToBase64(pendingFile);
          const token = ShareImage.getToken();

          if (pendingFile.size <= INLINE_AUDIO_LIMIT && !token) {
            payload = { mode: "audio", url: dataUrl, title, volume, enabled, startSec, endSec, cover, updatedAt: Date.now() };
          } else if (token) {
            toast("노래를 GitHub에 올리는 중… (용량에 따라 몇 초 걸려요)", 20000);
            const extMatch = /\.([a-z0-9]{2,5})$/i.exec(pendingFile.name);
            const ext = extMatch ? extMatch[1].toLowerCase() : "mp3";
            const filePath = `assets/bgm.${ext}`;
            const { branch } = ShareImage.getGithubRepo();
            const existing = await ShareImage.ghRequest(filePath, token);
            const base64Body = dataUrl.split(",")[1];
            await ShareImage.ghRequest(filePath, token, {
              method: "PUT",
              body: JSON.stringify({
                message: `Upload BGM (${filePath})`,
                content: base64Body,
                branch,
                ...(existing && existing.sha ? { sha: existing.sha } : {}),
              }),
            });
            const stamp = Date.now().toString(36);
            payload = {
              mode: "audio",
              url: `${filePath}?v=${stamp}`,
              title,
              volume,
              enabled,
              startSec,
              endSec,
              cover,
              updatedAt: Date.now(),
            };
          } else {
            ShareImage.openTokenPrompt("노래 파일(480KB 초과)은 아래 'GitHub 자동 반영 연결'을 먼저 해주세요!");
            return;
          }
        } else if (typedUrl) {
          const ytId = parseYoutubeId(typedUrl);
          if (ytId) {
            payload = {
              mode: "youtube",
              videoId: ytId,
              url: typedUrl,
              title: title || "BGM",
              volume,
              enabled,
              startSec,
              endSec,
              cover,
              updatedAt: Date.now(),
            };
          } else if (/^https?:\/\//i.test(typedUrl)) {
            payload = {
              mode: "audio",
              url: typedUrl,
              title: title || "BGM",
              volume,
              enabled,
              startSec,
              endSec,
              cover,
              updatedAt: Date.now(),
            };
          } else {
            throw new Error("올바른 유튜브 또는 음원 링크(https://...)를 입력해 주세요.");
          }
        } else if (prev.url || prev.videoId) {
          payload = {
            ...prev,
            title: title || prev.title || "BGM",
            volume,
            enabled,
            startSec,
            endSec,
            cover,
            updatedAt: Date.now(),
          };
        } else {
          throw new Error("노래 파일을 선택하거나 유튜브/음원 링크를 입력해 주세요.");
        }

        const ok = await save("bgm", payload, pendingFile ? "배경음악을 올렸어요! (GitHub 반영까지 1~2분 걸릴 수 있어요) 🎵" : "배경음악과 구간을 저장했어요 🎵");
        if (ok) {
          if (pendingObjectUrl) {
            URL.revokeObjectURL(pendingObjectUrl);
            pendingObjectUrl = "";
          }
          pendingFile = null;
          pendingCover = undefined;
          previewing = false;
          updateStatusCard();
          apply();
        }
      } catch (err) {
        console.error(err);
        toast(err.message || "배경음악을 저장하지 못했어요.", 3600);
      } finally {
        saving = false;
        if (saveBtn) {
          saveBtn.disabled = false;
          saveBtn.textContent = "배경음 저장";
        }
      }
    }

    async function clearBgm() {
      previewing = false;
      pendingFile = null;
      pendingCover = undefined;
      if (pendingObjectUrl) {
        URL.revokeObjectURL(pendingObjectUrl);
        pendingObjectUrl = "";
      }
      stopAll();
      if (titleInput) titleInput.value = "";
      if (urlInput) urlInput.value = "";
      if (startInput) startInput.value = "";
      if (endInput) endInput.value = "";
      if (seekWrap) seekWrap.hidden = true;
      await save("bgm", { mode: "none", url: "", videoId: "", title: "", enabled: false, volume: 45, startSec: 0, endSec: 0, cover: "" }, "배경음악을 지웠어요");
      updateStatusCard();
      applyCovers();
    }

    function bind() {
      $$(".js-bgm-toggle").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          togglePlay();
        });
      });

      const onFirstGesture = (e) => {
        if (autoStarted || userPaused || activeMode === "none" || isPlaying) return;
        if (e.target && e.target.closest(".js-bgm-toggle, .modal")) return;
        playCurrent(false);
      };
      document.addEventListener("pointerdown", onFirstGesture, { passive: true });

      // 설정창의 켜기 / 끄기 버튼을 누르면 바로 반영 (저장된 노래가 있을 때)
      $$('input[name="bgmEnabled"]').forEach((r) => {
        r.addEventListener("change", async () => {
          const enabled = r.value === "on";
          if (!enabled) {
            previewing = false;
            userPaused = true;
            stopAll();
          } else {
            userPaused = false;
          }
          const prev = state.remote.bgm || {};
          if (!pendingFile && (prev.url || prev.videoId)) {
            if (enabled) {
              activeMode = prev.mode || (prev.videoId ? "youtube" : "audio");
              if (activeMode === "youtube") ytPendingId = prev.videoId;
              else if (audioEl && audioEl.getAttribute("src") !== prev.url) audioEl.src = prev.url;
              playCurrent(true);
            }
            await save("bgm", { ...prev, enabled, updatedAt: Date.now() }, enabled ? "배경음악을 켰어요 🎵" : "배경음악을 껐어요");
          }
        });
      });

      if (audioEl) {
        audioEl.addEventListener("loadedmetadata", () => {
          updateSeekUI(audioEl.currentTime || 0, audioEl.duration);
          seekAudioToStartIfNeeded();
        });
        audioEl.addEventListener("timeupdate", () => {
          const cur = audioEl.currentTime || 0;
          if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
            updateSeekUI(cur, audioEl.duration);
          }
          const now = Date.now();
          const { startSec, endSec } = getClipBounds();
          if (now - lastSeekAt > 1200 && endSec > startSec && cur >= endSec) {
            lastSeekAt = now;
            audioEl.currentTime = startSec;
          }
        });
        audioEl.addEventListener("ended", () => {
          const { startSec } = getClipBounds();
          lastSeekAt = Date.now();
          audioEl.currentTime = startSec;
          audioEl.play().catch(() => {});
        });
        audioEl.addEventListener("play", () => setPlayingUI(true));
        audioEl.addEventListener("pause", () => setPlayingUI(false));
        audioEl.addEventListener("error", () => {
          setPlayingUI(false);
        });
      }

      if (seekSlider) {
        seekSlider.addEventListener("pointerdown", () => { seeking = true; });
        seekSlider.addEventListener("input", () => {
          const val = Number(seekSlider.value) || 0;
          if (timeCurEl) timeCurEl.textContent = formatTimeSec(val);
        });
        seekSlider.addEventListener("change", () => {
          seeking = false;
          const val = Number(seekSlider.value) || 0;
          if (activeMode === "audio" && audioEl) audioEl.currentTime = val;
          else if (activeMode === "youtube" && ytPlayer && ytReady) ytPlayer.seekTo(val, true);
        });
      }

      if (markStartBtn) {
        markStartBtn.addEventListener("click", () => {
          const sec = Math.floor(currentPlaybackSec());
          if (startInput) startInput.value = formatTimeSec(sec);
          toast(`시작 시간을 ${formatTimeSec(sec)} 로 지정했어요`);
        });
      }
      if (markEndBtn) {
        markEndBtn.addEventListener("click", () => {
          const sec = Math.floor(currentPlaybackSec());
          if (endInput) endInput.value = formatTimeSec(sec);
          toast(`끝 시간을 ${formatTimeSec(sec)} 로 지정했어요`);
        });
      }

      if (coverInput) {
        coverInput.addEventListener("change", async () => {
          const file = coverInput.files[0];
          coverInput.value = "";
          if (!file) return;
          try {
            const cropped = await ImageCropper.open(file, {
              title: "음반 사진 크기·위치 조정",
              shape: "vinyl",
              aspect: 1,
              outW: 260,
              outH: 260,
              maxChars: 60000,
            });
            if (!cropped) return;
            pendingCover = cropped;
            applyCovers();
            toast("음반 사진을 선택했어요 · '배경음 저장'을 눌러 주세요 💿");
          } catch (err) {
            toast(err.message || "음반 사진을 열 수 없어요.");
          }
        });
      }
      if (resetCoverBtn) {
        resetCoverBtn.addEventListener("click", () => {
          pendingCover = "";
          applyCovers();
          toast("음반 사진을 프로필 사진으로 맞췄어요 · '배경음 저장'을 눌러 주세요");
        });
      }

      if (fileInput) {
        fileInput.addEventListener("change", () => {
          const file = fileInput.files[0];
          fileInput.value = "";
          if (!file) return;
          if (file.size > MAX_AUDIO_BYTES) {
            toast("노래 파일은 15MB 이하만 올릴 수 있어요.");
            return;
          }
          if (pendingObjectUrl) URL.revokeObjectURL(pendingObjectUrl);
          pendingFile = file;
          pendingObjectUrl = URL.createObjectURL(file);
          if (titleInput && !titleInput.value.trim()) {
            titleInput.value = file.name.replace(/\.[^.]+$/, "").slice(0, 40);
          }
          if (urlInput) urlInput.value = "";
          audioEl.src = pendingObjectUrl;
          updateStatusCard();
          toast("노래를 선택했어요 · '미리듣기'로 구간을 정하거나 '배경음 저장'을 눌러 주세요 🎵");
        });
      }

      if (volSlider) {
        volSlider.addEventListener("input", () => {
          const v = Number(volSlider.value);
          if (volVal) volVal.textContent = `${v}%`;
          applyVolume(v);
        });
      }

      if (previewBtn) previewBtn.addEventListener("click", previewSelected);
      if (saveBtn) saveBtn.addEventListener("click", saveBgm);
      if (clearBtn) clearBtn.addEventListener("click", clearBgm);
    }

    return { bind, apply, syncSettings };
  })();

  /* ---------------- 설정 (아티스트) ---------------- */
  function syncSettingsUI(theme, fontSize, uiScale, homeProfileScale, homeNameScale, homeNoteScale, homeBtnScale, chatAvatarScale, effect) {
    $$('input[name="effect"]').forEach((r) => { r.checked = r.value === effect; });
    el.setFontSize.value = String(fontSize);
    el.valFontSize.textContent = `${fontSize}px`;
    el.setUiScale.value = String(uiScale);
    el.valUiScale.textContent = `${uiScale}%`;
    if (el.setHomeProfileScale) el.setHomeProfileScale.value = String(homeProfileScale);
    if (el.valHomeProfileScale) el.valHomeProfileScale.textContent = `${homeProfileScale}%`;
    if (el.setHomeNameScale) el.setHomeNameScale.value = String(homeNameScale);
    if (el.valHomeNameScale) el.valHomeNameScale.textContent = `${homeNameScale}%`;
    if (el.setHomeNoteScale) el.setHomeNoteScale.value = String(homeNoteScale);
    if (el.valHomeNoteScale) el.valHomeNoteScale.textContent = `${homeNoteScale}%`;
    if (el.setHomeBtnScale) el.setHomeBtnScale.value = String(homeBtnScale);
    if (el.valHomeBtnScale) el.valHomeBtnScale.textContent = `${homeBtnScale}%`;
    if (el.setChatAvatarScale) el.setChatAvatarScale.value = String(chatAvatarScale);
    if (el.valChatAvatarScale) el.valChatAvatarScale.textContent = `${chatAvatarScale}%`;
    Palette.sync(theme);
    ShareImage.sync();
    Bgm.syncSettings();
  }

  function ensureDraft() {
    if (!state.previewDraft) {
      state.previewDraft = {
        theme: getTheme(),
        themeAlpha: getThemeAlpha(),
        fontSize: getFontSize(),
        uiScale: getUiScale(),
        homeProfileScale: getHomeProfileScale(),
        homeNameScale: getHomeNameScale(),
        homeNoteScale: getHomeNoteScale(),
        homeBtnScale: getHomeBtnScale(),
        chatAvatarScale: getChatAvatarScale(),
        effect: setting("effect"),
      };
    }
    return state.previewDraft;
  }

  function openSettings(focusField) {
    closeMenu();
    state.previewDraft = null;
    el.setNote.value = setting("note");
    if (el.setEmptyText) el.setEmptyText.value = (mainSettings().emptyText || "").trim();
    el.setNickname.value = setting("nickname");
    el.setBubble.value = bubbleCount();
    const pwErr = $("#pw-change-error");
    if (pwErr) pwErr.hidden = true;
    ["#set-pw-current", "#set-pw-new", "#set-pw-confirm"].forEach((s) => {
      const inp = $(s);
      if (inp) inp.value = "";
    });
    syncSettingsUI(
      getTheme(),
      getFontSize(),
      getUiScale(),
      getHomeProfileScale(),
      getHomeNameScale(),
      getHomeNoteScale(),
      getHomeBtnScale(),
      getChatAvatarScale(),
      setting("effect")
    );
    openModal(el.settingsModal);
    if (focusField) focusField.focus();
  }

  async function save(key, data, okText = "저장했어요") {
    try {
      await state.store.saveSettings(key, data);
      toast(okText);
      return true;
    } catch (err) {
      console.error(err);
      toast(err.message && err.message.includes("저장 공간") ? err.message : "저장하지 못했어요. 다시 로그인해 보세요.");
      return false;
    }
  }

  /* ---------------- 화면 이동 ---------------- */
  function showChat(push) {
    el.home.classList.remove("is-active");
    el.chat.classList.add("is-active");
    if (push) history.pushState({ screen: "chat" }, "", "#chat");
    scrollToBottom();
    requestAnimationFrame(() => Effects.resize());
  }

  function showHome() {
    closeMenu();
    if (state.search.active) closeSearch();
    el.chat.classList.remove("is-active");
    el.home.classList.add("is-active");
  }

  /* ---------------- 이벤트 연결 ---------------- */
  function bindEvents() {
    $("#btn-enter-chat").addEventListener("click", () => showChat(true));
    $("#btn-back").addEventListener("click", () => {
      if (history.state && history.state.screen === "chat") history.back();
      else showHome();
    });
    window.addEventListener("popstate", () => {
      if (location.hash === "#chat") showChat(false);
      else showHome();
    });

    // 메뉴
    el.menuBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleMenu(); });
    el.menu.addEventListener("click", (e) => {
      const action = e.target.closest("[data-action]")?.dataset.action;
      if (action === "login") openLogin();
      if (action === "settings") openSettings(null);
      if (action === "logout") {
        closeMenu();
        state.store.logout().then(() => toast("로그아웃했어요"));
      }
    });
    document.addEventListener("click", (e) => {
      if (!el.menu.hidden && !el.menu.contains(e.target)) closeMenu();
    });

    // 검색
    $("#btn-search").addEventListener("click", openSearch);
    $("#btn-search-back").addEventListener("click", closeSearch);
    $("#btn-search-cancel").addEventListener("click", closeSearch);
    el.searchInput.addEventListener("input", () => {
      state.search.query = el.searchInput.value.trim();
      applySearch(true);
    });
    el.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); moveMatch(-1); }
    });
    el.searchUp.addEventListener("click", () => moveMatch(-1));
    el.searchDown.addEventListener("click", () => moveMatch(1));

    // 입력/보내기
    el.composer.addEventListener("submit", (e) => { e.preventDefault(); send(); });
    el.input.addEventListener("input", autosize);
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    el.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && finePointer && !e.isComposing && e.keyCode !== 229) {
        e.preventDefault();
        send();
      }
    });
    $("#btn-reply-cancel").addEventListener("click", clearReply);
    el.attach.addEventListener("click", () => el.attachInput.click());
    el.attachInput.addEventListener("change", () => {
      const file = el.attachInput.files[0];
      el.attachInput.value = "";
      sendImage(file);
    });

    // 메시지 탭
    el.messages.addEventListener("click", (e) => {
      if (!e.target.closest("[data-tap]")) return;
      const row = e.target.closest(".msg");
      const m = row && state.messages.find((x) => x.id === row.dataset.id);
      if (m) onMessageTap(m);
    });

    // 로그인
    el.loginForm.addEventListener("submit", submitLogin);
    el.loginPw.addEventListener("input", () => {
      el.loginBtn.disabled = !el.loginPw.value;
      el.loginErr.hidden = true;
    });

    // 모달 닫기
    allModals().forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (modal === el.viewerModal || e.target === modal || e.target.closest("[data-close]")) closeModal(modal);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const open = openModals();
      if (open.length) closeModal(open[open.length - 1]);
      else if (!el.menu.hidden) closeMenu();
      else if (state.search.active) closeSearch();
    });

    // 상태메시지
    const editNote = () => { if (state.isArtist) openSettings(el.setNote); };
    el.homeNote.addEventListener("click", editNote);
    el.homeNote.addEventListener("keydown", (e) => {
      if (state.isArtist && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); editNote(); }
    });
    $("#btn-save-note").addEventListener("click", () => {
      const text = el.setNote.value.trim().slice(0, 60);
      save("note", { text, updatedAt: Date.now() }, text ? "상태메시지를 바꿨어요" : "상태메시지를 지웠어요");
    });
    el.setNote.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); $("#btn-save-note").click(); }
    });

    // 설정 - 기본
    $("#btn-save-empty-text")?.addEventListener("click", () => {
      const emptyText = (el.setEmptyText && el.setEmptyText.value.trim().slice(0, 120)) || "";
      save("main", { ...mainSettings(), emptyText }, emptyText ? "빈 채팅방 문구를 바꿨어요" : "기본 문구로 되돌렸어요");
    });
    $("#btn-save-nickname").addEventListener("click", () => {
      const nickname = el.setNickname.value.trim();
      if (!nickname) return toast("닉네임을 입력해 주세요.");
      save("main", { ...mainSettings(), nickname });
    });
    $("#btn-save-bubble").addEventListener("click", () => {
      const count = Math.floor(Number(el.setBubble.value));
      if (!Number.isFinite(count) || count < 0) return toast("0 이상의 숫자를 입력해 주세요.");
      save("bubble", { count, date: todayKst() });
    });
    $$('input[name="effect"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (state.previewDraft) state.previewDraft.effect = r.value;
        save("main", { ...mainSettings(), effect: r.value });
      });
    });

    // 설정 - 글씨 크기 & 전체 UI 크기 (실시간 미리보기 + 저장)
    el.setFontSize.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.fontSize = Number(el.setFontSize.value);
      el.valFontSize.textContent = `${draft.fontSize}px`;
      applyAppearance(draft);
    });
    el.setUiScale.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.uiScale = Number(el.setUiScale.value);
      el.valUiScale.textContent = `${draft.uiScale}%`;
      applyAppearance(draft);
    });
    el.setHomeProfileScale?.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.homeProfileScale = Number(el.setHomeProfileScale.value);
      el.valHomeProfileScale.textContent = `${draft.homeProfileScale}%`;
      applyAppearance(draft);
    });
    el.setHomeNameScale?.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.homeNameScale = Number(el.setHomeNameScale.value);
      el.valHomeNameScale.textContent = `${draft.homeNameScale}%`;
      applyAppearance(draft);
    });
    el.setHomeNoteScale?.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.homeNoteScale = Number(el.setHomeNoteScale.value);
      el.valHomeNoteScale.textContent = `${draft.homeNoteScale}%`;
      applyAppearance(draft);
    });
    el.setHomeBtnScale?.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.homeBtnScale = Number(el.setHomeBtnScale.value);
      el.valHomeBtnScale.textContent = `${draft.homeBtnScale}%`;
      applyAppearance(draft);
    });
    el.setChatAvatarScale?.addEventListener("input", () => {
      const draft = ensureDraft();
      draft.chatAvatarScale = Number(el.setChatAvatarScale.value);
      el.valChatAvatarScale.textContent = `${draft.chatAvatarScale}%`;
      applyAppearance(draft);
    });
    $("#btn-save-size").addEventListener("click", async () => {
      const fontSize = getFontSize(el.setFontSize.value);
      const uiScale = getUiScale(el.setUiScale.value);
      const homeProfileScale = getHomeProfileScale(el.setHomeProfileScale && el.setHomeProfileScale.value);
      const homeNameScale = getHomeNameScale(el.setHomeNameScale && el.setHomeNameScale.value);
      const homeNoteScale = getHomeNoteScale(el.setHomeNoteScale && el.setHomeNoteScale.value);
      const homeBtnScale = getHomeBtnScale(el.setHomeBtnScale && el.setHomeBtnScale.value);
      const chatAvatarScale = getChatAvatarScale(el.setChatAvatarScale && el.setChatAvatarScale.value);
      const ok = await save("main", { ...mainSettings(), fontSize, uiScale, homeProfileScale, homeNameScale, homeNoteScale, homeBtnScale, chatAvatarScale }, "글씨·전체 크기를 저장했어요");
      if (ok && state.previewDraft) {
        state.previewDraft.fontSize = fontSize;
        state.previewDraft.uiScale = uiScale;
        state.previewDraft.homeProfileScale = homeProfileScale;
        state.previewDraft.homeNameScale = homeNameScale;
        state.previewDraft.homeNoteScale = homeNoteScale;
        state.previewDraft.homeBtnScale = homeBtnScale;
        state.previewDraft.chatAvatarScale = chatAvatarScale;
      }
    });
    $("#btn-reset-size").addEventListener("click", async () => {
      const ok = await save("main", { ...mainSettings(), fontSize: 17, uiScale: 100, homeProfileScale: 100, homeNameScale: 100, homeNoteScale: 100, homeBtnScale: 100, chatAvatarScale: 85 }, "크기를 기본값으로 바꿨어요");
      if (ok) {
        if (state.previewDraft) {
          state.previewDraft.fontSize = 17;
          state.previewDraft.uiScale = 100;
          state.previewDraft.homeProfileScale = 100;
          state.previewDraft.homeNameScale = 100;
          state.previewDraft.homeNoteScale = 100;
          state.previewDraft.homeBtnScale = 100;
          state.previewDraft.chatAvatarScale = 85;
        }
        syncSettingsUI(
          state.previewDraft ? state.previewDraft.theme : getTheme(),
          17,
          100,
          100,
          100,
          100,
          100,
          85,
          (state.previewDraft && state.previewDraft.effect) || setting("effect")
        );
        applyAppearance(state.previewDraft);
      }
    });

    // 설정 - 테마 프리셋 & 컬러 팔레트 (실시간 미리보기 + 저장)
    ImageCropper.bind();
    Palette.bind();
    ShareImage.bind();
    Bgm.bind();

    // 설정 - 아티스트 비밀번호 변경
    const pwForm = $("#pw-change-form");
    const pwCur = $("#set-pw-current");
    const pwNew = $("#set-pw-new");
    const pwConfirm = $("#set-pw-confirm");
    const pwErr = $("#pw-change-error");
    const pwBtn = $("#btn-change-password");
    if (pwForm) {
      [pwCur, pwNew, pwConfirm].forEach((inp) => {
        inp?.addEventListener("input", () => { if (pwErr) pwErr.hidden = true; });
      });
      pwForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!state.store || !state.store.changePassword) return;
        const cur = pwCur.value;
        const next = pwNew.value;
        const conf = pwConfirm.value;
        const showErr = (msg) => {
          pwErr.textContent = msg;
          pwErr.hidden = false;
        };
        if (!cur) return showErr("현재 비밀번호를 입력해 주세요.");
        if (next.length < 6) return showErr("새 비밀번호는 6자 이상으로 입력해 주세요.");
        if (next !== conf) return showErr("새 비밀번호 확인이 일치하지 않아요.");
        if (next === cur) return showErr("현재 비밀번호와 다른 비밀번호를 입력해 주세요.");

        pwErr.hidden = true;
        pwBtn.disabled = true;
        pwBtn.textContent = "변경 중…";
        try {
          await state.store.changePassword(cur, next);
          pwCur.value = "";
          pwNew.value = "";
          pwConfirm.value = "";
          toast("비밀번호를 바꿨어요 🔐");
        } catch (err) {
          console.error(err);
          showErr(err.message || "비밀번호를 바꾸지 못했어요.");
        } finally {
          pwBtn.disabled = false;
          pwBtn.textContent = "비밀번호 변경";
        }
      });
    }
    $$(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = THEME_PRESETS[btn.dataset.preset];
        if (!preset) return;
        const draft = ensureDraft();
        draft.theme = { ...preset.theme };
        draft.themeAlpha = { ...DEFAULT_ALPHA };
        draft.effect = preset.effect;
        syncSettingsUI(draft.theme, draft.fontSize, draft.uiScale, draft.homeProfileScale, draft.homeNameScale, draft.homeNoteScale, draft.homeBtnScale, draft.chatAvatarScale, draft.effect);
        applyAppearance(draft);
        Effects.set(draft.effect);
        toast("미리보기 적용됨 · '색상 저장'을 누르면 반영돼요");
      });
    });
    $("#btn-save-theme").addEventListener("click", async () => {
      const theme = getTheme(state.previewDraft && state.previewDraft.theme);
      const themeAlpha = getThemeAlpha(state.previewDraft && state.previewDraft.themeAlpha);
      const checkedEffect = document.querySelector('input[name="effect"]:checked');
      const effect = checkedEffect ? checkedEffect.value : setting("effect");
      const ok = await save("main", { ...mainSettings(), theme, themeAlpha, effect }, "색상과 투명도를 저장했어요");
      if (ok) {
        state.previewDraft = null;
      }
    });
    $("#btn-reset-theme").addEventListener("click", async () => {
      const ok = await save("main", { ...mainSettings(), theme: { ...DEFAULT_THEME }, themeAlpha: { ...DEFAULT_ALPHA } }, "색상과 투명도를 기본값으로 바꿨어요");
      if (ok) {
        if (state.previewDraft) {
          state.previewDraft.theme = { ...DEFAULT_THEME };
          state.previewDraft.themeAlpha = { ...DEFAULT_ALPHA };
        }
        syncSettingsUI(
          { ...DEFAULT_THEME },
          state.previewDraft ? state.previewDraft.fontSize : getFontSize(),
          state.previewDraft ? state.previewDraft.uiScale : getUiScale(),
          state.previewDraft ? state.previewDraft.homeProfileScale : getHomeProfileScale(),
          state.previewDraft ? state.previewDraft.homeNameScale : getHomeNameScale(),
          state.previewDraft ? state.previewDraft.homeNoteScale : getHomeNoteScale(),
          state.previewDraft ? state.previewDraft.homeBtnScale : getHomeBtnScale(),
          state.previewDraft ? state.previewDraft.chatAvatarScale : getChatAvatarScale(),
          (state.previewDraft && state.previewDraft.effect) || setting("effect")
        );
        applyAppearance(state.previewDraft);
      }
    });

    // 이미지 업로드 / 초기화 (프로필 · 프로필 배경 · 채팅 배경 모두 크기·위치 편집기 지원)
    const IMAGE_CROP_OPTS = {
      profile: { title: "프로필 사진 크기·위치 조정", shape: "circle", aspect: 1, outW: 480, outH: 480, maxChars: 900000 },
      homeBg: { title: "프로필 배경 크기·위치 조정", shape: "rect", aspect: 9 / 16, outW: 720, outH: 1280, maxChars: 900000 },
      chatBg: { title: "채팅 배경 크기·위치 조정", shape: "rect", aspect: 9 / 16, outW: 720, outH: 1280, maxChars: 900000 },
    };
    $$("input[data-image]").forEach((input) => {
      input.addEventListener("change", async () => {
        const file = input.files[0];
        input.value = "";
        if (!file) return;
        const key = input.dataset.image;
        try {
          const data = await ImageCropper.open(file, IMAGE_CROP_OPTS[key] || IMAGE_CROP_OPTS.profile);
          if (!data) return;
          toast("사진을 올리는 중…", 10000);
          save(key, { data });
        } catch (err) {
          toast(err.message || "사진을 올리지 못했어요.");
        }
      });
    });
    $$("[data-reset]").forEach((btn) => {
      btn.addEventListener("click", () => save(btn.dataset.reset, { data: "" }, "기본값으로 바꿨어요"));
    });

    window.addEventListener("resize", () => Effects.resize());
  }

  /* ---------------- 화면 효과 (눈 / 벚꽃 / 가을 낙엽) ---------------- */
  const Effects = (function () {
    const canvas = $("#effect-canvas");
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let kind = "none";
    let parts = [];
    let raf = 0;
    let lastTime = 0;
    let w = 0;
    let h = 0;

    // 눈 효과용 부드러운 보케/모션블러 스프라이트 (coolcatbymaum 느낌의 3레이어 시네마틱 눈)
    const snowSprites = (function buildSnowSprites() {
      const makeGlow = (size, innerStop, midAlpha) => {
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const g = c.getContext("2d");
        const half = size / 2;
        const grad = g.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(innerStop, `rgba(244, 250, 255, ${midAlpha})`);
        grad.addColorStop(1, "rgba(230, 244, 255, 0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return c;
      };
      return {
        far: makeGlow(24, 0.35, 0.55),
        mid: makeGlow(40, 0.3, 0.48),
        bokeh: makeGlow(96, 0.45, 0.36),
      };
    })();

    const AUTUMN_PALETTES = {
      maple: ["#c93b28", "#df5a2b", "#b83622", "#e06d2e"],
      ginkgo: ["#f2bf38", "#e5a324", "#f6d15d", "#d99220"],
      leaf: ["#d1622a", "#a64522", "#d9892a", "#bc5324"],
    };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnSnow(p, anywhere, idx, total) {
      const roll = Math.random();
      let layer;
      if (roll < 0.66) layer = 0;      // 원경: 가늘고 은은한 눈줄기
      else if (roll < 0.94) layer = 1; // 중경: 부드러운 타원 눈송이
      else layer = 2;                  // 근경: 아웃포커싱 보케 눈방울

      p.layer = layer;
      p.x = (anywhere && total) ? ((idx + Math.random()) / total) * w : Math.random() * w;
      p.y = anywhere ? Math.random() * h : -20 - Math.random() * 45;

      if (layer === 0) {
        p.rw = 2.0 + Math.random() * 2.2;
        p.rh = p.rw * (1.7 + Math.random() * 0.8);
        p.vy = 1.15 + Math.random() * 0.85;
        p.alpha = 0.16 + Math.random() * 0.22;
      } else if (layer === 1) {
        p.rw = 4.2 + Math.random() * 3.8;
        p.rh = p.rw * (1.45 + Math.random() * 0.65);
        p.vy = 2.05 + Math.random() * 1.25;
        p.alpha = 0.32 + Math.random() * 0.26;
      } else {
        const size = 18 + Math.random() * 22;
        p.rw = size;
        p.rh = size * (1.05 + Math.random() * 0.25);
        p.vy = 3.4 + Math.random() * 1.6;
        p.alpha = 0.14 + Math.random() * 0.18;
      }

      // 12~15도 우하향 대각선 낙하 (coolcatbymaum 스타일) + 좌우 래핑으로 한쪽 쏠림 방지
      const slope = 0.21 + Math.random() * 0.06;
      p.vx = p.vy * slope;
      p.angle = -Math.atan2(p.vx, p.vy);
      p.driftPhase = Math.random() * Math.PI * 2;
      p.driftAmp = layer === 2 ? 0.18 : 0.08 + Math.random() * 0.1;
      return p;
    }

    function spawnSakura(p, anywhere, idx, total) {
      const depth = Math.random();
      p.x = (anywhere && total) ? ((idx + Math.random()) / total) * w : Math.random() * w;
      p.y = anywhere ? Math.random() * h : -18 - Math.random() * 36;
      p.r = 4.8 + depth * 5.4;
      p.vy = 0.52 + depth * 0.72;
      // 좌우 균형 잡힌 산들바람 (한쪽으로 치우치지 않도록 양방향 분포)
      p.vx = (Math.random() - 0.5) * 0.44;
      p.phase = Math.random() * Math.PI * 2;
      p.swaySpeed = 0.016 + Math.random() * 0.018;
      p.swayAmp = 0.4 + Math.random() * 0.55;
      p.rot = Math.random() * Math.PI * 2;
      p.vr = (Math.random() - 0.5) * 0.045;
      p.alpha = 0.48 + depth * 0.44;
      p.tint = Math.random() < 0.5 ? "255, 190, 212" : "255, 214, 228";
      return p;
    }

    function spawnAutumn(p, anywhere, idx, total) {
      const depth = Math.random();
      const shapes = ["maple", "ginkgo", "leaf"];
      const shapeRoll = Math.random();
      p.shape = shapeRoll < 0.48 ? shapes[0] : shapeRoll < 0.8 ? shapes[1] : shapes[2];
      const palette = AUTUMN_PALETTES[p.shape];
      p.color = palette[Math.floor(Math.random() * palette.length)];

      p.x = (anywhere && total) ? ((idx + Math.random()) / total) * w : Math.random() * w;
      p.y = anywhere ? Math.random() * h : -22 - Math.random() * 50;
      p.size = 7.5 + depth * 8.5;
      p.vy = 0.62 + depth * 0.9;
      // 좌우 균형 잡힌 가을바람 (화면 전체에 고르게 퍼지도록 양방향)
      p.vx = (Math.random() - 0.5) * 0.42;
      p.swayPhase = Math.random() * Math.PI * 2;
      p.swaySpeed = 0.015 + Math.random() * 0.02;
      p.swayAmp = 0.42 + Math.random() * 0.68;
      p.flipPhase = Math.random() * Math.PI * 2;
      p.flipSpeed = 0.022 + Math.random() * 0.032;
      p.rot = Math.random() * Math.PI * 2;
      p.vr = (Math.random() - 0.5) * 0.035;
      p.alpha = 0.5 + depth * 0.42;
      return p;
    }

    function spawn(p, anywhere, idx, total) {
      if (kind === "snow") return spawnSnow(p, anywhere, idx, total);
      if (kind === "autumn") return spawnAutumn(p, anywhere, idx, total);
      return spawnSakura(p, anywhere, idx, total);
    }

    function drawSnowFlake(p) {
      const sprite = p.layer === 0 ? snowSprites.far : p.layer === 1 ? snowSprites.mid : snowSprites.bokeh;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.drawImage(sprite, -p.rw * 0.5, -p.rh * 0.5, p.rw, p.rh);
      ctx.restore();
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.52 + 0.48 * Math.abs(Math.sin(p.phase)));
      ctx.beginPath();
      const r = p.r;
      ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r * 1.1, -r * 0.9, r * 0.9, r * 0.7, 0, r);
      ctx.bezierCurveTo(-r * 0.9, r * 0.7, -r * 1.1, -r * 0.9, 0, -r);
      ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
      ctx.fill();
      ctx.restore();
    }

    function drawMapleLeaf(s) {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.22, -s * 0.42);
      ctx.lineTo(s * 0.88, -s * 0.54);
      ctx.lineTo(s * 0.52, -s * 0.08);
      ctx.lineTo(s * 0.96, s * 0.2);
      ctx.lineTo(s * 0.34, s * 0.32);
      ctx.lineTo(s * 0.44, s * 0.74);
      ctx.lineTo(0, s * 0.5);
      ctx.lineTo(-s * 0.44, s * 0.74);
      ctx.lineTo(-s * 0.34, s * 0.32);
      ctx.lineTo(-s * 0.96, s * 0.2);
      ctx.lineTo(-s * 0.52, -s * 0.08);
      ctx.lineTo(-s * 0.88, -s * 0.54);
      ctx.lineTo(-s * 0.22, -s * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, s * 0.5);
      ctx.lineTo(0, s * 0.95);
      ctx.lineWidth = Math.max(0.8, s * 0.1);
      ctx.stroke();
    }

    function drawGinkgoLeaf(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.quadraticCurveTo(-s * 0.95, s * 0.1, -s * 0.85, -s * 0.55);
      ctx.quadraticCurveTo(-s * 0.4, -s * 0.95, -s * 0.06, -s * 0.68);
      ctx.lineTo(0, -s * 0.45);
      ctx.lineTo(s * 0.06, -s * 0.68);
      ctx.quadraticCurveTo(s * 0.4, -s * 0.95, s * 0.85, -s * 0.55);
      ctx.quadraticCurveTo(s * 0.95, s * 0.1, 0, s * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, s * 0.62);
      ctx.lineTo(0, s * 1.05);
      ctx.lineWidth = Math.max(0.8, s * 0.09);
      ctx.stroke();
    }

    function drawAutumnOvalLeaf(s) {
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 0.75, s * 0.45, 0, s * 0.85);
      ctx.bezierCurveTo(-s * 0.75, s * 0.45, -s * 0.85, -s * 0.45, 0, -s);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.75);
      ctx.lineTo(0, s * 1.05);
      ctx.lineWidth = Math.max(0.7, s * 0.08);
      ctx.stroke();
    }

    function drawAutumnLeaf(p) {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const flipX = Math.cos(p.flipPhase);
      const flipY = 0.55 + 0.45 * Math.abs(Math.sin(p.flipPhase * 0.7));
      ctx.scale(Math.sign(flipX || 1) * Math.max(0.28, Math.abs(flipX)), flipY);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "rgba(85, 32, 12, 0.45)";
      ctx.shadowColor = "rgba(35, 14, 4, 0.22)";
      ctx.shadowBlur = 3;

      if (p.shape === "maple") drawMapleLeaf(p.size);
      else if (p.shape === "ginkgo") drawGinkgoLeaf(p.size);
      else drawAutumnOvalLeaf(p.size);

      ctx.restore();
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!el.chat.classList.contains("is-active")) {
        lastTime = now;
        return;
      }
      if (!w || !h) resize();
      const dt = lastTime ? Math.min(2.2, (now - lastTime) / 16.667) : 1;
      lastTime = now;

      ctx.clearRect(0, 0, w, h);

      if (kind === "snow") {
        for (const p of parts) {
          p.driftPhase += 0.018 * dt;
          p.x += (p.vx + Math.sin(p.driftPhase) * p.driftAmp) * dt;
          p.y += p.vy * dt;
          if (p.x > w + 40) p.x = -40;
          else if (p.x < -40) p.x = w + 40;
          if (p.y > h + 44) spawnSnow(p, false);
          drawSnowFlake(p);
        }
      } else if (kind === "autumn") {
        for (const p of parts) {
          p.swayPhase += p.swaySpeed * dt;
          p.flipPhase += p.flipSpeed * dt;
          p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt;
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          if (p.x > w + 28) p.x = -28;
          else if (p.x < -28) p.x = w + 28;
          if (p.y > h + 30) spawnAutumn(p, false);
          drawAutumnLeaf(p);
        }
      } else {
        for (const p of parts) {
          p.phase += p.swaySpeed * dt;
          p.x += (p.vx + Math.sin(p.phase) * p.swayAmp) * dt;
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          if (p.x > w + 22) p.x = -22;
          else if (p.x < -22) p.x = w + 22;
          if (p.y > h + 24) spawnSakura(p, false);
          drawPetal(p);
        }
      }
    }

    function set(next) {
      const normalized = ["none", "snow", "sakura", "autumn"].includes(next) ? next : "none";
      if (normalized === kind) return;
      kind = normalized;
      canvas.classList.toggle("is-snow", kind === "snow");
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, w, h);
      parts = [];
      lastTime = 0;
      if (kind === "none" || reduceMotion) return;
      resize();
      const count = kind === "snow" ? 175 : kind === "autumn" ? 48 : 44;
      for (let i = 0; i < count; i++) parts.push(spawn({}, true, i, count));
      raf = requestAnimationFrame(frame);
    }

    return { set, resize: () => { if (kind !== "none") resize(); } };
  })();

  /* ---------------- 시작 ---------------- */
  async function init() {
    if (config.siteTitle) document.title = config.siteTitle;
    bindEvents();

    // 직전 방문 캐시가 있으면 즉시 그려서 고양이 사진 깜빡임·지연 제거
    const cached = readCache();
    if (cached) {
      state.remote = cached;
      finishBoot();
    } else {
      // 첫 방문이라도 오프라인 등에서 영구 스켈레톤에 빠지지 않도록 안전장치
      setTimeout(() => {
        if (!state.settingsReady) {
          finishBoot();
          applySettings();
        }
      }, 4500);
    }

    applySettings();
    scheduleBubble();

    if (location.hash === "#chat") {
      history.replaceState(null, "", location.pathname + location.search);
      showChat(true);
    }

    try {
      state.store = await window.createStore(config);
    } catch (err) {
      console.error(err);
      finishBoot();
      applySettings();
      state.loadError = "서버에 연결하지 못했어요.\n인터넷 연결이나 config.js 의 Firebase 설정을 확인해 주세요.";
      renderMessages();
      return;
    }

    if (state.store.mode === "demo") {
      const hint = make("p", "field-error", `데모 모드예요 · 비밀번호: ${config.demoPassword} (config.js 에서 변경)`);
      hint.style.color = "#8b8f98";
      el.loginPw.after(hint);
      console.info("[bubble] 데모 모드: Firebase 설정이 비어 있어 이 브라우저에만 저장돼요.");
    }

    setTimeout(() => {
      if (!state.loaded && !state.loadError) {
        state.loadingSlow = true;
        renderMessages();
      }
    }, 8000);

    state.store.onSettings(
      (all) => {
        state.remote = all || {};
        writeCache(state.remote);
        finishBoot();
        applySettings();
      },
      (err) => {
        console.error("설정 불러오기 실패", err);
        finishBoot();
        applySettings();
      }
    );
    state.store.onMessages(
      (list) => {
        state.loaded = true;
        state.loadError = "";
        state.messages = list.slice().sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        renderMessages();
      },
      (err) => {
        console.error("메시지 불러오기 실패", err);
        state.loadError = "메시지를 불러오지 못했어요.\nFirebase 보안 규칙(firestore.rules)을 게시했는지 확인해 주세요.";
        renderMessages();
      }
    );
    state.store.onAuth(setArtist);
  }

  init();
})();
