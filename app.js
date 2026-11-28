/* =========================================================
   버블 채팅 — 화면 동작
   ========================================================= */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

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
    homeNote: $("#home-note"),
    homeNoteText: $("#home-note-text"),
    setNote: $("#set-note"),
    setNickname: $("#set-nickname"),
    setBubble: $("#set-bubble"),
    toast: $("#toast"),
  };

  const state = {
    store: null,
    loaded: false,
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
  };

  /* ---------------- 설정값 ---------------- */
  const imageOf = (docData) => {
    const d = docData && docData.data;
    return typeof d === "string" && d.startsWith("data:image/") ? d : "";
  };
  const mainSettings = () => state.remote.main || {};

  function setting(key) {
    const r = state.remote;
    switch (key) {
      case "nickname": return mainSettings().nickname || config.nickname || "아티스트";
      case "effect": return mainSettings().effect || "none";
      case "note": return (r.note && typeof r.note.text === "string" && r.note.text.trim()) || "";
      case "profile": return imageOf(r.profile) || config.profileImage || "assets/profile.svg";
      case "homeBg": return imageOf(r.homeBg) || config.homeBackground || "";
      case "chatBg": return imageOf(r.chatBg) || config.chatBackground || "";
      default: return "";
    }
  }

  function setBackground(node, url) {
    node.style.backgroundImage = url ? `url("${String(url).replace(/"/g, "%22")}")` : "";
    node.classList.toggle("has-image", !!url);
  }

  function applySettings() {
    const nick = setting("nickname");
    $$(".js-nickname").forEach((n) => { n.textContent = nick; });
    $$(".js-avatar").forEach((img) => { img.src = setting("profile"); });
    $$(".js-bubble-label").forEach((n) => { n.textContent = config.bubbleLabel || "bubble"; });
    setBackground($(".js-home-bg"), setting("homeBg"));
    setBackground($(".js-chat-bg"), setting("chatBg"));
    Effects.set(setting("effect"));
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
  // 휴대폰 화면을 껐다 켜면 타이머가 늦을 수 있어서 다시 계산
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
    // 팬 화면: 아티스트 = 왼쪽, 팬 = 오른쪽 / 아티스트 화면: 반대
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
      img.src = setting("profile");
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
      box.appendChild(make("p", "empty-state", "아직 메시지가 없어요.\n첫 메시지를 보내 보세요 🫧"));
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

  // 사진 크기 한도 (글자 수 기준). 팬 사진은 보안 규칙(firestore.rules)의 300000 과 맞춰야 해요.
  const FAN_IMAGE_MAX = 290000;    // 약 200KB
  const ARTIST_IMAGE_MAX = 900000; // 약 650KB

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

  /* 사진 줄이기: Firestore 문서 한 개는 1MB 제한이 있어서 900KB 이하로 맞춰요 */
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
    el.searchInput.focus(); // 바로 focus 해야 아이폰에서 키보드가 올라와요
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
    // 최신 메시지(아래쪽)부터 보여 줘요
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
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  const allModals = () => [el.loginModal, el.sheetModal, el.settingsModal, el.viewerModal];
  const openModals = () => allModals().filter((m) => !m.hidden);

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

  /* ---------------- 설정 (아티스트) ---------------- */
  function openSettings(focusField) {
    closeMenu();
    el.setNote.value = setting("note");
    el.setNickname.value = setting("nickname");
    el.setBubble.value = bubbleCount();
    const effect = setting("effect");
    $$('input[name="effect"]').forEach((r) => { r.checked = r.value === effect; });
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
      // 한글 입력 중(isComposing)에는 Enter 로 보내지 않아요 (마지막 글자 두 번 전송 방지)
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

    // 메시지 탭 (아티스트: 답장/삭제 메뉴, 팬: 사진 크게 보기)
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

    // 모달 닫기 (X 버튼, 바깥 클릭, Esc)
    allModals().forEach((modal) => {
      modal.addEventListener("click", (e) => {
        // 사진 크게 보기는 아무 데나 누르면 닫혀요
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

    // 상태메시지: 아티스트가 말풍선을 누르면 바로 고치기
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

    // 설정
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
      r.addEventListener("change", () => save("main", { ...mainSettings(), effect: r.value }));
    });
    $$("input[data-image]").forEach((input) => {
      input.addEventListener("change", async () => {
        const file = input.files[0];
        input.value = "";
        if (!file) return;
        const key = input.dataset.image;
        try {
          toast("사진을 올리는 중…", 10000);
          const data = await compressImage(file, key === "profile" ? 480 : 1280);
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

  /* ---------------- 눈 / 벚꽃 효과 ---------------- */
  const Effects = (function () {
    const canvas = $("#effect-canvas");
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let kind = "none";
    let parts = [];
    let raf = 0;
    let w = 0;
    let h = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(p, anywhere) {
      const snow = kind === "snow";
      p.x = Math.random() * w;
      p.y = anywhere ? Math.random() * h : -20;
      p.r = snow ? 1.5 + Math.random() * 3 : 5 + Math.random() * 5;
      p.vy = snow ? 0.35 + Math.random() * 0.9 : 0.6 + Math.random() * 0.8;
      p.vx = snow ? (Math.random() - 0.5) * 0.3 : 0.3 + Math.random() * 0.5;
      p.phase = Math.random() * Math.PI * 2;
      p.rot = Math.random() * Math.PI;
      p.vr = (Math.random() - 0.5) * 0.05;
      p.alpha = 0.55 + Math.random() * 0.45;
      return p;
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.phase)));
      ctx.beginPath();
      const r = p.r;
      ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r * 1.1, -r * 0.9, r * 0.9, r * 0.7, 0, r);
      ctx.bezierCurveTo(-r * 0.9, r * 0.7, -r * 1.1, -r * 0.9, 0, -r);
      ctx.fillStyle = `rgba(255, 186, 208, ${p.alpha})`;
      ctx.fill();
      ctx.restore();
    }

    function frame() {
      raf = requestAnimationFrame(frame);
      if (!el.chat.classList.contains("is-active")) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.phase += 0.02;
        p.x += p.vx + Math.sin(p.phase) * (kind === "snow" ? 0.35 : 0.8);
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 20 || p.x > w + 30 || p.x < -30) spawn(p, false);
        if (kind === "snow") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();
        } else {
          drawPetal(p);
        }
      }
    }

    function set(next) {
      if (next === kind) return;
      kind = next;
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, w, h);
      parts = [];
      if (kind === "none" || reduceMotion) return;
      resize();
      const count = kind === "snow" ? 70 : 30;
      for (let i = 0; i < count; i++) parts.push(spawn({}, true));
      raf = requestAnimationFrame(frame);
    }

    return { set, resize: () => { if (kind !== "none") resize(); } };
  })();

  /* ---------------- 시작 ---------------- */
  async function init() {
    if (config.siteTitle) document.title = config.siteTitle;
    bindEvents();
    applySettings();
    scheduleBubble();

    // 새로고침했을 때 #chat 이면 채팅 화면으로 (뒤로 가기는 프로필로)
    if (location.hash === "#chat") {
      history.replaceState(null, "", location.pathname + location.search);
      showChat(true);
    }

    try {
      state.store = await window.createStore(config);
    } catch (err) {
      console.error(err);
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

    // Firebase 설정이 틀리면 에러 없이 계속 기다리기만 해서, 8초 뒤 안내 문구를 보여 줘요
    setTimeout(() => {
      if (!state.loaded && !state.loadError) {
        state.loadingSlow = true;
        renderMessages();
      }
    }, 8000);

    state.store.onSettings(
      (all) => { state.remote = all || {}; applySettings(); },
      (err) => console.error("설정 불러오기 실패", err)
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
