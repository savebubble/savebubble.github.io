/* =========================================================
   사이트 설정 파일 — 이 파일만 고치면 돼요!
   ========================================================= */
window.SITE_CONFIG = {
  // 브라우저 탭에 보이는 제목
  siteTitle: "버블 🫧",

  // 아티스트 닉네임 (아티스트 모드 > 설정에서도 바꿀 수 있어요)
  nickname: "아티스트",

  // 헤더에 보이는 글자 (bubble 💙 + 520)
  bubbleLabel: "bubble",

  // 버블 숫자: startDate(한국 시간) 날짜에 startCount 였다고 치고,
  // 그 뒤로 매일 자정(00:00 KST)마다 +1 씩 늘어나요.
  // (아티스트 모드 > 설정에서 '오늘 숫자'를 바꾸면 그 값이 우선해요)
  bubble: {
    startCount: 1,
    startDate: "2026-11-28",
  },

  // 기본 이미지 (assets 폴더에 사진을 넣고 경로를 바꿔도 돼요. 비워두면 기본 그라데이션)
  profileImage: "assets/profile.svg",
  homeBackground: "",
  chatBackground: "",

  // ---------------------------------------------------------
  // Firebase 설정 (README.md 의 순서대로 따라 하세요)
  // apiKey 가 비어 있으면 '데모 모드'로 돌아가요:
  //   - 메시지가 이 기기 브라우저에만 저장됨
  //   - 아티스트 비밀번호 = demoPassword
  // ---------------------------------------------------------
  firebase: {
    apiKey: "AIzaSyCWAl9Bv_Zvw_bAqS4GPsZuWXDD8QXHcP4",
    authDomain: "save-285f7.firebaseapp.com",
    projectId: "save-285f7",
    storageBucket: "save-285f7.firebasestorage.app",
    messagingSenderId: "162044329852",
    appId: "1:162044329852:web:794b9aea56fae6392beef9",
  },

  // Firebase Authentication 에 만든 아티스트 계정 이메일
  // (화면에서는 비밀번호만 입력해요)
  artistEmail: "save@artist.com",

  // 데모 모드 전용 비밀번호 (Firebase 연결 후에는 쓰이지 않아요)
  demoPassword: "1234",
};
