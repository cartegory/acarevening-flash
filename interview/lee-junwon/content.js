/* 이 파일의 글과 사진 주소만 고치면 페이지가 바뀝니다.
   사진: src 사진 파일, ratio 가로÷세로, cap 사진 설명(비우면 안 보임) */
window.ARTICLE = {
  series: "INTERVIEW",
  music: { src: "audio/man-of-the-month.mp3", loop: true, volume: 0.8 },  // Man of the Month
  title: ["돌아온", "패션학도"],
  subject: "이준원",

  lede: [
    "3년 전, 아카이브닝은 열아홉 살 고등학생 이준원을 처음 만났다. 스포츠웨어 디자이너를 꿈꾸며 런던 칼리지 오브 패션 진학을 준비하던 그는, 면허도 따기 전에 2003년식 BMW E46 325i부터 샀다. 그 첫 인터뷰 이후 E39와 W202, 스마트 포포가 그의 손을 거쳐 갔고, 영국에서의 유학 생활이 있었다. 그리고 그는 검은 메르세데스-벤츠 W163 ML과 함께 돌아왔다."
  ],

  spec: [
    ["NAME", "이준원", "https://www.instagram.com/ththums_up/"],
    ["AGE", "22"],
    ["CAR", "Mercedes-Benz W163 ML 320"],
    ["BEFORE", "BMW E46 325i · BMW E39 · Mercedes-Benz W202 · smart forfour"],
    ["RIDES", "Cannondale"],
    ["LISTENS", "SURF GANG Records"],
    ["PROJECT", "@cocaerspaniel"]
  ],

  /* 면허증 패러디 카드: 이 칸이 있으면 DATA 칸 대신 보입니다 */
  license: {
    photo: "img/id-portrait.jpg", focus: "50% 50%",
    no: "ACE-0001", cls: "W163", exp: "NEVER",
    age: "22", issued: "11-01-2026",
    last: "LEE", first: "JUNWON", link: "https://www.instagram.com/ththums_up/",
    car: ["MERCEDES-BENZ", "W163 ML 320"],
    extra: [["RIDES", "CANNONDALE", 35.4, 56.4], ["LISTENS", "SURF GANG RECORDS", 54.6, 56.4], ["PROJECT", "@COCAERSPANIEL", 35.4, 65.4, "https://www.instagram.com/cocaerspaniel/"]],
    sign: "Junwon", signFont: ["Homemade Apple", "homemade-apple"]
  },

  hero: "j01",
  photos: {
    "j01": { src: "img/j01.jpg", ratio: 1600/2000, cap: "" },
    "j02": { src: "img/j02.jpg", ratio: 1600/2000, cap: "" },
    "j03": { src: "img/j03.jpg", ratio: 1600/2000, cap: "" },
    "j04": { src: "img/j04.jpg", ratio: 1600/2000, cap: "" },
    "j05": { src: "img/j05.jpg", ratio: 2000/1333, cap: "" },
    "j06": { src: "img/j06.jpg", ratio: 1600/2000, cap: "" },
    "j07": { src: "img/j07.jpg", ratio: 1600/2000, cap: "" },
    "j08": { src: "img/j08.jpg", ratio: 1600/2000, cap: "" },
    "j09": { src: "img/j09.jpg", ratio: 1600/2000, cap: "" },
    "j10": { src: "img/j10.jpg", ratio: 1600/2844, cap: "" },
    "j11": { src: "img/j11.jpg", ratio: 1600/2000, cap: "" },
    "j12": { src: "img/j12.jpg", ratio: 1600/2000, cap: "" },
    "j14": { src: "img/j14.jpg", ratio: 1600/2000, cap: "" },
    "j15": { src: "img/j15.jpg", ratio: 1600/2000, cap: "" },
    "j16": { src: "img/j16.jpg", ratio: 1600/2000, cap: "" },
    "j17": { src: "img/j17.jpg", ratio: 2000/1333, cap: "" },
    "j18": { src: "img/j18.jpg", ratio: 2000/1333, cap: "" }
  },

  sections: [
    {
      head: "3년, 다섯 대",
      qa: [
        ["굉장히 오랜만에 다시 인터뷰를 하게 됐다. 약 3년간 어떤 일들이 있었는지 궁금하다. 그동안 몇 대의 자동차가 지나간 걸로 아는데, 어떤 차들이 있었나?",
         ["22살 이준원이라고 한다. 약 3년 전, 19살 겨울쯤 BMW E46을 소유하고 있었고 이후 BMW E39, Mercedes-Benz W202, 스마트 포포를 거쳐 3년 만에 W163 ML과 함께 돌아왔다."]],
        ["지금 타는 자동차와 이 차를 선택한 이유가 궁금하다.",
         ["지금 운용하고 있는 ML은 2년 전 아카이브닝의 @cartegory 형이 가지고 있던 전기형 ML을 보고 매료돼 가져오게 되었다. 살면서 한 번도 본 적이 없었는데, 내심 신기하기도 하고 투박하지만 터프한 매력에 빠졌다. 유럽에서 유학 생활을 하면서 자전거 취미를 본격적으로 즐기기 시작했는데, 야외 활동과 자전거를 편하게 적재할 수 있다는 점도 장점으로 다가온다."]]
      ],
      quote: "살면서 한 번도 본 적이 없었는데, 투박하지만 터프한 매력에 빠졌다.",
      photos: { 0: [["j02","j03"]], end: [["j04"]] }
    },
    {
      head: "섞어서 맞추는 사람",
      qa: [
        ["그때와 지금의 성향도 많이 달라졌을 것 같다. 어떤 음악을 듣는지, 어떤 옷을 입는지 궁금하다.",
         ["이제는 빈티지 리바이스 550이나 나이키 에어 맥스를 자주 신지는 않지만, @alwaysdowhatyoushoulddo나 @punkandyo 같은 제품과 오리지널리티 있는 제품들을 섞어 매칭한다. 새로운 서브컬처 브랜드와 오리지널 제품을 함께 섞으면서 재미와 밸런스를 찾는 것 같다.",
          "요즘 많이 듣는 음악은 SURF GANG Records의 음악이다. 서프 갱 중에서도 특히 위트 있는 캐릭터와 실력을 가진 @xaviersobased를 제일 많이 듣고, @squills, @fakemink, @evilgiane, @earlsweatshirt, @lerado78 등 다양한 아티스트의 여러 장르와 사운드를 즐겨 듣는 편이다. 팀 같은 느낌으로 여러 아티스트와 협업하는 특유의 바이브를 좋아한다."]]
      ],
      quote: "새로운 서브컬처 브랜드와 오리지널 제품을 함께 섞으면서 재미와 밸런스를 찾는 것 같다.",
      photos: { 0: [["j08","j07"]], end: [["j05"], ["j06","j09"]] }
    },
    {
      head: "영국에서 본 것",
      qa: [
        ["영국 유학 생활 중 식견이 정말 넓어졌을 것 같은데, 어디서 영감을 얻었나?",
         ["영국에서의 생활은 정말 크고 값진 경험이었다. 특히 영국의 넓은 공원과 자연은 영감이 되었고, 아무렇지 않게 내다 파는 옛날 물건들을 쉽게 접하면서 자연스럽게 더 큰 세상을 맛본 것 같다."]],
        ["유럽권 자동차 문화와 한국의 자동차 문화의 다른 점이 있다면.",
         ["유럽의 자동차 문화는 너무 충격적이었다. 길을 걷다 보면 관리가 잘 된 옛날 차들을 접하기 쉽고, 한국에서는 찾아볼 수 없는 컬러와 트림을 볼 수 있다. 그리고 가장 충격적이었던 경험은 @fosgoodwood 페스티벌에 갔을 때인데, 그날은 살면서 가장 기억에 남는 순간 중 하나일 것 같다. 경운기 같은 레이스카부터 현역 F1 머신까지 모든 시대의 자동차가 최대 출력을 뿜어내며 달리는 모습을 볼 수 있었다. 나는 그날 살면서 볼 수 있는 차를 전부 다 봤다고 생각한다."]]
      ],
      quote: "나는 그날 살면서 볼 수 있는 차를 전부 다 봤다고 생각한다.",
      photos: { 0: [["j10","j11"]], end: [["j12"]] }
    },
    {
      head: "분해하는 즐거움",
      qa: [
        ["빈티지 자전거와 자동차의 연결점, 어떤 부분에서 매력을 느끼나?",
         ["나는 자전거를 타는 것보다 자전거를 분해하고 파츠를 어떻게 바꿀지 고민하는 시간과 과정을 좋아한다. 그런 의미에서 옛날 자동차와 일맥상통하는 부분이 있다고 느낀다.",
          "자전거를 잘 타는 사람이 있다면, 잘 타는 법을 가르치는 데 능숙한 사람이 있고, 잘 탈 수 있도록 정비해 주는 사람이 있다. 자전거를 멋지게 타고 싶거나 내 라이프스타일에 맞는 용도의 자전거를 찾는 사람이 자전거를 나만의 것으로 만드는 데에는 재능이 없을 수도 있다. 그건 다른 영역이기 때문이다. 나는 그걸 해소해 주는 서비스를 제공하고 싶다. 이런 부분에서 느끼는 갈증 때문에 만든 게 바로 @cocaerspaniel이다."]],
        ["앞으로의 행보와 지향점이 기대된다. 무엇을 하고 싶은지 들려준다면.",
         ["한동안은 한국에서 지낼 것 같다. 특히 자전거를 만드는 것과 여전히 옛날 물건들에 큰 흥미를 느끼고 있기 때문에, 이런 나의 테이스트를 제대로 보여주고 싶다. 난 여전히 남들과 다른 길을 걷는다. 그리고 시간이 지날수록 더 특별해진다."]]
      ],
      quote: "난 여전히 남들과 다른 길을 걷는다.",
      photos: { 0: [["j15","j16"]], end: [["j17"], ["j18"], ["j14"]] }
    }
  ],

  closing: [
    "3년 전 그는 리바이스 550과 에어 맥스 95를 즐겨 입던, 면허도 없는 E46 오너였다. 지금은 그 옷을 예전만큼 자주 꺼내지 않고, 차는 투박한 ML로 바뀌었다. 대신 감각은 그대로 남았다. 자전거를 타는 시간보다 분해하고 파츠를 고민하는 시간을 좋아하고, 그는 거기서 옛날 차와 같은 결을 본다."
  ],
  finalLine: "돌아온 패션학도는 이제 남들이 자기 것으로 탈 수 있게 만들어 주는 사람이 되려 한다.",

  links: {
    "첫 인터뷰": "https://www.acarevening.com/INTERVIEW?bmode=view&idx=17469626",
    "@cartegory": "https://www.instagram.com/cartegory/",
    "@alwaysdowhatyoushoulddo": "https://www.instagram.com/alwaysdowhatyoushoulddo/",
    "@punkandyo": "https://www.instagram.com/punkandyo/",
    "@xaviersobased": "https://www.instagram.com/xaviersobased/",
    "@squills": "https://www.instagram.com/squills/",
    "@fakemink": "https://www.instagram.com/fakemink/",
    "@evilgiane": "https://www.instagram.com/evilgiane/",
    "@earlsweatshirt": "https://www.instagram.com/earlsweatshirt/",
    "@lerado78": "https://www.instagram.com/lerado78/",
    "@fosgoodwood": "https://www.instagram.com/fosgoodwood/",
    "@cocaerspaniel": "https://www.instagram.com/cocaerspaniel/",
    "@dakeofff": "https://www.instagram.com/dakeofff/"
  },

  credits: [
    ["EDITOR", "이정우 @cartegory"],
    ["PHOTO", "주현진 @dakeofff"]
  ]
};
