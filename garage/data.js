/*
  가라지 데이터 파일 — 운영자가 직접 고치는 곳
  ------------------------------------------------
  · 문구, 색, 휠, 옵션, 관련 기사는 모두 여기서 바꿉니다. 디자인 코드는 index.html에 있습니다.
  · 따옴표(' ') 안의 글자만 바꾸면 됩니다. 쉼표와 괄호는 그대로 두세요.
  · verified: true  → 출처를 확인한 값  /  false → 화면에 "확인 중"으로 표시됩니다.
  · 다음 달 차를 올릴 때는 cars 목록 맨 앞에 새 차를 추가하고, archive에 한 줄을 더합니다.
*/
window.GARAGE = {
  month: '2027년 1월',
  car: {
    id: 'w202',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    chassis: 'W202',
    years: '1993–2000',
    body: '4도어 세단',
    intro: '첫 C-Class. 각벤츠의 막내로만 기억하기엔 아까운 차다. 같은 차체로 Classic, Esprit, Elegance, Sport 네 가지 취향을 나눠 팔았고, 1994년에는 이 차를 닮은 AMG 경주차가 DTM 챔피언이 됐다.',
    article: { title: '당신이 생각하는 벤츠는 아닐지도 모른다, W202', series: 'INSIGHT' }
  },

  /* 도장: 1997 Mercedes 컬러표 기준 (운영자 제공)
     code = 차체(Exterior) 컬러 코드, glasurit = 도료 회사 코드
     hex는 스캔한 표에서 뽑은 근사색이라 실제 차와 다르면 hex만 고치면 된다. */
  paints: [
    { id: 'photo', name: '베릴 블루', en: 'Beryl Blue', code: '888', glasurit: '', hex: '#8fb3bb', original: true },
    { id: '040', name: '블랙', en: 'Black', code: '040', glasurit: 'MB-040', hex: '#202023' },
    { id: '149', name: '폴라 화이트', en: 'Polar White', code: '149', glasurit: 'MB-149', hex: '#f4f4f2' },
    { id: '189', name: '블랙 오팔', en: 'Black Opal Met', code: '189', glasurit: 'MB-189', hex: '#283240' },
    { id: '269', name: '브릴리언트 에메랄드', en: 'Brilliant Emerald Mica', code: '269', glasurit: 'MB-269', hex: '#1a2f3b' },
    { id: '272', name: '사이프러스', en: 'Cypress Met', code: '272', glasurit: 'MB-272', hex: '#233b3d' },
    { id: '339', name: '로열 인디고', en: 'Royal Indigo Met', code: '339', glasurit: 'MB-339', hex: '#22253a' },
    { id: '366', name: '아주어 블루', en: 'Azure Blue Met', code: '366', glasurit: 'MB-366', hex: '#161f3e' },
    { id: '572', name: '루비', en: 'Ruby Met', code: '572', glasurit: 'MB-572', hex: '#52222c' },
    { id: '582', name: '임페리얼 레드', en: 'Imperial Red', code: '582', glasurit: 'MB-582', hex: '#990720' },
    { id: '702', name: '스모크 실버', en: 'Smoke Silver Met', code: '702', glasurit: 'MB-702', hex: '#b6b5b3' },
    { id: '721', name: '문스톤 그레이', en: 'Moonstone Gray Met', code: '721', glasurit: 'MB-721', hex: '#5d606c' },
    { id: '744', name: '브릴리언트 실버', en: 'Brilliant Silver Met', code: '744', glasurit: 'MB-744', hex: '#c3c7cc' },
    { id: '891', name: '아스펜 그린', en: 'Aspen Green Met', code: '891', glasurit: 'MB-891', hex: '#2c3f40' },
    { id: '904', name: '미드나이트 블루', en: 'Midnight Blue', code: '904', glasurit: 'MB-904', hex: '#24242f' }
  ],

  /* 실사 이미지: 배경을 지운 차 사진 + 마스크(빨강 = 차체, 초록 = 아래쪽 클래딩)
     lumaBody, lumaClad는 사진 속 원래 밝기 기준값. hubs는 휠 중심 좌표(휠 교체용) */
  photo: { src: 'assets/w202.png', mask: 'assets/w202-mask.png', w: 1085, h: 392,
           lumaBody: 118, lumaClad: 79, hubs: [[164.5, 299.1, 54], [831.7, 304.4, 55.2]], rim: 52,
           tyre: [77.5, 79], pxPerMm: 0.248,
           thumb: [165.6, 299.1, 52.5] },   /* 순정 휠 썸네일: 가운데(허브가 정중앙에 보이게) x, y, 반지름 */   /* tyre = 타이어 바깥 반지름(차고 조절 때 휠과 차체를 나누는 원), pxPerMm = 휠베이스 2690mm가 사진에서 667px */   /* 휠 중심 x, y, 15인치 휠 반지름(인치가 크면 비례해서 키움) */

  /* 휠: inPhoto가 true인 휠만 고를 수 있어요. img가 있으면 사진 속 휠 자리에 그 휠을 얹어요(원형으로 오린 정면 PNG) */
  wheels: [
    { id: 'oem8',  style: '8hole',  inch: 15, name: '8홀 알로이',   era: 'W202 순정', inPhoto: true,
      note: '구멍 여덟 개짜리 15인치 순정 휠. 지금 사진 속 차가 끼고 있는 휠이다.', verified: true },
    { id: 'deneb', style: 'deneb',  inch: 15, name: 'Deneb',        era: '벤츠 순정', inPhoto: true, img: 'assets/wheel-deneb.png',
      note: '굽은 창 다섯 개가 바람개비처럼 도는 15인치 휠. 휠 사진은 운영자 촬영.', verified: false },
    { id: 'gulli', style: 'gulli',  inch: 15, name: '굴리데켈',     era: '벤츠 W124·W201', inPhoto: true, img: 'assets/wheel-gulli.png',
      note: '구멍 15개가 맨홀 뚜껑을 닮아 붙은 별명. W202보다 한 세대 앞선 벤츠의 얼굴이다.', verified: true },
    { id: 'cap',   style: 'cap',    inch: 15, name: '15인치 휠캡',  era: '벤츠 순정 휠캡', inPhoto: true, img: 'assets/wheel-cap.png',
      note: '철제 휠 위에 씌우는 플라스틱 휠캡. 바람개비처럼 다섯 갈래로 뻗은 홈이 Deneb와 닮았다.', verified: false },
    { id: 'toliman', style: 'toliman', inch: 16, name: '톨리만',    era: '벤츠 순정', inPhoto: true, img: 'assets/wheel-toliman.png',
      note: '눈물방울 모양 창 일곱 개를 두른 16인치 휠. 별 이름을 붙이던 그 시절 벤츠 휠의 계보에 있다.', verified: false },
    { id: 'aero2', style: 'aero2',  inch: 17, name: 'AMG 에어로 II 모노블록', era: 'AMG', inPhoto: true, img: 'assets/wheel-aero2.png',
      note: '창 다섯 개를 뚫은 한 덩어리 17인치 휠에 폴리시드 림을 둘렀다. 15인치 순정보다 휠이 커지고 타이어 옆면은 얇아진다.', verified: false },
  ],

  /* 차고: drop은 이름에 적힌 mm, look은 화면에서 실제로 내리는 mm (없으면 drop만큼) */
  heights: [
    { id: 'stock', name: '순정',          drop: 0 },
    { id: 'sport', name: 'Sport −25mm',   drop: 25, note: 'Esprit와 Sport 트림은 일반 모델보다 25mm 낮다.' },
    { id: 'low',   name: '로우다운 −50mm', drop: 50, look: 70 },
    { id: 'stance', name: '스탠스 −70mm', drop: 70, look: 100 }
  ],

  /* 개별 파츠 */
  parts: [
    { id: 'lip',     group: '에어로',   name: '프런트 립' },
    { id: 'skirt',   group: '에어로',   name: '사이드 스커트' },
    { id: 'ducktail',group: '에어로',   name: '트렁크 스포일러' },
    { id: 'wing',    group: '에어로',   name: '리어 윙' },
    { id: 'stripe',  group: '데칼',     name: '사이드 스트라이프' },
    { id: 'number',  group: '데칼',     name: '레이싱 넘버' },
    { id: 'rack',    group: '액세서리', name: '루프랙' },
    { id: 'flap',    group: '액세서리', name: '머드플랩' }
  ],

  /* 튜너 스타일: 상표 로고는 그리지 않고 실루엣만 참고한다 */
  tuners: [
    { id: 'none',     name: '순정',            parts: [] },
    { id: 'amg',      name: 'AMG 스타일',      parts: ['lip', 'skirt'],                 height: 'sport' },
    { id: 'brabus',   name: 'Brabus 스타일',   parts: ['lip', 'skirt', 'ducktail'],     height: 'sport' },
    { id: 'lorinser', name: 'Lorinser 스타일', parts: ['skirt', 'ducktail'] },
    { id: 'dtm',      name: 'DTM 스타일',      parts: ['lip', 'skirt', 'wing', 'number', 'stripe'], height: 'low' }
  ],

  /* 관련 기사: when에 적힌 선택을 하면 위로 올라옵니다 (always = 항상 표시) */
  articles: [
    { when: 'always', series: 'INSIGHT', title: '당신이 생각하는 벤츠는 아닐지도 모른다, W202', status: 'live',
      teaser: '삼각형 테일램프는 디자인과 생산 효율을 함께 노린 아이디어였다.',
      url: 'https://www.instagram.com/p/DgjiYsJE43U/' }   /* url: 이 글이 있는 주소(인스타그램 게시물이나 매거진 글). 넣으면 카드를 눌러 새 창으로 열려요. 비우면 누를 수 없는 카드 */
  ],

  /* 이달의 차 아카이브 */
  archive: [
    { month: '2027.01', name: 'Mercedes-Benz W202', current: true }
  ],
  nextNote: '다음 차는 2월에 공개돼요.',

  /* 다음 차 요청 메시지 상자 */
  request: {
    lead: '다음 차 선정에 직접 참여해 보세요.',
    placeholder: '이 차 해주세요. 예) W124 E500',
    button: '보내기',
    thanks: '보냈어요. 다음 차를 고를 때 꼭 읽어 볼게요.',
    unavailable: '지금은 메시지를 보낼 수 없어요. 잠시 뒤에 다시 시도해 주세요.'
  }
};
