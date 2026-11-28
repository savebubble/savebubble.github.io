/* =========================================================
   데이터 저장소
   - Firebase 설정이 있으면: Firestore(메시지/설정) + Auth(아티스트 로그인)
   - 없으면: 데모 모드 (이 브라우저 localStorage 에만 저장)
   ========================================================= */
(function () {
  "use strict";

  const FIREBASE_VERSION = "13.4.0";
  // 화면에 불러올 최근 메시지 수. Firebase 무료 요금제는 하루 읽기 50,000회라서
  // (방문 1번 ≈ 메시지 수만큼 읽기) 너무 크게 잡지 않는 게 좋아요.
  const MESSAGE_LIMIT = 300;

  /* ---------- 데모 모드 ---------- */
  function createDemoStore(config) {
    const MSG_KEY = "bubble-demo-messages";
    const SET_KEY = "bubble-demo-settings";
    const AUTH_KEY = "bubble-demo-artist";
    const PW_KEY = "bubble-demo-password";
    const listeners = { messages: [], settings: [], auth: [] };
    const currentDemoPw = () => localStorage.getItem(PW_KEY) || String(config.demoPassword);

    const read = (key, fallback) => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    };
    const write = (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        throw new Error("저장 공간이 부족해요. 더 작은 사진을 써 주세요.");
      }
    };

    // 처음 열었을 때 보여 줄 예시 대화
    if (localStorage.getItem(MSG_KEY) === null) {
      const now = Date.now();
      write(MSG_KEY, [
        { id: "demo-1", sender: "fan", type: "text", createdAt: now - 3600e3,
          text: "오늘 하루도 고생 많았어요! 날이 많이 추워졌는데 따뜻하게 입고 다녀요 🫧" },
        { id: "demo-2", sender: "artist", type: "reply", createdAt: now - 1800e3,
          replyTo: { id: "demo-1", text: "오늘 하루도 고생 많았어요! 날이 많이 추워졌는데 따뜻하게 입고 다녀요 🫧" },
          text: "헉 다정해라… 🥹 여러분도 감기 조심하고 따뜻한 밤 보내요!" },
      ]);
    }

    const emit = (type) => {
      const payload =
        type === "messages" ? read(MSG_KEY, []) :
        type === "settings" ? read(SET_KEY, {}) :
        sessionStorage.getItem(AUTH_KEY) === "1";
      listeners[type].forEach((cb) => cb(payload));
    };
    const on = (type, cb) => {
      listeners[type].push(cb);
      setTimeout(() => emit(type), 0);
      return () => { listeners[type] = listeners[type].filter((f) => f !== cb); };
    };

    // 다른 탭에서 바뀐 것도 반영
    window.addEventListener("storage", (e) => {
      if (e.key === MSG_KEY) emit("messages");
      if (e.key === SET_KEY) emit("settings");
    });

    const add = (msg) => {
      const list = read(MSG_KEY, []);
      list.push({ id: "m" + Date.now() + Math.random().toString(36).slice(2, 6), createdAt: Date.now(), ...msg });
      write(MSG_KEY, list);
      emit("messages");
    };

    return {
      mode: "demo",
      onMessages: (cb) => on("messages", cb),
      onSettings: (cb) => on("settings", cb),
      onAuth: (cb) => on("auth", cb),
      async sendFan(text) { add({ sender: "fan", type: "text", text }); },
      async sendFanImage(image) { add({ sender: "fan", type: "image", image }); },
      async sendArtist(msg) { add({ sender: "artist", ...msg }); },
      async deleteMessage(id) {
        write(MSG_KEY, read(MSG_KEY, []).filter((m) => m.id !== id));
        emit("messages");
      },
      async saveSettings(key, data) {
        const all = read(SET_KEY, {});
        all[key] = data;
        write(SET_KEY, all);
        emit("settings");
      },
      async login(password) {
        if (password !== currentDemoPw()) return false;
        sessionStorage.setItem(AUTH_KEY, "1");
        emit("auth");
        return true;
      },
      async changePassword(currentPassword, newPassword) {
        if (currentPassword !== currentDemoPw()) {
          throw new Error("현재 비밀번호가 올바르지 않아요.");
        }
        if (String(newPassword || "").length < 6) {
          throw new Error("새 비밀번호는 6자 이상으로 입력해 주세요.");
        }
        localStorage.setItem(PW_KEY, String(newPassword));
      },
      async logout() {
        sessionStorage.removeItem(AUTH_KEY);
        emit("auth");
      },
    };
  }

  /* ---------- Firebase 모드 ---------- */
  async function createFirebaseStore(config) {
    const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
    const [appMod, fs, authMod] = await Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-firestore.js`),
      import(`${base}/firebase-auth.js`),
    ]);

    const app = appMod.initializeApp(config.firebase);
    const db = fs.getFirestore(app);
    const auth = authMod.getAuth(app);
    const messagesCol = fs.collection(db, "messages");
    const artistEmail = String(config.artistEmail || "").trim().toLowerCase();

    const isArtistUser = (user) =>
      !!user && !!user.email && user.email.toLowerCase() === artistEmail;

    return {
      mode: "firebase",

      onMessages(cb, onError) {
        const q = fs.query(messagesCol, fs.orderBy("createdAt"), fs.limitToLast(MESSAGE_LIMIT));
        return fs.onSnapshot(
          q,
          (snap) => {
            cb(snap.docs.map((d) => {
              const data = d.data({ serverTimestamps: "estimate" });
              const ts = data.createdAt;
              return { ...data, id: d.id, createdAt: ts && ts.toMillis ? ts.toMillis() : Date.now() };
            }));
          },
          (err) => onError && onError(err)
        );
      },

      onSettings(cb, onError) {
        return fs.onSnapshot(
          fs.collection(db, "settings"),
          (snap) => {
            const all = {};
            snap.forEach((d) => { all[d.id] = d.data(); });
            cb(all);
          },
          (err) => onError && onError(err)
        );
      },

      onAuth(cb) {
        return authMod.onAuthStateChanged(auth, (user) => cb(isArtistUser(user)));
      },

      async sendFan(text) {
        await fs.addDoc(messagesCol, {
          sender: "fan",
          type: "text",
          text,
          createdAt: fs.serverTimestamp(),
        });
      },

      async sendFanImage(image) {
        await fs.addDoc(messagesCol, {
          sender: "fan",
          type: "image",
          image,
          createdAt: fs.serverTimestamp(),
        });
      },

      async sendArtist(msg) {
        await fs.addDoc(messagesCol, { sender: "artist", ...msg, createdAt: fs.serverTimestamp() });
      },

      async deleteMessage(id) {
        await fs.deleteDoc(fs.doc(db, "messages", id));
      },

      async saveSettings(key, data) {
        await fs.setDoc(fs.doc(db, "settings", key), data);
      },

      async login(password) {
        if (!artistEmail) throw new Error("config.js 에 artistEmail 을 적어 주세요.");
        try {
          const cred = await authMod.signInWithEmailAndPassword(auth, artistEmail, password);
          return isArtistUser(cred.user);
        } catch (err) {
          const code = err && err.code;
          if (code === "auth/too-many-requests") {
            throw new Error("시도가 너무 많아요. 잠시 후 다시 해 주세요.");
          }
          if (code === "auth/network-request-failed") {
            throw new Error("인터넷 연결을 확인해 주세요.");
          }
          return false;
        }
      },

      async changePassword(currentPassword, newPassword) {
        const user = auth.currentUser;
        if (!isArtistUser(user)) {
          throw new Error("아티스트로 로그인한 뒤 다시 시도해 주세요.");
        }
        try {
          const cred = authMod.EmailAuthProvider.credential(artistEmail, currentPassword);
          await authMod.reauthenticateWithCredential(user, cred);
          await authMod.updatePassword(user, newPassword);
        } catch (err) {
          const code = err && err.code;
          if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
            throw new Error("현재 비밀번호가 올바르지 않아요.");
          }
          if (code === "auth/weak-password") {
            throw new Error("새 비밀번호는 6자 이상으로 입력해 주세요.");
          }
          if (code === "auth/too-many-requests") {
            throw new Error("시도가 너무 많아요. 잠시 후 다시 해 주세요.");
          }
          if (code === "auth/network-request-failed") {
            throw new Error("인터넷 연결을 확인해 주세요.");
          }
          throw new Error("비밀번호를 바꾸지 못했어요. 다시 로그인 후 시도해 주세요.");
        }
      },

      async logout() {
        await authMod.signOut(auth);
      },
    };
  }

  window.createStore = async function (config) {
    const isLocalDemo =
      (location.hostname === "localhost" || location.hostname === "127.0.0.1") &&
      new URLSearchParams(location.search).get("demo") === "1";
    const fb = config.firebase || {};
    if (!isLocalDemo && fb.apiKey && fb.projectId) {
      return createFirebaseStore(config);
    }
    return createDemoStore(config);
  };
})();
