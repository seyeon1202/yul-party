// ─────────────────────────────────────────────
//  사진 설정 파일
//  1) 사진을 photos 폴더에 올린다
//  2) 아래에 파일 이름을 적는다 (따옴표 안, 쉼표로 구분)
//  지원 형식: jpg, jpeg, png, webp, gif  /  한 장에 1~2MB 이하 권장
// ─────────────────────────────────────────────
window.YUL_PHOTOS = {
  // 전광판 사진 (최대 20장, 적은 순서대로 10초씩 나와요)
  screen: [
    "photos/screen4.jpg",
    "photos/screen6.jpg",
  ],

  // 전광판에서 화면에 꽉 차게(살짝 확대해서) 보여줄 사진
  screenFill: [
    "photos/screen4.jpg",
  ],

  // 전광판에서 조금 작게(축소해서) 보여줄 사진: "파일": 크기(1이 기본)
  screenZoom: {
  },

  // 광장 입구 쪽 벽 "유리처럼 케이크 먹기" 포토존 사진 3장
  cakeWall: [
    "photos/cake1.jpg",
    "photos/cake2.jpg",
    "photos/cake3.jpg",
  ],

  // 광장 오른쪽 벽, 입구 쪽 끝 (칼라 꽃 사진 옆) 액자 1장
  frontWall: "photos/front1.jpg",

  // 입구 쪽 벽 오른편 "셀카 포토존" 옆에 붙는 사진
  selfieWall: "photos/selfie1.jpg",

  // 광장 벽 액자 8개 (왼쪽 벽 4개 → 오른쪽 벽 4개 순서, 무대 쪽부터)
  // 비워 두면 전광판 사진으로 채워져요
  wall: [
    "photos/wall2.jpg",
    "photos/wall1.jpg",
    "photos/screen1.jpg",
    "photos/screen3.jpg",
    "photos/wall4.jpg",
    "photos/wall5.jpg",
    "photos/wall6.jpg",
    "photos/wall8.jpg",
  ],

  // 입구 포토존 왼쪽 액자
  zone: "photos/zone-left.jpg",

  // 입구 포토존 오른쪽 액자 (사진이 없으면 "" 로 두세요)
  zone2: "photos/zone-right.jpg",
};
