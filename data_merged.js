/*
 * [새 링크 추가 양식]
 * {
 *   category: "카테고리명",
 *   title: "링크 제목",
 *   url: "https://...",
 *   date: "YYYY-MM-DD",   // 게시일. 연·월만 알면 "YYYY-MM", 연도만 알면 "YYYY", 모르면 ""
 *   summary: "아카이빙한 이유나 핵심 요약",
 *   tags: ["태그1", "태그2"],
 *   topics: ["polnow"],   // 선택: topics.js에 있는 주제 id (여러 개면 쉼표로)
 *   dead: true,   // 선택: 접속이 안 되는 링크에만 적기
 *   archive_date: "YYYY-MM-DD"   // 자동: 요약할 때 읽은 웹 아카이브 사본의 저장일
 * },
 */

const linksData = [
  {
    "category": "러시아어",
    "title": "Сурков << Политика, Власть | Дебри-ДВ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프 – 정치, 권력",
      "en": "Surkov – Politics, Power"
    },
    "url": "https://debri-dv.com/m/article/4721",
    "date": "2012-02-03",
    "summary": "정치 웹매체 '데브리-DV'에 실린 2012년 2월 3일자 긴 기사로, 블라디슬라프 수르코프가 러시아 정치에서 맡았던 역할과 그의 정체를 추적하는 글입니다. 글은 수르코프가 푸틴 시기 '이데올로그'로서 여론과 방송을 관리하고, 1999년 옐친 시기 의회 선거와 정치 구도 재편에 깊이 관여했다고 전합니다. 기자는 정치인과 측근들의 엇갈린 증언을 나열하며, 그를 악마시하는 시각과 개인적으로는 다르게 본다는 평가를 함께 보여 줍니다. 또한 '두려움'이 러시아 권력의 통제 방식을 낳았다는 수르코프와 측근들의 발언을 소개하며, 방송 통제와 '수직적 권력' 구축의 과정을 설명합니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Интервью Суркова как суть мыслей современных россиян | Информационное сопротивление",
    "title_lang": "ru",
    "title_tr": {
      "ko": "오늘날 러시아인들의 생각을 집약한 수르코프 인터뷰",
      "en": "Surkov’s Interview as the Essence of What Today’s Russians Think"
    },
    "url": "https://sprotyv.info/analitica/kompleksy-surkova-kak-otrazhenie-rossijskoj-politiki/",
    "date": "2020-02-26",
    "archive_date": "2021-01-25",
    "summary": "이 글은 '정보 저항' 그룹의 '델타' 섹션에 실린 칼럼으로, 전 대통령 보좌관 수르코프가 크렘린을 떠난 뒤 측근이 운영하는 매체와 가진 인터뷰를 비판적으로 분석합니다. 수르코프는 \"우크라이나는 아직 없다\"고 말하며 우크라이나가 러시아와 \"형제적 관계\"를 맺도록 힘으로 강제하는 것이 유일하게 효과가 입증된 방법이라고 주장했습니다. 글쓴이는 이런 생각이 고위 인사만의 것이 아니라 일반 러시아인들의 정서와 다르지 않다고 보고, 돈바스 전쟁 영웅 담론과 역사 서술을 비판합니다. 또한 헌법 개정과 아브하지야·남오세티야 편입 가능성 등 크렘린의 계획을 거론하며, 러시아가 어려운 처지에 몰려 있다고 진단합니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Гайдар придумал для России «шоковую терапию» :: Экономика / ВЗГЛЯД | ВЗГЛЯД.РУ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "가이다르는 어떻게 러시아를 위한 ‘충격요법’을 고안했나",
      "en": "How Gaidar Devised “Shock Therapy” for Russia"
    },
    "url": "https://vz-ru.cdn.ampproject.org/v/s/vz.ru/amp/economy/2022/1/2/1134806.html?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17416781473889&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fvz.ru%2Feconomy%2F2022%2F1%2F2%2F1134806.html",
    "date": "2022-01-02",
    "summary": "러시아 일간지 브즈글랴트(ВЗГЛЯД)가 2022년 1월 2일에 낸 기사로, 1992년 1월 2일 시작된 가이다르의 '충격요법' 개혁 30주년을 맞아 그 배경과 평가를 다룹니다. 기사는 개혁의 출발점이 옐친의 가격 자유화 대통령령이었고, 가이다르는 당시 경제정책 담당 부총리였으며 총리직은 1992년 6월에야 맡았다고 설명합니다. 가격 자유화로 상품 부족과 기아 위험은 넘겼지만, 1992년 물가는 26배 올랐는데 임금은 12배 느는 데 그쳤고, 저축 가치가 사라지며 빈곤층이 크게 늘고 사망자도 증가했다고 전합니다. 당시 최고회의 의장이던 하스불라토프는 가이다르 팀이 현실 경제를 몰랐으며 빈 주민을 빈곤에 빠뜨렸고, 오스트리아 빈 세미나에서 들은 미국 경제학자 돈부시의 조언을 따랐다고 비판합니다. 반면 경제장관을 지낸 네차예프는 돈부시의 영향을 부정하며, 국가 기구가 무너지고 재정이 붕괴된 상황에서 가격을 풀 수밖에 없었고 상품 부족을 없앤 것을 자랑스러워한다고 말합니다. 정치평론가 라지홉스키도 가이다르 팀이 오늘날 러시아 사회의 기본 틀을 놓았지만 대가가 컸다고 평가합니다.",
    "tags": [
      "기사",
      "가이다르",
      "옐친",
      "하스불라토프",
      "네차예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Один» с Дмитрием Быковым: Эдуард Лимонов - ЭХО",
    "title_lang": "ru",
    "title_tr": {
      "ko": "드미트리 비코프의 「오딘」(혼자): 에두아르트 리모노프",
      "en": "“Odin” (Alone) with Dmitry Bykov: Eduard Limonov"
    },
    "url": "https://echofm.online/programs/odin/odin-s-dmitriem-bykovym-87?utm_source=src_twitter",
    "date": "2025-02-20",
    "summary": "에호 방송의 프로그램 «오딘»에서 드미트리 비코프가 진행한 야간 방송을 글로 옮긴 녹취로, 이번 회차 제목에는 에두아르트 리모노프의 이름이 붙어 있습니다. 비코프는 트럼프와 밴스가 자신의 예상대로 행동하고 있다며 기뻐하고, 2025년이 빙하처럼 세계를 새로운 모습으로 바꿔 놓으리라는 자신의 예측이 맞아 간다고 말합니다. 그는 곪은 문제가 터져 나오는 지금을 근대가 낡은 질서에 맞선 마지막 싸움으로 보고, 러시아는 국내 탄압과 대외 전쟁 없이는 멈출 수 없는 상태라고 진단합니다. 자신이 쓴 젤렌스키 관련 책 «VZ»의 영어판이 3월 하순에 나오고 러시아어판도 전쟁 3주년에 맞춰 새 장을 더해 나온다고 전합니다. 또 젤렌스키가 미국의 압박에도 평화안을 거절한 것을 높이 평가하며, 페탱과 라발, 드골의 사례에 빗대 명예와 인명의 가치를 따져 봅니다.",
    "tags": [
      "영상·음악",
      "리모노프",
      "드미트리 비코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто такие иноагенты и почему их объявляют именно в пятницу | Вёрстка",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘외국 대리인’은 누구이며, 왜 하필 금요일에 지정되나",
      "en": "Who Are the “Foreign Agents,” and Why Are They Designated on Fridays of All Days?"
    },
    "url": "https://verstka.media/kak-lyudey-i-organizacii-vkluchayut-v-spiski-inogentov",
    "date": "2023-12-15",
    "archive_date": "2026-10-31",
    "summary": "블라디미르 푸틴 정권의 '외국 대리인(иноагенты)' 명단이 어떤 기준과 과정으로 정해지는지, 그리고 왜 주로 금요일에 발표되는지를 독립 매체 베르스트카가 익명 소식통 인터뷰로 정리한 기사입니다. 소식통들은 명단 선정이 과거의 해외 자금 기준에서 벗어나 정권 측 인사를 \"불편하게 하는\" 사람이나 단체를 겨냥하는 방식으로 바뀌었고, 그때그때 여론에 오른 인물이 주로 대상이 된다고 말합니다. 또 해외 자금을 받은 적이 없어도 특정 기관과 연관된다는 이유로 \"곁다리로\" 포함되거나, 증거보다 특정 인물들의 비난이 더 중요하게 작용한다는 주장도 전합니다. 기사는 법무부 차관 올레크 스비리덴코가 뇌물을 받고 명단 결정에 관여했다는 소식통들의 주장과, 그의 학위 논문 논란 등 개인 배경도 함께 다룹니다. 다만 이는 익명 소식통의 주장이 중심이므로 사실로 확정된 내용으로 볼 것은 아닙니다.",
    "tags": [
      "기사",
      "스비리덴코"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Читать онлайн \"VZ. Портрет на фоне нации\" - Быков Дмитрий Львович - RuLit - Страница 1",
    "title_lang": "ru",
    "title_tr": {
      "ko": "드미트리 비코프 『VZ. 국민을 배경으로 한 초상』 온라인 읽기, 1쪽",
      "en": "Read Online: “VZ: Portrait Against the Background of a Nation” by Dmitry Bykov, Page 1"
    },
    "url": "https://www.rulit.me/books/vz-portret-na-fone-nacii-read-877724-1.html",
    "date": "",
    "summary": "드미트리 비코프가 쓴 젤렌스키 평전의 첫 페이지로, 「저자의 말」이 실린 책 앞부분입니다. 비코프는 자신이 러시아에서는 외국 대행자 명단에, 우크라이나에서는 적으로 분류하는 사이트의 명단에 함께 올랐다고 밝힙니다. 러시아에서는 권력과 전쟁에 반대했기 때문이고, 우크라이나에서는 오데사를 위대한 러시아 문화의 도시라고 부르고 민족주의자들을 어리석다고 했기 때문이라고 설명합니다. 그는 이 책이 러시아에서는 증오를, 우크라이나에서는 불신을 받을 것으로 예상하며, 가장 걱정하는 것은 아무도 책을 알아봐 주지 않는 일이라고 말합니다. 저자는 젤렌스키가 창작하는 지식인층의 명예를 회복했을 뿐 아니라 삶의 의미까지 지켜 냈다고 보고, 푸틴이 무효화한 것을 젤렌스키는 지켰다고 대비시킵니다. 코미디언 출신 지도자가 핵을 가진 파시스트 강대국에 맞서 버티는 이 상황을 용과 싸우는 동화에 빗대며, 이것이 21세기 최대의 수수께끼라서 그 정체를 풀어 보려고 이 책을 쓴다고 밝힙니다.",
    "tags": [
      "책·논문",
      "젤렌스키",
      "드미트리 비코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "NEWSru.com :: СМИ США раскрыли подробности вызова Путиным \"на ковер\" главного редактора \"Эхо Москвы\" Венедиктова",
    "title_lang": "ru",
    "title_tr": {
      "ko": "미국 언론, 푸틴이 ‘에호 모스크비’ 편집장 베네딕토프를 불러 질책한 전말 공개",
      "en": "U.S. Media Reveal Details of Putin Calling Ekho Moskvy Editor-in-Chief Venediktov “on the Carpet”"
    },
    "url": "https://www.newsru.com/russia/16sep2008/echo.html",
    "date": "2008-09-16",
    "summary": "NEWSru.com에 실린 기사로, 미국 신문 The Washington Post와 The New Yorker 등 해외 매체의 보도를 인용해 2008년 8월 말 푸틴 총리가 '에호 모스크비' 편집장 알렉세이 베네딕토프를 불러 질책한 일을 전하는 글입니다. 푸틴은 8월 29일 소치에서 주요 언론 책임자 35명을 모은 자리에서 조지아 전쟁 보도를 문제 삼았고, 베네딕토프는 일부 보도에 실수가 있었다고 인정했다고 합니다. 이후 에호 모스크비는 방송을 계속했지만, 당국의 주목 속에서 더 신중하게 일해야 한다는 내부 지침이 내려졌고, 일부 진행자와 논객에 대한 제재와 압박도 이어졌다고 전합니다. 글은 메드베데프 집권 초기의 기대가 조지아 사태 이후 꺾이고 언론과 시민사회가 다시 위축되고 있다는 분위기를 여러 인터뷰와 분석을 통해 보여 줍니다. 또한 베네딕토프가 푸틴과의 사적 대화에서 들었다는 \"당신은 배신자가 아니라 적이다\"라는 말을 소개하며, 푸틴의 언론 통제 방식을 보여 주는 사례로 다룹니다.",
    "tags": [
      "기사",
      "푸틴",
      "베네딕토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Числа» / Романы / Виктор Пелевин :: сайт творчества",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『숫자들』 / 장편소설 / 빅토르 펠레빈",
      "en": "“Numbers” / Novels / Victor Pelevin"
    },
    "url": "https://pelevin.nov.ru/romans/pe-chisla/index.html",
    "date": "",
    "summary": "이 페이지는 빅토르 펠레빈의 소설 「숫자들(Числа)」의 본문 일부로, 주인공 스테파 미하일로프가 숫자 '7'과 맺으려던 '계약'을 중심으로 이야기가 전개됩니다. 어릴 적 스테파는 일곱 모양 그림, 소, 파리 같은 제물을 동원해 숫자의 호의를 얻으려 하지만 번번이 실패합니다. 이후 그는 '7'이 너무 인기 많다고 여겨 합이 7이 되는 '34'를 선택하고, 잠들 때 세기, 시간 맞추기 등 일상의 모든 결정을 이 숫자에 묶어 살아가기 시작합니다. 그가 겪는 우연한 일들은 그에게 표지처럼 느껴지고, 열일곱 살 생일에는 극장표 번호에 '3'과 '4'가 나오는지를 시험 삼아 확인하려 합니다.",
    "tags": [
      "책·논문",
      "펠레빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Красота содомская :: КВИР",
    "title_lang": "ru",
    "title_tr": {
      "ko": "소돔의 아름다움",
      "en": "The Beauty of Sodom"
    },
    "url": "https://web.archive.org/web/20031012161358/http://kvir.ru/03-knigi.html",
    "date": "",
    "summary": "이 페이지는 웹 잡지 KVIR에 실린 펠레빈의 신작 장편 『숫자들』(원제 Числа, 2003년 출간) 서평입니다. 서평은 비평가들이 공개 석상에서는 펠레빈 특유의 냉소적 문체를 외면하면서도 사적으로는 그 문체를 즐긴다고 지적합니다. 글쓴이는 이 소설에서 사랑, 배신, 질투와 함께 올리가르히들의 공포, 즉 자기 안위에 대한 불안이 핵심 정서로 그려진다고 봅니다. 또한 이 작품을 권력과 자유가 없는 시대를 그린 어두운 소설로 읽으면서, 푸틴을 소설 속 중심 인물로 삼은 점을 특히 강조합니다.",
    "tags": [
      "기사",
      "펠레빈",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгений Понасенков — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니 포나센코프",
      "en": "Yevgeny Ponasenkov"
    },
    "url": "https://neolurk.org/wiki/%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%9F%D0%BE%D0%BD%D0%B0%D1%81%D0%B5%D0%BD%D0%BA%D0%BE%D0%B2",
    "date": "",
    "archive_date": "2025-12-04",
    "summary": "Neolurk.org의 위키 문서로, 러시아 방송인이자 자칭 역사가인 예브게니 포나센코프(Евгений Понасенков)를 풍자적으로 다룬 항목입니다. 문서는 그가 정식 역사학 학위 없이 나폴레옹 전쟁 등을 주제로 글을 쓰고, 텔레비전 토론과 연극·영화 활동을 한 경력을 나열합니다. 또한 그가 대학 졸업 학위를 받지 못한 경위에 대한 여러 추측과, 나치 체제에 대한 공감을 드러낸 발언, 러시아 방송 출연 등에 대한 비판적 서술을 담고 있습니다. 다만 본문은 욕설과 조롱, 극단적 정치 표현이 과도하게 섞인 풍자 글이어서, 사실 관계는 다른 자료로 따로 확인해야 합니다.",
    "tags": [
      "사이트",
      "포나센코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Феномен национал-большевистского движения: идеологический, социальный и культурный аспекты",
    "title_lang": "ru",
    "title_tr": {
      "ko": "민족볼셰비키 운동 현상: 이념적·사회적·문화적 측면",
      "en": "The Phenomenon of the National Bolshevik Movement: Ideological, Social and Cultural Aspects"
    },
    "url": "https://www.socionauki.ru/journal/articles/126841/",
    "date": "",
    "summary": "해외에서 러시아 정치 무대를 지켜본 필자가 쓴 학술 논문으로, 민족볼셰비키 운동의 이념적·사회적·문화적 측면을 살핍니다. 필자는 이 운동을 주변적인 현상으로 보면서도, 오늘날 러시아 사회와 이념 지형의 중요한 흐름을 보여 주는 징후로 해석합니다. 1993년 리모노프와 두긴이 민족볼셰비키당의 토대를 만들었고, 이 조직은 전국 단위 등록에 실패해 모스크바주 지역 조직으로 출발했으며 초기에는 도발적인 전위 예술가들의 느슨한 연합처럼 움직였습니다. 2007년 법원이 이 당을 테러 조직으로 규정해 금지하자 활동가 다수가 반정부 연합 '다른 러시아'에 개인 자격으로 들어갔고, 2006년 분열 때 따로 나온 민족볼셰비키 전선도 두긴이 이끄는 유라시아 청년연합 산하를 표방하며 별개로 움직입니다. 이념적으로는 정치에서는 극우, 경제에서는 극좌의 요소를 섞어 새로운 성질을 만든 것으로 설명되며, 낫과 망치를 넣은 깃발과 주먹 쥔 경례가 그 상징입니다. 두긴은 포퍼의 열린 사회론을 뒤집어 절대적 가치를 믿는 모든 세력의 연대를 주장하고, 필자는 현대 민족볼셰비키가 우스트랴로프와 네키슈를 선구자로 내세우지만 이는 상징적 명분일 뿐 실제 사상적 연결은 약하다고 봅니다.",
    "tags": [
      "책·논문",
      "리모노프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Тема — Самиздат — клипы — @дневники: асоциальная сеть",
    "title_lang": "ru",
    "title_tr": {
      "ko": "주제 – 사미즈다트 – 영상",
      "en": "Topic – Samizdat – Videos"
    },
    "url": "https://margo-ivanovna.diary.ru/",
    "date": "",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "dead": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кудрин против Медведева: как состоялась отставка министра финансов | Forbes.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "쿠드린 대 메드베데프: 재무장관 사임의 전말",
      "en": "Kudrin vs. Medvedev: How the Finance Minister’s Resignation Came About"
    },
    "url": "https://www.forbes.ru/sobytiya/vlast/240906-kudrin-protiv-medvedeva-kak-sostoyalas-otstavka-ministra-finansov",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "메드베데프",
      "쿠드린"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "그외",
    "title": "УКАЗ ПРЕЗИДЕНТА УКРАЇНИ №81/2025 — Офіційне інтернет-представництво Президента України",
    "title_lang": "uk",
    "title_tr": {
      "ko": "우크라이나 대통령령 제81/2025호",
      "en": "Decree of the President of Ukraine No. 81/2025",
      "ru": "Указ Президента Украины № 81/2025"
    },
    "url": "https://www.president.gov.ua/documents/812025-53777",
    "date": "",
    "archive_date": "2026-06-12",
    "summary": "우크라이나 대통령 령 제81/2025호와 그에 첨부된 2025년 2월 12일자 국가안보국방위원회 결정문으로, 개인에 대한 특별 경제 및 기타 제한 조치(제재) 적용을 다루고 있습니다. 대통령은 이 결정을 시행하도록 명령하며, 감독 책임은 국가안보국방위원회 서기에게 있다고 밝힙니다. 결정문은 내각의 제안을 지지하고, 내각·보안국(SBU)·국립은행·국가훈장위원회가 제재의 이행과 효과 모니터링을 맡도록 규정합니다. 또한 외무부가 유럽연합, 미국 등 다른 국가들에 제재 사실을 알리고 유사한 제재 도입을 요청하도록 정하고 있습니다. 령은 서명일로부터 효력이 발생한다고 명시되어 있습니다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Семейный альбом: как живет бывшая первая леди России Наина Ельцина | MARIECLAIRE",
    "title_lang": "ru",
    "title_tr": {
      "ko": "가족 앨범: 러시아의 전 영부인 나이나 옐치나는 어떻게 지내나",
      "en": "Family Album: The Life of Russia’s Former First Lady Naina Yeltsina"
    },
    "url": "https://www.marieclaire.ru/stil-zjizny/semeinyi-albom-kak-zhivet-byvshaya-pervaya-ledi-rossii-naina-elcina/?fbclid=PAZXh0bgNhZW0CMTEAAab737sMiCyaPWemhTGFKgjhg21UWbiU3V-tHPal5XtykSbaUAMl3xRdKBU_aem_rLix5fJpHBnp_Y0H5VQQ9A",
    "date": "2024-11-21",
    "summary": "Marie Claire 러시아판에 실린 사진 촬영 기사로, 전 러시아 대통령 옐친의 부인 나이나 옐치나를 손녀가 찍은 가족 앨범 형식의 글입니다. 촬영 과정에서 손녀가 본 할머니의 모습과 함께, 할머니가 자서전 『개인적인 삶』을 쓰면서 겪은 일이 전해집니다. 재봉틀, 독서, 노르딕 워킹, 텃밭과 사과나무 같은 일상의 취미가 소개되고, 할머니가 작은 일에도 꼼꼼히 신경 쓰는 모습이 그려집니다. 또한 남편의 대통령 시절을 곁에서 지켜본 할머니의 헌신과 인품을 가족의 시선에서 회고하는 내용입니다.",
    "tags": [
      "기사",
      "옐친",
      "나이나 옐치나"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин заявил, что когда-нибудь женится, но не сказал, на ком | Interfax.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "푸틴 “언젠가는 결혼할 것”…상대는 밝히지 않아",
      "en": "Putin Says He Will Marry Someday, but Not Whom"
    },
    "url": "https://www-interfax-ru.cdn.ampproject.org/v/s/www.interfax.ru/amp/643286?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17376506915631&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.interfax.ru%2Frussia%2F643286",
    "date": "2018-12-20",
    "summary": "푸틴 대통령이 연례 대형 기자회견에서 언젠가 결혼할 수 있다고 밝힌 내용을 전하는 인터팍스 통신(interfax.ru)의 기사입니다. 기사에 따르면 푸틴은 \"품위 있는 사람으로서 언젠가는 그렇게 해야 한다\"고 답했지만, 상대가 누구일지는 밝히지 않았습니다. 질문한 기자가 기혼이라고 답하자, 푸틴은 농담으로 그가 결혼했으니 자신도 같은 처지가 되기를 바란다고 받아넘겼습니다. 기사는 2018년 12월 20일 모스크바에서 나온 것으로 적혀 있으며, 인터팍스가 기자회견을 생중계했다는 내용도 함께 담고 있습니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Русофилы, MAGA-коммунисты и внук Манделы | Досье",
    "title_lang": "ru",
    "title_tr": {
      "ko": "친러파, MAGA 공산주의자, 그리고 만델라의 손자",
      "en": "Russophiles, MAGA Communists and Mandela’s Grandson"
    },
    "url": "https://dossier.center/mdr/",
    "date": "2024-10-30",
    "summary": "도시에 센터(Досье)가 2024년에 내놓은 탐사 보도로, 크렘린이 새 연성권력 수단으로 만든 국제러시아애호가운동(MDR)을 파헤칩니다. 이 단체는 2023년 3월 14일 모스크바에서 창립 대회를 열었고, 푸틴이 참가자들에게 축사를 보냈으며 미국 배우 스티븐 시걸도 참석했습니다. 글은 미국 블로거 잭슨 힝클을 중심 사례로 듭니다. 그는 '마가 공산주의'라는 인터넷 운동의 얼굴로, 젤렌스키 관련 가짜뉴스 등 허위 정보를 퍼뜨리다 트위터를 뺀 거의 모든 소셜 미디어에서 차단당했습니다. 그는 2023년 러시아를 방문한 뒤 두긴과 가까워졌고 러시아 방송에도 출연했으며, 2024년 2월에는 MDR 집행위원회에 선출됐다고 자랑하며 외무장관 라브로프를 만났습니다. 도시에 센터가 입수한 문서에 따르면 두긴은 이탈리아 대표단 구성을 정하고 힝클의 푸틴 연설 참석까지 대통령 행정실에 부탁했으며, 이 운동의 배후에는 두긴의 오랜 동료인 올리가르히 말로페예프가 있습니다. 필자는 말로페예프가 과거 유럽 극우 정치인들과 맺은 인맥 사업이 MDR로 이어졌다고 봅니다.",
    "tags": [
      "기사",
      "푸틴",
      "두긴",
      "말로페예프",
      "잭슨 힝클"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Тайные страсти Жириновского - Экспресс газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "지리놉스키의 은밀한 정열",
      "en": "Zhirinovsky’s Secret Passions"
    },
    "url": "https://www.eg.ru/politics/50471/amp/",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "dead": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "영어",
    "title": "The mysterious novelist who foresaw Putin’s Russia – and then came to symbolise its moral decay | Russia | The Guardian",
    "title_lang": "en",
    "title_tr": {
      "ko": "푸틴의 러시아를 예견하고, 그 도덕적 타락의 상징이 된 수수께끼의 소설가",
      "ru": "Загадочный писатель, который предвидел путинскую Россию, а затем стал символом её морального упадка"
    },
    "url": "https://www.theguardian.com/news/2025/jan/09/victor-pelevin-the-mysterious-novelist-who-foresaw-putins-russia-and-then-came-to-symbolise-its-moral-decay",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "펠레빈"
    ],
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мальчик, который кричал «Волк!»: как работают телеграм-отставки чиновников | Актуальные комментарии",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“늑대다!” 하고 외친 소년: 텔레그램발 관료 사임설은 어떻게 작동하나",
      "en": "The Boy Who Cried “Wolf!”: How Telegram “Resignations” of Officials Work"
    },
    "url": "https://actualcomment.ru/malchik-kotoryy-krichal-volk-kak-rabotayut-telegram-otstavki-chinovnikov-1906181711.html",
    "date": "",
    "summary": "러시아 정치 분석가 미하일 카랴긴이 2019년 6월 18일 자로 쓴 글로, 정치 텔레그램 채널들이 고위 관료의 사임설을 퍼뜨리는 방식을 분석한다. 글은 블라디슬라프 수르코프, 알렉세이 밀레르, 람잔 카디로프, 발렌티나 마트비옌코 등에 대한 사례를 들어, 익명 채널이 정보를 흘리고 일부 유명 언론인이 이를 정당화해 주는 과정을 보여 준다. 그러나 이들 사임설은 대부분 실현되지 않았고, 당사자들은 자리를 지켰다. 필자는 이런 반복된 허위 사임 보도가 정치 텔레그램 채널에 대한 신뢰를 떨어뜨리고 있다고 결론짓는다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "영어",
    "title": "'Putin' Sells Globally Ahead of Cannes",
    "title_lang": "en",
    "title_tr": {
      "ko": "영화 「푸틴」, 칸 영화제를 앞두고 전 세계에 판매",
      "ru": "Фильм «Путин» продаётся по всему миру в преддверии Канн"
    },
    "url": "https://variety.com/2024/film/global/patryk-vega-ai-putin-kinostar-cannes-1236000498/",
    "date": "2024-05-15",
    "summary": "폴란드 감독 파트리크 베가가 연출한 영화 '푸틴'은 러시아 지도자의 삶을 다시 그려 낸 작품으로, 잔혹한 갱스터이자 겁에 질린 노인으로 푸틴을 묘사한다고 소개됩니다. 어린 시절부터 대통령 당선까지의 삶을 따라가며, 체첸 전쟁, 2000년대 초 러시아의 테러 사건, 현재의 우크라이나 전쟁 등 주요 사건을 다룹니다. 이 영화는 미국, 캐나다, 독일, 아시아 여러 나라 등 전 세계 배급사들에게 판매되었고, 미국과 캐나다에서는 9월 27일 개봉이 예정되어 있습니다. 제작비는 1,400만 달러이며, 베가에게는 폴란드를 벗어난 첫 국제 제작 작품입니다. 기사는 칸 영화제를 앞두고 감독과 배급사 킨스타가 이 작품을 홍보하고 있다는 소식을 전합니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вещий Олег: биография Дерипаски | Forbes.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예지자 올레크: 데리파스카 전기",
      "en": "Oleg the Seer: A Biography of Deripaska"
    },
    "url": "https://www.forbes.ru/ekonomika/lyudi/7207-veshchii-oleg-biografiya-deripaski",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "데리파스카"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Особое мнение» Дмитрия Быкова - ЭХО",
    "title_lang": "ru",
    "title_tr": {
      "ko": "드미트리 비코프의 「특별한 의견」",
      "en": "“Special Opinion” with Dmitry Bykov"
    },
    "url": "https://echofm.online/programs/osoboe-mnenie/osoboe-mnenie-301",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악",
      "드미트리 비코프"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "«Черная касса» Кремля",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크렘린의 ‘비자금 금고’",
      "en": "The Kremlin’s “Slush Fund”"
    },
    "url": "https://newtimes.ru/articles/detail/204834/",
    "date": "2021-07-05",
    "summary": "이 글은 언론인 예브게니야 알바츠가 진행한 대담을 옮긴 기사로, 푸틴 체제의 이념가로 꼽히는 블라디슬라프 수르코프와 세르게이 키리옌코의 최근 행보를 다룬다. 수르코프가 파이낸셜 타임스에 실린 인터뷰에서 푸틴을 옥타비아누스 아우구스투스에 비유하고 \"앞으로 드라마틱한 변화가 있을 것\"이라고 말한 점이 주로 논의된다. 대담자들은 이것을 수르코프가 권력 핵심에 복귀하려는 신호로 해석하며, 키리옌코는 야당 탄압을 주도해 차기 후계자가 될 수 있다는 가설이 제기된다. 또한 푸틴 이후에도 체제를 유지하려는 시도와 탄압의 강화가 언급되지만, 이는 참여자들의 견해이므로 사실로 확정된 내용은 아니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "키리옌코",
      "알바츠"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Путин приходил к власти 18 лет назад. Кинорежиссер Манский и его уникальные кадры | Настоящее Время",
    "title_lang": "ru",
    "title_tr": {
      "ko": "18년 전 푸틴은 어떻게 권력에 올랐나: 영화감독 만스키와 그의 희귀 영상",
      "en": "How Putin Came to Power 18 Years Ago: Filmmaker Mansky and His Unique Footage"
    },
    "url": "https://www.currenttime.tv/a/29084351.html",
    "date": "2018-03-07",
    "summary": "러시아 독립 다큐 감독 비탈리 만스키가 2000년 3월 26일 푸틴이 대선에서 처음 승리한 날 찍은 미공개 기록 영상을 공개하며 진행한 인터뷰를 소개하는 '현재 시간(Настоящее Время)' 방송사의 기사입니다. 이 영상은 3월 15일 모스크바 시간 23시에 방송되며, 푸틴 선거본부 안의 분위기, 옐친이 당선된 푸틴의 전화를 얼마나 기다렸는지, 고르바초프의 반응, 그날 NTV 방송에서 넴초프가 한 발언 등을 담고 있다고 소개됩니다. 만스키는 2018년의 푸틴이 더는 살과 피를 가진 개인이 아니라 통치자 본인조차 이기지 못하는 '슈바르츠의 용' 같은 존재가 되었다고 말합니다. 러시아의 비잔틴식 권력 구조가 정상에 있는 사람과 아래에 있는 사람을 모두 망가뜨리며, 푸틴 역시 그 체제의 첫 희생자 가운데 한 명이라고 봅니다. 고르바초프를 권력 정상에 가장 짧게 머문 덕에 가장 인간적으로 남은 인물로 평가하고, 이 영화를 '푸틴의 목격자들'로 부르려는 이유는 지금의 상황이 모두의 책임이기 때문이라고 설명합니다.",
    "tags": [
      "기사",
      "푸틴",
      "만스키",
      "고르바초프",
      "넴초프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пиния среди пней: \"публикация прослушек - это особая форма доноса\" // \"Борцы с российской властью нервно курят в сторонке\" - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "그루터기 사이의 소나무: “도청 녹취 공개는 특수한 형태의 밀고다” // “러시아 권력과 싸우는 이들은 명함도 못 내민다”",
      "en": "A Pine Among the Stumps: “Publishing Wiretaps Is a Special Form of Informing” // “Those Who Fight the Russian Authorities Can’t Hold a Candle to This”"
    },
    "url": "https://web.archive.org/web/20230823011750/https://www.compromat.ru/page_14463.htm",
    "date": "",
    "summary": "이 글은 Compromat.ru 사이트에 실린 Andrei Gromov의 칼럼으로, 2004년 2월 「Globalrus.ru」에 처음 실렸던 「컴프로마트 방법론에 관하여」를 옮겨 놓은 것이다. 글쓴이는 고위 관료의 통화 녹음을 공개하는 방식이 러시아에서 가장 효과적인 여론 공작 수단이라고 보며, 그 이유로 사람들이 남의 비밀에 강하게 끌린다는 점을 든다. 또한 인터넷 시대에는 공개자가 녹음의 진위를 책임지지 않아도 되어 방식이 짧고 간결해졌으며, 일상적인 대화에 몇 마디를 끼워 넣어 뜻을 왜곡하는 수법까지 구체적으로 설명한다. 글은 이런 폭로가 특정 인물뿐 아니라 개인의 안전감과 러시아 국가 전체에 대한 신뢰를 해친다고 비판한다.",
    "tags": [
      "기사",
      "그로모프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "ВЕДОМОСТИ - Волошин: пришел конец, и это я старался донести до Березовского | Vedomosti.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "볼로신: “끝이 왔고, 나는 그것을 베레좁스키에게 알아듣게 하려 했다”",
      "en": "Voloshin: “The End Had Come, and That’s What I Tried to Get Across to Berezovsky”"
    },
    "url": "https://web.archive.org/web/20111117112435/https://www.vedomosti.ru/newsline/news/1420647/voloshin_prishel_konec_i_eto_ya_staralsya_donesti_do",
    "date": "2011-11-14",
    "summary": "이 글은 2011년 11월 『베도모스티』에 실린 런던 고등법원 재판 중계 기사로, 베레좁스키 측 변호인이 아브라모비치 측 증인 알렉산드르 볼로신을 신문한 내용을 담고 있습니다. 볼로신은 1990년대 베레좁스키와 관련된 기업들을 언급하며, 구신스키 사건 이후 푸틴이 베레좁스키의 ORT 방송 장악을 문제 삼았다고 증언합니다. 그는 2000년 8월경 베레좁스키를 만나 그의 비공식적인 방송 통제를 끝내겠다는 뜻을 전했다고 밝히면서, 그 목표는 방송인들을 그의 영향력에서 벗어나게 하는 것이었다고 말합니다. 반면 구신스키 사건과 구신스키 체포 등 여러 쟁점에 대해서는 기억이 확실하지 않다는 답변이 자주 나옵니다. 기사는 증언 과정에서 당사자들의 설명이 엇갈리는 지점을 함께 보여 줍니다.",
    "tags": [
      "기사",
      "볼로신",
      "베레좁스키",
      "푸틴",
      "아브라모비치",
      "구신스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин раздал портфели - Коммерсантъ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "볼로신, 업무를 나눠 맡기다",
      "en": "Voloshin Hands Out Portfolios"
    },
    "url": "https://www.kommersant.ru/doc/151054",
    "date": "2000-06-21",
    "summary": "2000년 6월 『코메르산트』 신문 기사로, 당시 대통령 행정실장 알렉산드르 볼로신이 부하 직원들에게 업무 분담을 공식화한 내용을 다룹니다. 볼로신은 자신의 측근들에게 권한을 나눠 주었고, 사실상 그 아래에서 블라디슬라프 수르코프가 의회, 연방회의, 헌법재판소와의 관계와 내정 업무를 맡았습니다. 기사는 푸틴 쪽 인물들, 특히 드미트리 메드베데프와 이고리 세친이 행정실에서 중심 권력이 아닌 보조적이거나 측근 역할에 배치되었다고 분석합니다. 또한 드미트리 코자크에게는 지방 법령을 헌법에 맞추는 일이, 알렉산드르 아브라모프에게는 지역 업무가 맡겨졌다고 전합니다.",
    "tags": [
      "기사",
      "볼로신",
      "수르코프",
      "메드베데프",
      "세친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Волошин – загадочный человек Кремля | ИА Реалист",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉산드르 볼로신, 크렘린의 수수께끼 같은 인물",
      "en": "Alexander Voloshin, the Kremlin’s Man of Mystery"
    },
    "url": "https://realtribune-ru.cdn.ampproject.org/v/s/realtribune.ru/news-authority-2257/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17357500896266&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Frealtribune.ru%2Fnews-authority-2257%2F",
    "date": "2019-07-15",
    "summary": "알렉산드르 볼로신은 1990년대 말부터 2003년까지 러시아 대통령실(행정실) 수장을 지낸 인물로, 이 글은 그를 두고 \"크렘린의 수수께끼 같은 인물\"이라고 짚는 칼럼이다. 글쓴이는 볼로신이 철도 기관차 차량기지 근무에서 대외무역 아카데미를 거쳐 행정실 요직에 오른 이력의 공백을 지적하며, 그가 베레좁스키의 추천으로 들어가 옐친 측근 그룹과 가까워졌다고 설명한다. 그는 옐친의 건강 악화와 정치적 약화 속에서 행정실에 권력을 집중시켜 이후 푸틴 시기에 이어지는 행정 수직 체계의 토대를 닦은 인물로 평가된다. 글은 그의 권력이 지나치게 커지면서 결국 해임됐지만, 위기 상황에서 필요한 '관리자'였다는 점에서 그를 이례적인 존재로 묘사한다.",
    "tags": [
      "기사",
      "볼로신",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кавказ-Центр",
    "title_lang": "ru",
    "title_tr": {
      "ko": "캅카스 센터",
      "en": "Kavkaz Center"
    },
    "url": "https://web.archive.org/web/20240000000000*/https://www.kavkazcenter.com/",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Арт-проект и никакого троллинга»: блиц-интервью с автором «Секса со Сталиным» — Инди на DTF",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“아트 프로젝트일 뿐, 트롤링은 전혀 아니다”: 「스탈린과의 섹스」 제작자와의 짧은 인터뷰",
      "en": "“An Art Project, No Trolling Whatsoever”: A Quick Interview with the Creator of “Sex with Stalin”"
    },
    "url": "https://dtf.ru/indie/53069-art-proekt-i-nikakogo-trollinga-blic-intervyu-s-avtorom-seksa-so-stalinym",
    "date": "2019-06-04",
    "summary": "DTF 인디 섹션에 실린 짧은 블리츠 인터뷰로, 게임 «스탈린과의 섹스»의 제작자가 질문에 답하는 글입니다. 제작자는 이 작품을 트롤링이 아니라 아트 프로젝트로 소개하는 취지로 말합니다. 스탈린에 대해서는 중립적인 입장이라며, 과도한 탄압이 있었지만 당시가 어려운 시대였고 다르게 갔다면 더 나빴을 수도 있고 아닐 수도 있다고 말합니다. 역사 속 스탈린의 평가가 영웅과 악당 사이를 오갔고 러시아 언론조차 평가가 엇갈린다고 지적합니다. 덧붙여 오늘날 러시아에는 공장과 일자리가 부족하다고 하며, 그 시절이었다면 자신은 화가가 아니라 준의사로 만족했을 것이라고 말합니다.",
    "tags": [
      "기사",
      "스탈린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Барак, где живет смотрящий, называется Кремлем\". - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“‘감시자’가 사는 막사를 크렘린이라고 부른다”",
      "en": "“The Barrack Where the ‘Overseer’ Lives Is Called the Kremlin”"
    },
    "url": "https://web.archive.org/web/20230823010807/https://www.compromat.ru/page_34182.htm",
    "date": "",
    "summary": "이 글은 러시아 매체 《모스콥스키 콤소몰레츠》(МК)에 2014년 1월 실린 알렉산드르 민킨과 미하일 호도르콥스키의 대담으로, 호도르콥스키가 10년 넘게 복역한 교도소 생활과 그 안의 질서를 이야기하는 인터뷰다. 호도르콥스키는 2013년 말 사면 직후 취리히에서 만난 자리에서 정치보다는 수감 생활에 대해 말한다. 그는 석방이 푸틴의 내부 정치적 판단이었다고 보며, 이 결정이 측근들에게 큰 충격을 주었다고 설명한다. 또 2003년 체포 당시 비행기 안에서 벌어진 상황, 수감 초기 교도소 내 규칙과 계층 구분, 그리고 정치범이라는 새로운 부류가 교도소 질서에 던진 파장을 회고한다.",
    "tags": [
      "기사",
      "호도르콥스키",
      "푸틴",
      "민킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Путинюгенд\" устроил провокацию против Петербургского \"ЯБЛОКА\"",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘푸틴유겐트’, 상트페테르부르크 ‘야블로코’에 도발",
      "en": "“Putinjugend” Stages a Provocation Against St. Petersburg’s Yabloko"
    },
    "url": "https://web.archive.org/web/20071114173454/http://www.spb.yabloko.ru/pbl/1495.php",
    "date": "2007-11-13",
    "summary": "이 페이지는 2007년 11월 러시아 야블로코(Яблоко) 정당 상트페테르부르크 지부 웹사이트의 목록 페이지로, 여러 성명과 소식의 제목만 나열되어 있습니다. 본문에 실린 제목은 청년 야블로코의 성명, 사회민주주의 분파 창설, 군 복무와 징병 제도 비판 등 2007년 11월의 당내 활동과 정치 쟁점을 보여 줍니다. 페이지 하단에는 2004년 12월 17일자 「'푸티노유겐트'가 상트페테르부르크 야블로코에 도발을 벌였다」는 기사가 함께 실려 있습니다. 이 기사는 친정부 단체 '함께 가는 사람들' 소속원들이 야블로코 사무실 앞에서 오렌지색으로 칠한 사과 상자를 전달하며 집회를 시도했다고 전하고, 당 측이 이를 낭비이자 도발로 비판했다는 내용입니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Журнальный зал | Континент, 2003 N115 | Евгений ЕРМОЛИН. Письмо от Вовочки.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니 예르몰린, 「보보치카가 보낸 편지」 (『콘티넨트』 2003년 115호)",
      "en": "Yevgeny Yermolin, “A Letter from Vovochka” (Kontinent, 2003, No. 115)"
    },
    "url": "https://web.archive.org/web/20150104053158/http://magazines.russ.ru/continent/2003/115/ermol-pr.html",
    "date": "",
    "summary": "이 글은 문학평론가 예브게니 에르몰린이 2003년 잡지 『콘티넨트』에 실은 평론으로, 작가 블라디미르 소로킨을 둘러싼 논란을 다룹니다. 소로킨의 소설 『푸른 비계』가 음란물 유포죄로 형사 고발당한 사건을 계기로, 그가 과연 문학적 가치를 지닌 작가인지 묻습니다. 글쓴이는 소로킨의 작품이 문학의 본래 조건인 진리와 깊이의 탐구에 얼마나 닿아 있는지 의문을 제기합니다. 아울러 형식의 실험과 조건성을 옹호하는 여러 비평의 입장도 검토하며 예술과 진리의 관계를 논합니다.",
    "tags": [
      "책·논문",
      "소로킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Теплоход «Иосиф Бродский» • Александр Проханов | «Ультра.Культура» Издательство Ильи Кормильцева",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『여객선 ‘이오시프 브로드스키’호』 – 알렉산드르 프로하노프",
      "en": "“The Motor Ship Joseph Brodsky” – Alexander Prokhanov"
    },
    "url": "https://ultraculture.ru/docs/books/102_brodski/",
    "date": "2022-05-09",
    "summary": "프로하노프의 장편소설 『증기선 「이오시프 브로드스키」』를 소개하는 출판사 페이지다. 이 작품은 대통령 선거를 앞둔 러시아 권력 엘리트를 풍자적 가명으로 그린 정치 소설로, 대통령 행정실장이 대통령의 3선 포기와 쿠데타 음모 속에서 결혼식이 열리는 유람선에 타고 있는 인물들을 중심으로 이야기가 전개된다. 출판 당시 서평과 행사 기록들은 이 작품을 현실 정치를 비튼 ‘대통령 연작’의 연장선이자 2008년 선거를 다룬 작품으로 소개하며, 작가 자신의 과장된 문체와 초현실적 장면들을 특징으로 꼽는다. 다만 이 페이지는 2006년 전후의 발간 소식과 평론들을 모은 자료로, 게시일 표기(2022년 5월)와 본문 속 날짜가 서로 다르다는 점을 함께 고려해야 한다.",
    "tags": [
      "책·논문",
      "프로하노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Анатолий Чубайс: цитаты о политике, бизнесе и личной жизни",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아나톨리 추바이스: 정치, 사업, 사생활에 관한 어록",
      "en": "Anatoly Chubais: Quotes on Politics, Business and Personal Life"
    },
    "url": "https://www.kommersant.ru/doc/2212682",
    "date": "2013-06-16",
    "summary": "아나톨리 추바이스의 인용문을 모은 기사로, 1990년대 민영화 과정, 러시아 정치, 기업과 나노기술 사업, 본인의 삶에 대한 발언들을 담고 있습니다. 추바이스는 1990년대 초 민영화가 공산주의를 막기 위한 것이었고, 당시 국가와 법질서가 부실해 소유권을 가까운 사람들에게 넘길 수밖에 없었다고 말합니다. 그는 러시아 정치와 대통령들에 대해 평가하고, 자신이 이끄는 나노기술 국영기업 로스나노의 운영 방식을 설명합니다. 또 도스토옙스키에 대한 비판적 견해와 은퇴 후 삶에 대한 바람도 함께 실려 있습니다. 이 글은 2013년 6월 16일 추바이스의 58번째 생일을 맞아 실린 것으로, 발언의 맥락이 짧게 발췌되어 있다는 점을 감안해야 합니다.",
    "tags": [
      "기사",
      "추바이스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "그외",
    "title": "Banany, jabłka, woda sodowa i wino\". Historia człowieka, który \"stworzył\" Putina",
    "title_lang": "pl",
    "title_tr": {
      "ko": "“바나나, 사과, 탄산수, 그리고 와인”: 푸틴을 ‘만들어 낸’ 사람의 이야기",
      "en": "“Bananas, Apples, Soda Water and Wine”: The Story of the Man Who “Created” Putin",
      "ru": "«Бананы, яблоки, газировка и вино». История человека, который «создал» Путина"
    },
    "url": "https://wiadomosci.onet.pl/swiat/banany-jablka-woda-sodowa-i-wino-historia-czlowieka-ktory-stworzyl-putina/ge8wv9j",
    "date": "2023-02-27",
    "summary": "글레프 파블롭스키는 러시아의 정치학자이자 언론인으로, 푸틴 집권 초기 크렘린의 핵심 정치 기술자로 꼽힌 인물에 대한 기사다. 이 글은 파블롭스키가 어떻게 푸틴 정권의 권력 구조와 여론 조작에 관여했는지, 그리고 그가 \"현실을 만들었다\"고 말한 배경을 다룬다. 본문에 따르면 파블롭스키는 2011년 자리에서 물러난 뒤 반대 진영에 가까워졌다. 그는 2023년 2월 27일 71세로 세상을 떠났으며, 이 기사는 그의 생애를 다룬 연재의 첫 부분이다.",
    "tags": [
      "기사",
      "파블롭스키",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Путин и казино: кто остался в выигрыше | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르 푸틴과 카지노: 이득을 본 사람은 누구인가",
      "en": "Vladimir Putin and the Casinos: Who Came Out Ahead"
    },
    "url": "https://www.svoboda.org/a/24490369.html",
    "date": "2012-02-28",
    "summary": "1992년 상트페테르부르크 시청이 세운 시립 카지노의 수익 구조를 다룬 라디오 자유유럽 기사입니다. 당시 부시장이던 푸틴이 카지노 사업 통제를 맡았고, 수익을 빈곤층 지원에 쓰겠다는 명분이 내걸렸습니다. 기사는 카지노 설립에 관여한 일본 기업 다이나(Dyna)와 조직범죄 연루 의혹, 시 소유 회사의 실제 역할을 자료와 인터뷰를 바탕으로 짚습니다. 그 결과 명목상의 공공 목적과 달리 수익이 조직범죄 쪽으로 흘러갔을 가능성이 제기됩니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дело Путина | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "푸틴 사건",
      "en": "The Putin Case"
    },
    "url": "https://www.svoboda.org/a/27081099.html",
    "date": "2015-06-19",
    "summary": "푸틴 대통령의 '푸틴 사건'으로 불린 형사사건 제144128호를 당시 수사팀에 있던 전 수사관 안드레이 지코프와 나눈 대담이다. 사건은 상트페테르부르크 시 행정부와 연결된 '20세기 트러스트' 기업이 연방 예산을 빼돌린 혐의를 다루며, 1992년 연방 예산 자금의 대부분이 이 기업으로 흘러들었다고 주장한다. 대담자는 이 자금이 해외 계좌로 옮겨졌고, 당시 시 지도부와 연결된 인사들이 사건에 얽혀 있었다고 말한다. 다만 이는 인터뷰 속 주장이며, 사건은 2000년 법적 판단 없이 종결되었다.",
    "tags": [
      "기사",
      "푸틴",
      "지코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Правда ли, что в 1999 году у Ельцина не было других реальных вариантов преемника, кроме Путина? Фрагмент книги Ильи Жегулева «Ход царем». С предисловием, которое журналист написал специально для «Медузы» — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "1999년 옐친에게 푸틴 말고는 현실적인 후계자가 정말 없었을까? 일리야 제굴료프의 책 『차르의 한 수』 발췌, 저자가 ‘메두자’를 위해 따로 쓴 서문 수록",
      "en": "Is It True That in 1999 Yeltsin Had No Realistic Successor Other Than Putin? An Excerpt from Ilya Zhegulev’s Book “The Tsar’s Move,” with a Preface Written Specially for Meduza"
    },
    "url": "https://meduza.io/feature/2021/10/20/pravda-li-chto-v-1999-godu-u-eltsina-ne-bylo-drugih-realnyh-variantov-preemnika-krome-putina",
    "date": "2021-10-20",
    "summary": "1999년 옐친에게 푸틴 말고는 실질적인 후계자 후보가 없었는지를 다룬 글로, 저널리스트 일리야 제굴료프의 책 『말을 움직이다』에서 발췌한 부분과 그가 메두자를 위해 쓴 머리말로 구성되어 있습니다. 글쓴이는 옐친의 측근 '가족' 구성원들과 인터뷰하며 당시 조언자들이 왜 푸틴을 추천했는지 검토합니다. 핵심 주장은 1999년 여름 야보를리 세력(프리마코프와 루시코프)이 우세해 보였기 때문에 대항마가 급히 필요했고, 그 과정에서 유마셰프가 푸틴을 천거했다는 것입니다. 글쓴이는 이 한 번의 조언이 이후 러시아 정치의 방향을 바꾸었다고 평가합니다. 이 글은 1998년 초 유마셰프, 기업가 구신스키와 KGB 출신 관료들이 얽힌 장면, 그리고 푸틴이 상트페테르부르크에서 모스크바로 옮겨 가는 경위를 세부적으로 묘사합니다. 본문에는 당사자들의 부인과 해명도 함께 실려 있습니다.",
    "tags": [
      "기사",
      "옐친",
      "푸틴",
      "제굴료프",
      "유마셰프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Зеленский – портрет украинского тирана — Фонд стратегической культуры",
    "title_lang": "ru",
    "title_tr": {
      "ko": "젤렌스키, 우크라이나 폭군의 초상",
      "en": "Zelensky: Portrait of a Ukrainian Tyrant"
    },
    "url": "https://www.fondsk.ru/news/2024/12/14/zelenskiy-portret-ukrainskogo-tirana.html",
    "date": "2024-12-14",
    "summary": "이 글은 러시아 친정부 성향 매체 '전략문화재단(Фонд стратегической культуры)'에 2024년 12월 14일 실린 칼럼으로, 우크라이나 대통령 젤렌스키를 '폭군'으로 규정하는 인물 비판문입니다. 글쓴이는 젤렌스키가 미국의 조종으로 권력을 잡았고, 그를 캄보디아의 폴 포트에 비유하며 우크라이나 인구 감소와 징집을 강하게 비난합니다. 또한 어린 시절 가정 환경, 코미디언 시절의 경력, 병역 기피 의혹, 정신질환 주장 등 개인 신상을 근거로 그의 인격과 정신 상태를 공격합니다. 다만 글 속 주장들은 출처가 제시되지 않은 단정적 진술이 많아, 사실 근거를 따로 확인해 볼 필요가 있는 선동적 논설로 보는 것이 적절합니다.",
    "tags": [
      "기사",
      "젤렌스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Последний натурал Европы». Что пишут об известных политиках в фанфикшенах – МБХ медиа | МБХ медиа — новости, тексты, видео, подкасты",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“유럽의 마지막 이성애자”: 팬픽은 유명 정치인을 어떻게 그리나",
      "en": "“The Last Straight Man in Europe”: What Fan Fiction Says About Famous Politicians"
    },
    "url": "https://mbk-news.appspot.com/suzhet/poslednij-natural/?amp",
    "date": "2021-01-07",
    "summary": "러시아 팬픽션(фанфикшен) 속 정치인 묘사를 다룬 글입니다. 팬픽션은 영화, 드라마, 애니메이션, 책은 물론 최근에는 정치적 사건을 바탕으로도 쓰이는데, 이 글은 그중 푸틴, 나발니, 메드베데프, 루카센코, 젤렌스키, 트럼프 등이 등장하는 작품들을 소개합니다. 푸틴은 팬픽션마다 모습이 달라지지만, 대체로 엄격하고 단정한 인물로 그려지며 애니메이션 세계관에 들어가거나 연인 관계로 설정되기도 합니다. 나발니는 부패에 맞서는 용감하고 지혜로운 인물로, 메드베데프는 푸틴 곁의 주변 인물이자 종종 희화화된 인물로 나옵니다. 젤렌스키와 트럼프 등 외국 지도자 역시 농담, 풍자, 로맨스 등 다양한 방식으로 등장하며, 글쓴이는 이런 작품들이 정치 현실을 가볍게 비틀고 풍자하는 방식이라고 설명합니다.",
    "tags": [
      "기사",
      "푸틴",
      "나발니",
      "메드베데프",
      "젤렌스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Завтра — еженедельная газета | Газета «Завтра»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「자프트라」(내일) – 주간신문",
      "en": "Zavtra (“Tomorrow”) – Weekly Newspaper"
    },
    "url": "https://web.archive.org/web/20141128160422/http://zavtra.ru/content/view/2005-07-2721/",
    "date": "2005-07-26",
    "summary": "푸틴의 세 번째 임기가 투자자와 러시아 경제에 이롭다는 취지의 알파뱅크 분석가 크리스토퍼 우이퍼 보고서를 두고, 벨콥스키가 쓴 정치 칼럼이다. 글쓴이는 푸틴을 권력에 앉힌 것은 1990년대 민영화의 수혜자들이었고, 푸틴 체제는 옐친 시기의 기득권을 지키고 자산을 현금화하도록 돕는 구조라고 주장한다. 또한 푸틴을 피에 굶주린 독재자나 KGB 출신 강경파로 보는 시각을 반박하며, 그가 신뢰와 의리의 규칙을 따르는 인물이라고 설명한다. 글은 푸틴이 세 번째 임기를 원하지 않으며, 국가를 위해 조기에 물러나고 새로운 세대의 지도자에게 권력을 넘기라고 권한다.",
    "tags": [
      "기사",
      "벨콥스키",
      "푸틴",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мордор | Другая Росссия Э.В. Лимонова",
    "title_lang": "ru",
    "title_tr": {
      "ko": "모르도르",
      "en": "Mordor"
    },
    "url": "https://drugoros.ru/kultfront/mordor",
    "date": "2024-04-05",
    "summary": "",
    "tags": [
      "기사",
      "리모노프"
    ],
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков: У меня нет блогов в соцсетях :: Новости дня / ВЗГЛЯД | ВЗГЛЯД.РУ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프 “소셜미디어에 내 블로그는 없다”",
      "en": "Surkov: I Have No Blogs on Social Media"
    },
    "url": "https://m.vz.ru/news/2013/1/15/615971.html",
    "date": "2013-01-15",
    "summary": "이 글은 러시아 매체 'VZ.ru(브즈글랴트)'에 실린 2013년 1월 15일자 기사로 제목과 달리 본문은 2025년 무렵 우크라이나 정치를 다루고 있습니다. 정치평론가 블라디미르 스카츠코는 발레리 잘루즈니 전 총사령관의 사퇴 발표가 젤렌스키 후임자를 중심으로 한 정치 결집의 신호라고 봅니다. 그는 2027년 대선 실시가 현실적이며, 미국과 러시아는 이를 지지하는 반면 유럽은 반대한다고 주장합니다. 잘루즈니의 당선 가능성은 여러 로비 세력이 후계자에 합의하느냐에 달려 있으며, 합의가 없으면 페도로프, 포로셴코, 부다노프 등 다른 후보들이 경쟁에 나설 수 있다고 전망합니다. 다만 이 글은 스카츠코 개인의 견해를 전하는 것이며, 러시아 매체의 관점이 강하게 담긴 글입니다.",
    "tags": [
      "기사",
      "스카츠코",
      "잘루즈니",
      "젤렌스키",
      "페도로프",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Отец Владислава Суркова не советует сыну уходить в оппозицию",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디슬라프 수르코프의 아버지, 아들에게 야권으로 가지 말라고 조언",
      "en": "Vladislav Surkov’s Father Advises His Son Against Joining the Opposition"
    },
    "url": "https://iz.ru/news/552844",
    "date": "2013-07-01",
    "summary": "이즈베스티야 기자 두 명이 블라디슬라프 수르코프의 아버지 유리 두다예프를 우파에서 만난 인터뷰입니다. 수르코프의 어린 시절은 출생지와 이름, 민족 문제 등으로 신화처럼 전해져 왔는데, 기자들은 아버지와의 대화로 이를 밝히려 합니다. 아버지는 아들이 자신의 경력을 되풀이하고 있다고 말하며, 수르코프가 체첸 혈통이라고 강조합니다. 또한 2002년 이복형 루슬란의 사망 이후 아들이 보인 태도와, 수르코프의 정계 퇴진에 대한 아버지의 견해도 함께 담겨 있습니다.",
    "tags": [
      "기사",
      "수르코프",
      "두다예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://www.fontanka.ru/2019/01/23/126/",
    "title_lang": "",
    "url": "https://www.fontanka.ru/2019/01/23/126/",
    "date": "2019-01-23",
    "summary": "",
    "tags": [
      "기사"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "*****, Вернуть любой ценой — фанфик по фэндому «Политика» | Книга Фанфиков",
    "title_lang": "ru",
    "title_tr": {
      "ko": "*****, 무슨 수를 써서라도 되찾기 – ‘정치’ 팬덤 팬픽",
      "en": "*****, To Be Recovered at Any Cost – “Politics” Fandom Fan Fiction"
    },
    "url": "https://ficbook.net/readfic/13615571?__cf_chl_tk=vU6vsfRQ7DSrINJi4OX5_JwqkIJ7wwlfdRdu1G0oeno-1744898886-1.0.1.1-XBO5nVA80puzT4kqArHGDIwSiz1oABb.iLRMycqdMkQ",
    "date": "2023-06-22",
    "summary": "이 글은 러시아 정치 관련 팬픽 사이트에 올라온 창작 소설입니다. 실존 우크라이나 인사를 모델로 한 두 남성 인물의 사랑과 전쟁 속 이별을 그립니다. 한 인물이 전선 너머로 떠나며 사랑하는 이에게 목걸이를 맡기고, 그 뒤 포로가 되어 소식이 끊기자 다른 인물이 그를 구하려고 위험한 작전에 나서는 과정이 이어집니다. 전장의 공포와 기다림, 상실감이 감정적인 문체로 묘사되며, 실제 사건을 다룬 기록이 아니라 허구의 로맨스 서사입니다.",
    "tags": [
      "게시물"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пять лет Болотной: как власть отреагировала на протесты - BBC News Русская служба",
    "title_lang": "ru",
    "title_tr": {
      "ko": "볼로트나야 5년: 정권은 시위에 어떻게 대응했나",
      "en": "Five Years Since Bolotnaya: How the Authorities Responded to the Protests"
    },
    "url": "https://www.bbc.com/russian/features-38266529",
    "date": "2016-12-10",
    "summary": "2011년 12월 모스크바 볼로트나야 광장 집회는 푸틴 집권 이후 가장 큰 야당 집회였고, 이 글은 그 5년 뒤 권력 측이 시위에 어떻게 반응했는지를 되짚는 BBC 러시아어 서비스의 특집 기사입니다. 당국은 한편으로는 내무부 병력을 투입하고 집회 규모를 낮게 발표했지만, 다른 한편으로는 대규모 체포 없이 집회를 넘기고 방송에서도 비교적 균형 있게 다뤘습니다. 글에 인용된 전 관료와 친정부 인사들은 권력이 시위에 겁을 먹었는지를 두고 엇갈린 입장을 보입니다. 푸틴의 \"바보들(banderlogi)\" 발언, 메드베데프의 정치개혁안, 수르코프의 \"가장 생산적인 부분\" 발언 등 지도부의 상반된 태도도 함께 정리되어 있습니다. 이후 2012년 집회 강경 진압과 시위·NGO 관련 법 제정으로 이어지는 흐름을 짚으며, 볼로트나야 사건은 지금도 34명의 피고인과 함께 종결되지 않았다고 전합니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "메드베데프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин опроверг версию о распавшемся «тандеме» с Медведевым: Политика: Россия: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "푸틴, 메드베데프와의 ‘탄뎀’이 깨졌다는 설 부인",
      "en": "Putin Denies the “Tandem” with Medvedev Has Fallen Apart"
    },
    "url": "https://lenta.ru/news/2020/02/20/tandem/",
    "date": "2020-02-20",
    "summary": "푸틴 대통령이 드미트리 메드베데프와의 '탠덤' 관계가 깨졌다는 추측을 부인한 2020년 2월 타스(TASS)와의 인터뷰 기사입니다. 푸틴은 \"아무것도 깨지지 않았다\"고 답하며, 메드베데프와는 예전처럼 지금도 함께 일하고 있다고 밝혔습니다. 메드베데프가 활동 방향을 바꾼 것도 자연스러운 일이라고 덧붙였습니다. 또한 정부 사퇴 문제를 메드베데프와 미리 논의했다고 말했지만, 그 결정을 누가 언제 알았는지는 밝히지 않았습니다. 기사에 따르면 메드베데프는 1월 15일 정부 사퇴를 발표했고, 이후 안전보장회의 부의장에 임명되었으며, 새 총리로는 미하일 미슈스틴이 임명되었습니다.",
    "tags": [
      "기사",
      "푸틴",
      "메드베데프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "флаги партий",
    "title_lang": "ru",
    "title_tr": {
      "ko": "정당 깃발들",
      "en": "Party Flags"
    },
    "url": "https://www.vexillographia.ru/russia/mod_par3.htm",
    "date": "",
    "summary": "이 페이지는 러시아의 여러 정당·단체·운동이 쓰던 깃발과 상징을 정리한 러시아어 자료입니다. 유라시아 운동(검은 깃발과 칭기즈칸의 별, 이후 보라색 깃발), 통일당, 통합 러시아 등 정치 단체의 깃발 변천을 다룹니다. 그 밖에 여성·환경·종교·애국 단체, 카자크 운동, 러시아 공산당(KPRF)의 깃발과 엠블럼도 소개합니다. 각 항목은 깃발의 색과 도안, 채택 시기, 기록의 출처를 함께 적고 있습니다.",
    "tags": [
      "사이트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мы долго отговаривали автора этого текста, но он очень хотел послушать альбом Инстасамки и Сергея Шнурова Вот ради чего он страдал — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "우리는 필자를 오래 말렸지만 그는 인스타삼카와 세르게이 시누로프의 앨범을 꼭 듣고 싶어 했다. 그가 고통을 견딘 이유",
      "en": "We Spent a Long Time Trying to Talk the Author Out of It, but He Really Wanted to Hear the Instasamka and Sergey Shnurov Album. Here’s What He Suffered For"
    },
    "url": "https://meduza.io/feature/2024/11/26/my-dolgo-otgovarivali-avtora-etogo-teksta-no-on-ochen-hotel-poslushat-albom-instasamki-i-sergeya-shnurova",
    "date": "2024-11-26",
    "summary": "메두자(Meduza)는 2024년 11월 26일 게시된 글로, 인스타삼카(Инстасамка)와 록그룹 '레닌그라드'의 세르게이 시누로프가 함께 낸 미니 앨범 「부머와 조머」를 다룬 음악 리뷰입니다. 글쓴이는 두 아티스트의 이력을 짚으며 이번 협업이 두 사람의 '밈'과 도발을 중심으로 한 커리어에서 나온 것이라고 봅니다. 시누로프는 거친 블랙 로맨스와 풍자로 이름을 얻었다가 최근 정치적 입장을 바꾸었다고 설명합니다. 인스타삼카는 과시적인 래퍼 이미지로 활동하다 2022년 두바이로 떠났다고 소개합니다. 필자는 앨범 음악이 나쁘지 않은 부분도 있지만, 시누로프의 파트는 억지스럽고 부자연스러워 전체적으로 실패작이라고 평가합니다. 다만 두 아티스트의 이름값 때문에 주목을 받는 작품이라고 정리합니다.",
    "tags": [
      "기사",
      "인스타삼카",
      "시누로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Почему бадминтон? \"Медведев играет как моя мама\"",
    "title_lang": "ru",
    "title_tr": {
      "ko": "왜 배드민턴인가? “메드베데프는 우리 엄마처럼 친다”",
      "en": "Why Badminton? “Medvedev Plays Like My Mom”"
    },
    "url": "https://www.inopressa.ru/pwa/article/25Oct2011/inopressa/badminton.html",
    "date": "2011-10-25",
    "summary": "2011년 10월 25일 Inopressa에 실린 영미권 신문 기사 모음으로, 드미트리 메드베데프 대통령이 자신의 블로그에 올린 배드민턴 홍보 영상에 대한 해외 언론의 반응을 정리한 글입니다. 파이낸셜 타임스는 이 영상을 블라디미르 푸틴 총리와 배드민턴을 치는 내용으로, 크렘린 정치기술자들이 꾸민 악의 없는 농담처럼 보았다고 전했습니다. 가디언은 메드베데프가 소셜 미디어에서 \"너무 많은 여가 시간\"이 있다는 말을 듣던 터에 이 영상이 조롱거리가 되었다고 전했습니다. 타임스의 토니 핼핀은 대통령이 웃음거리가 되었고, 이 홍보가 재출마를 기대하던 실망한 지지자들의 관심을 끌지 못할 것이라고 평했습니다.",
    "tags": [
      "기사",
      "메드베데프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ещё раз о «глубинном народе» | Петр и Мазепа",
    "title_lang": "ru",
    "title_tr": {
      "ko": "다시 한번 ‘깊은 민중’에 대하여",
      "en": "Once More on the “Deep People”"
    },
    "url": "https://petrimazepa.com/ru/eschyo_raz_o_glubinnom_narode",
    "date": "2022-11-16",
    "summary": "이 글은 전 크렘린 이데올로그 수르코프가 「노바야 가제타」에 쓴 칼럼 속 '깊은 민중(глубинный народ)' 개념을 분석하는 블로그 글입니다. 필자는 이 개념을 권력에 순응하고 내적 중심이 없으며, 폭력과 위계에 익숙한 사람들을 가리키는 것으로 보고, 19~20세기 러시아 농촌의 역사와 크라스노다르 쿠셰프스카야 사건 같은 사례를 들어 설명합니다. 또한 공식 통계에 잡히지 않는 비공식 경제 인구와 전쟁 여론 조사 결과를 함께 언급하며, 그런 사회적 기반이 푸틴 체제를 떠받치는 구조를 설명합니다. 글의 후반부에서는 러시아군의 전투 능력과 핵전력 문제를 비판적으로 다루며 이 '깊은 민중'이 곧 현재 러시아군의 모습과 겹친다고 주장합니다.",
    "tags": [
      "게시물",
      "수르코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Кириенко: биография, карьера и фото | Коммерсантъ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 키리옌코: 약력, 경력, 사진",
      "en": "Sergey Kiriyenko: Biography, Career and Photos"
    },
    "url": "https://www.kommersant.ru/doc/3108079#comments",
    "date": "2016-10-05",
    "summary": "세르게이 키리옌코가 1997년 보리스 넴초프에 의해 모스크바로 데려와지고, 연료에너지부 제1차관을 거쳐 1998년 4월 35세의 나이로 러시아 최연소 총리가 된 과정을 정리한 코메르산트의 인물 약력 기사다. 기사는 1998년 8월 루블화 평가절하와 디폴트를 겪은 '디폴트 정부'의 수장으로서의 역할, 그 해 말 정계 복귀 시도, 1999년 '우파연합(SPS)' 결성과 모스크바 시장 선거 출마 등을 다룬다. 또한 2000년대 초 블라디미르 푸틴과의 관계, 볼가 연방관구 대통령 전권대표 임명, 그리고 2005년 로사톰으로의 이동까지 이어지는 경력 흐름을 짚는다.",
    "tags": [
      "기사",
      "키리옌코",
      "넴초프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вице-король Донбасса «Медуза» рассказывает, как Сергей Кириенко за время войны попал в «ближний круг» Владимира Путина, а теперь готовит присоединение Донбасса и «образ будущей России» — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "돈바스의 부왕: 세르게이 키리옌코는 전쟁 중 어떻게 푸틴의 ‘측근 그룹’에 들어가 돈바스 합병과 ‘러시아의 미래상’을 준비하게 되었나",
      "en": "The Viceroy of Donbas: How Sergey Kiriyenko Made It into Vladimir Putin’s “Inner Circle” During the War and Is Now Preparing the Annexation of Donbas and an “Image of Russia’s Future”"
    },
    "url": "https://meduza.io/amp/feature/2022/06/08/vitse-korol-donbassa",
    "date": "2022-06-08",
    "summary": "전 크렘린 내부정치 블록을 이끄는 세르게이 키리옌코가 전쟁 기간 동안 푸틴에게 더 가까이 다가가 권한을 넓혔다는 내용의 「메두자」 기사입니다. 기사는 키리옌코가 자칭 DNR·LNR과 점령된 헤르손·자포리자 지역을 관리하게 되었고, 그의 부하들이 전쟁 이후 러시아의 '이미지'를 준비하는 임무를 맡았다고 전합니다. 익명의 소식통들은 이 이미지의 바탕으로 '자유 대륙'이라는 구상이 거론된다고 말합니다. 또 기사는 돈바스 병합을 위한 주민투표 준비, 지역 간 '후원' 프로젝트, 그리고 키리옌코가 푸틴의 후계자가 되려 한다는 관측도 다룹니다. 다만 이 내용은 기사 본문의 익명 취재원 진술에 근거한 것이며, 기사 작성 시점에 크렘린 측은 답변하지 않았습니다.",
    "tags": [
      "기사",
      "키리옌코",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Дугин: Путин — это правитель консервативного нигилизма",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉산드르 두긴: 푸틴은 보수적 허무주의의 통치자다",
      "en": "Alexander Dugin: Putin Is a Ruler of Conservative Nihilism"
    },
    "url": "https://web.archive.org/web/20201231004615/https://zavtra.ru/blogs/ya_uzhe_vizhu_rezul_tat_virozhdeniya_svoih_idej",
    "date": "",
    "summary": "이 페이지는 극우 사상가 알렉산드르 두긴이 2020년 『자프트라』 블로그에 실린 대담 내용을 옮긴 글입니다. 두긴은 현재 러시아 사회가 이른바 '자유주의' 쪽과 '애국주의' 쪽으로 나뉘어 있다고 보며, 자유주의는 1990년대 이후 엘리트층과 국제적 영향력을 바탕으로 우위를 점해 온 체계적 이념이라고 주장합니다. 반면 애국주의 진영은 뚜렷한 이념이나 제도적 대표성, 정치적 구현체를 갖추지 못한 채 자유주의를 거부하는 정서에 가깝다고 설명합니다. 그는 푸틴 체제를 자유주의 노선을 완전히 걷어내지 못하고 애국주의 세력을 억제하는 중간 지점에 서 있는 권력으로 그립니다. 대담 후반부에서는 브레주네프 시기의 '정체'와 소련 붕괴를 '사고의 마비'로 비유하며, 현재의 상황도 그와 비슷한 정신적 붕괴의 징후라고 진단합니다.",
    "tags": [
      "기사",
      "두긴",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков дискредитирует Березовского: команда Волошина разводится с олигархом | polit.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프, 베레좁스키를 깎아내리다: 올리가르히와 갈라서는 볼로신 팀",
      "en": "Surkov Discredits Berezovsky: Voloshin’s Team Parts Ways with the Oligarch"
    },
    "url": "https://polit.ru/articles/mir/surkov-diskreditiruet-berezovskogo-komanda-voloshina-razvoditsya-s-oligarkhom-2000-07-12/",
    "date": "2000-07-12",
    "archive_date": "2025-11-16",
    "summary": "블라디슬라프 수르코프가 「코메르산트」와의 인터뷰에서 보리스 베레좁스키의 정치적 행보를 \"큰 블러프\"라고 깎아내린 기사다. 크렘린 행정실 부실장인 수르코프는 베레좁스키가 한때 최고위 인사들과 가깝게 지냈고 그의 조언이 일부 결정의 바탕이 되기도 했다고 인정하면서도, 그가 두마에 새 교섭단체를 꾸릴 수 있다는 주장은 등록 요건에도 못 미칠 것이라며 일축한다. 같은 시기 베레좁스키는 두마를 개편해 새로운 독립 교섭단체를 만들자고 주장하고, 지방 주지사들과 함께 '건설적 야당' 성격의 새 정당을 준비 중이라고 밝혔다. 기사는 이를 두고 크렘린 관료들이 베레좁스키와 공개적으로 거리를 두기 시작했고, 그가 비공식 접촉 통로를 잃으면서 정치적 영향력이 줄어든 상황을 보여 준다고 분석한다. 또한 보릴 볼로신과 베레좁스키를 한 묶음으로 보던 세력을 둘로 갈라놓으려는 의도도 읽힌다.",
    "tags": [
      "기사",
      "수르코프",
      "볼로신",
      "베레좁스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дугин: правда о Лимонове :: Политика / ВЗГЛЯД | ВЗГЛЯД.РУ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "두긴: 리모노프에 관한 진실",
      "en": "Dugin: The Truth About Limonov"
    },
    "url": "https://vz-ru.cdn.ampproject.org/v/s/vz.ru/amp/politics/2007/5/18/82996.html?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_ct=1729918215442&_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17299182130743&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fvz.ru%2Fpolitics%2F2007%2F5%2F18%2F82996.html",
    "date": "2007-05-18",
    "summary": "알렉산드르 두긴이 2007년 《브즈글랴트》와 한 인터뷰로, 에두아르트 리모노프와 함께 이끌었던 민족볼셰비키당(NBP)의 역사를 돌아본 글입니다. 두긴은 1993년 옐친 체제와 구 야당의 실패에 실망해 리모노프와 손잡고 젊은 층을 겨냥한 운동을 시작했다고 말합니다. 그는 민족볼셰비키주의가 나치즘과는 다른 흐름이며, 당시의 상징 역시 도발적 패러디에 가까웠다고 설명합니다. 두긴은 당이 점점 리모노프의 도발과 과격한 행동으로 흘렀고, 그 탓에 1998년 자신은 당을 떠났다고 회고합니다. 또한 그는 푸틴이 소련기 상징과 강한 국가를 되살리는 방식으로 사실상 민족볼셰비키의 원리를 구현하고 있다고 평가합니다.",
    "tags": [
      "기사",
      "두긴",
      "리모노프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов БИБЛИОГРАФИЯ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "에두아르트 리모노프 저작 목록",
      "en": "Eduard Limonov: Bibliography"
    },
    "url": "https://www.limonow.de/#",
    "date": "",
    "summary": "이 페이지는 러시아 작가 에두아르트 리모노프(1943–2020)의 작품 목록을 정리한 서지 목록이다. 소설, 시집, 정치 논문, 자전적 산문 등 여러 장르에 걸친 그의 저작이 각 판본별로 출판사, 연도, 쪽수, ISBN과 함께 나열되어 있다. 시집 『호텔 윈슬로의 시』, 『디포지타리움』, 『Vol.』 등 주요 작품의 여러 판과 외국어 번역본도 포함되어 있다. 또한 일부 판본의 내용 차이나 저자 표기 오류 같은 서지 정보의 세부 사항도 함께 기록되어 있다.",
    "tags": [
      "사이트",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Двадцать лет спустя: чем занимались российские бизнесмены в 1990-х | Forbes Life",
    "title_lang": "ru",
    "title_tr": {
      "ko": "20년 후: 러시아 기업인들은 1990년대에 무엇을 했나",
      "en": "Twenty Years Later: What Russian Businessmen Were Doing in the 1990s"
    },
    "url": "https://www.forbes.ru/forbeslife-photogallery/dosug/300407-dvadtsat-let-spustya-chem-zanimalis-rossiiskie-biznesmeny-v-199?image=155005",
    "date": "",
    "summary": "",
    "tags": [
      "기사"
    ],
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Горбачёв был в бешенстве!»- Назарбаев рассказал о скандале Ельцина и Горбачёва",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“고르바초프는 격분했다!” 나자르바예프, 옐친과 고르바초프의 다툼을 말하다",
      "en": "“Gorbachev Was Furious!” Nazarbayev Recounts the Row Between Yeltsin and Gorbachev"
    },
    "url": "https://dzen.ru/a/ZO4XefthzAHxKqMe",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "옐친",
      "고르바초프",
      "나자르바예프"
    ],
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Конец эпохи Суркова во внешней политике России на постсоветском пространстве: что дальше? - lovejoy7777777 — КОНТ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "구소련권을 상대로 한 러시아 대외 정책에서 수르코프 시대의 종말: 그다음은?",
      "en": "The End of the Surkov Era in Russia’s Foreign Policy in the Post-Soviet Space: What Next?"
    },
    "url": "https://cont.ws/@lovejoy7777777/1591386",
    "date": "2020-02-22",
    "summary": "2019년 2월 발표된 수르코프의 글 「푸틴의 장기 국가」를 계기로, 수르코프가 푸틴 대통령의 보좌관직에서 물러난 2020년 2월의 인사 변화를 짚는 분석 글입니다. 글쓴이는 수르코프가 맡았던 구소련권 외교와 우크라이나·돈바스 문제가 드미트리 코자크에게 넘어간 것을 두고, 실무형 인물의 등장이 외교 노선의 연속성을 의미하는지 따져 봅니다. 다만 시리아 문제는 코자크의 소관이 아니며, 돈바스 문제는 미국과 민주당의 움직임, 민스크 협정 이행 여부에 따라 달라질 것이라는 전망에 그칩니다.",
    "tags": [
      "기사",
      "수르코프",
      "코자크",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин, оказывается, еврей, а Сурков чеченец - Kavkazcenter.com",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알고 보니 볼로신은 유대인, 수르코프는 체첸인",
      "en": "Voloshin, It Turns Out, Is Jewish, and Surkov Is Chechen"
    },
    "url": "https://www.kavkazcenter.com/russ/content/2003/01/16/3316/voloshin-okazyvaetsya-evrej-a-surkov-chechenets.shtml",
    "date": "2003-01-16",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "볼로신"
    ],
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "«И „Рома“, и „БАБ“ — это акция Лужкова»: как это делалось в Москве-99 | Открытый Университет | Open University",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“‘로마’도 ‘БАБ’도 루시코프의 작전이다”: 1999년 모스크바, 그 일은 이렇게 벌어졌다",
      "en": "“Both ‘Roma’ and ‘BAB’ Are Luzhkov’s Stunt”: How It Was Done in Moscow in ’99"
    },
    "url": "https://openuni.io/course/2/lesson/20/material/301/",
    "date": "2015-11-26",
    "summary": "이 글은 『코메르산트-블라스트』가 1999년 여름 모스크바에서 벌어진 익명 광고 공방을 현장 취재로 추적한 기사를 오픈 유니버시티가 다시 실은 것입니다. 그해 7월 쿠투조프 대로 등에 \"로마는 가족을 생각한다\"라는 문구와 함께 시브네프티 이사 로만 아브라모비치의 얼굴이 담긴 광고판이 나타났고, 이어 \"바오밥을 없애라\"는 생텍쥐페리 인용 광고가 등장했습니다. 바오밥의 뒷글자 세 개를 대문자로 써서 베레좁스키의 이름 약자(БАБ)를 암시한 것입니다. 광고주는 가명으로 현금을 내고 계약했으며 연락처도 남기지 않았고, 한 광고대행사는 수상한 행동 때문에 계약을 파기했으며 아브라모비치 광고는 시브네프티 측 항의로 하루도 안 돼 내려졌습니다. 옐친 대통령의 측근 그룹 '가족'과 루시코프 모스크바 시장 진영이 서로를 겨냥해 벌인 정치 공작으로 읽히며, 대통령 행정부의 한 고위 관계자는 두 광고 모두 루시코프 쪽 작품이라고 주장했고 루시코프 측 광고사 대표는 관여를 부인했습니다. 이후 \"루즈니코프를 위한 의자\"라는 맞받아치기 광고가 신문에 실린 일도 함께 소개됩니다.",
    "tags": [
      "기사",
      "루시코프",
      "아브라모비치",
      "베레좁스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Это языческая парадигма. Это создание идола». Религиовед Александр Солдатов о военной эзотерике РПЦ - Полигон",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“이것은 이교적 패러다임이다. 우상을 만드는 일이다”: 종교학자 알렉산드르 솔다토프가 말하는 러시아정교회의 전쟁 밀교",
      "en": "“It’s a Pagan Paradigm. It’s the Creation of an Idol”: Religious Scholar Alexander Soldatov on the Russian Orthodox Church’s War Esotericism"
    },
    "url": "https://poligonmedia.appspot.com/aleksandr-soldatov/",
    "date": "2024-11-07",
    "summary": "러시아 종교학자 알렉산드르 솔다토프가 러시아 정교회(РПЦ)의 최근 행보를 비판하는 인터뷰다. 그는 총대주교 키릴의 발언과 '특별군사작전'을 둘러싼 설교가 복음보다 제국적 원한과 군사적 낭만에 기대고 있다고 본다. 전쟁용 부적을 성별하는 일, 구약을 끌어와 전쟁을 성전으로 정당화하는 일, 살인의 계명을 뒤집어 읽는 해석 등을 사례로 든다. 그는 이것이 기독교보다 우상숭배와 신화적 민족주의에 가까운 '이교적 패러다임'이라고 주장한다.",
    "tags": [
      "기사",
      "솔다토프",
      "키릴 총대주교"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Две-три недели максимум – и война закончится». Арестович объяснил те свои слова | Наша Ніва",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“길어야 2~3주면 전쟁은 끝난다”: 아레스토비치, 자신의 그 발언을 해명",
      "en": "“Two or Three Weeks at Most and the War Will Be Over”: Arestovych Explains Those Words of His"
    },
    "url": "https://nashaniva.com/amp/ru/345688",
    "date": "2024-06-25",
    "summary": "2022년 초 우크라이나 대통령실 전 고문 알렉세이 아레스토비치가 유튜브 인터뷰에서 자신의 발언을 해명한 기사입니다. 그는 개전 초 \"두세 주면 전쟁이 끝난다\"고 했던 말이 이스탄불 협상 일정에 근거한 것이었다고 설명합니다. 또 러시아가 3월에 이미 전쟁이 실수였다는 것을 알고 있었다고 주장하며, 휴전은 러시아 쪽이 먼저 제안해야 하고 프랑스·중국·미국 등의 중재가 필요하다고 말합니다. 아울러 2005년 두긴과의 만남과 우크라이나 정보기관 근무 경험, 해외 거주 중인 아내와의 관계도 언급합니다.",
    "tags": [
      "기사",
      "아레스토비치",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Арестович в интервью \"АК\": Украине нужен стратегический перелом в войне | За рубежом | ERR",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아레스토비치 「АК」 인터뷰: 우크라이나에는 전쟁의 전략적 전환점이 필요하다",
      "en": "Arestovych in an Interview with “AK”: Ukraine Needs a Strategic Turning Point in the War"
    },
    "url": "https://rus.err.ee/1609119572/arestovich-v-intervju-ak-ukraine-nuzhen-strategicheskij-perelom-v-vojne",
    "date": "2023-10-02",
    "summary": "이 페이지는 에스토니아 공영방송 ERR 러시아어판에 실린, 전 대통령실 고문 알렉세이 아레스토비치와의 인터뷰 기사입니다. 아레스토비치는 자포리자 지역에서 진행 중인 우크라이나군의 공세 목적과 그 어려움을 설명합니다. 그는 러시아 남부 전선이 두 개의 철도선, 즉 크림교와 볼노바하-멜리토폴 노선에 의존하고 있다고 보고, 이를 끊는 것이 공세의 핵심 과제라고 말합니다. 또한 서방이 제공한 장거리 무기가 방어에는 충분하지만 이런 대규모 공세에는 부족하다고 지적하며, 보병 손실을 줄이기 위해 더 많은 지원이 필요하다고 주장합니다. 아울러 공세에 투입된 병력 대부분이 동원된 민간인이라는 점을 언급하고, 우크라이나는 정치적 상황이 불리해지기 전에 전략적 전환을 이루어야 한다는 입장을 밝힙니다.",
    "tags": [
      "기사",
      "아레스토비치"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Падение Ельцина с моста (Цифровая версия)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "옐친의 다리 추락 (디지털판)",
      "en": "Yeltsin’s Fall from the Bridge (Digital Edition)"
    },
    "url": "https://terletski.ru/cifrovye-kopii/padenie-elcina-s-mosta-digital/",
    "date": "",
    "summary": "이 페이지는 비탈리 테를레츠키가 글과 그림을 맡은 그래픽 노블 「옐친의 다리 추락」의 디지털 판을 소개하는 상품 안내입니다. 다루는 사건은 1989년 9월 28일 보리스 옐친에게 일어난 일로, 옐친이 다리에서 떨어졌다고 알려진 사건입니다. 이 일은 소련 최고회의 회의에서 길게 논의되었고 중앙 텔레비전으로 중계되었으며 중앙 언론에도 실렸는데, 소련 최고 국가기관에서 이런 공개 논의가 열린 것은 전례가 없던 일이라고 소개합니다. 실제로 무슨 일이 있었는지는 끝내 밝혀지지 않았다고 하며, 책은 위키백과 항목을 바탕으로 한 그래픽 형식의 조사 작업을 표방합니다. 전자책은 152쪽, 145×210mm 판형의 흑백이고 표지 그림은 카챠가 그렸으며, 아직 올라온 후기는 없습니다.",
    "tags": [
      "사이트",
      "옐친",
      "테를레츠키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дмитрий Евгеньевич Галковский - Традиция",
    "title_lang": "ru",
    "title_tr": {
      "ko": "드미트리 예브게니예비치 갈콥스키",
      "en": "Dmitry Yevgenyevich Galkovsky"
    },
    "url": "https://m.traditio.wiki/%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B9_%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D1%8C%D0%B5%D0%B2%D0%B8%D1%87_%D0%93%D0%B0%D0%BB%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9",
    "date": "2022-10-11",
    "archive_date": "2025-06-15",
    "summary": "드미트리 갈콥스키를 소개하는 위키 항목으로, 그가 현대 러시아의 철학자이자 작가, 음모론자, 칼럼니스트, 블로거라고 밝힙니다. 그의 역사 개념인 '크립토 식민지' 이론은 외관상 독립된 나라가 실제로는 외국에서 통제된다는 주장으로, 소련을 영국이 비밀리에 관리한 나라로 보고 현재 러시아 연방도 같은 맥락에서 설명합니다. 또한 그는 '오리 운동'이라는 온라인 게임 공동체 조직을 이끌었다고 소개되며, 이 운동은 비밀 결사 같은 위계와 암호 체계를 갖춘 것으로 묘사됩니다. 항목은 그의 학력과 『막다른 골목』, 『오리 친구』 시나리오, 여러 논문집 등 저작 목록과 2002년 수상 경력을 함께 정리하고 있습니다.",
    "tags": [
      "사이트",
      "갈콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Игорь Стрелков — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "이고리 스트렐코프",
      "en": "Igor Strelkov"
    },
    "url": "https://neolurk.org/wiki/%D0%98%D0%B3%D0%BE%D1%80%D1%8C_%D0%A1%D1%82%D1%80%D0%B5%D0%BB%D0%BA%D0%BE%D0%B2",
    "date": "",
    "archive_date": "2026-07-15",
    "summary": "이 페이지는 러시아 인터넷 위키 '네오루르크'에 실린 이고리 스트렐코프(기르킨)의 인물 항목으로, 우크라이나 동부 분쟁에 깊이 관여했던 군사·정치 인물을 비판적 시각에서 정리한 글입니다. 2014년 돈바스 무장 봉기를 이끈 인물로서의 경력, 2015년 이후 여러 정치 활동, 그리고 2022년 특별군사작전 이후 푸틴 정권을 비판하며 총동원을 요구해 온 행적을 다룹니다. 또한 2023년 말 체포되어 징역형을 선고받은 경과와 그의 '분쟁 조장' 책임 문제, 여러 논란이 이어집니다. 다만 본문이 조롱과 욕설이 섞인 풍자 문체로 쓰여 있어 사실 관계와 평가를 구분해서 읽을 필요가 있습니다.",
    "tags": [
      "사이트",
      "스트렐코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Я должен был ему помогать, а он мне», - Жириновский о первом сексуальном опыте | Межа",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“나는 그를, 그는 나를 도와야 했다”: 지리놉스키가 말하는 첫 성 경험",
      "en": "“I Was Supposed to Help Him, and He Me”: Zhirinovsky on His First Sexual Experience"
    },
    "url": "https://mezha-net.cdn.ampproject.org/v/s/mezha.net/ua/movie/103654-ya-dolzhen-byl-emu-pomogat-a-on-mne-zhirinovskij-o-pervom-seksualnom-opyte/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17304693723442&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fmezha.net%2Fua%2Fmovie%2F103654-ya-dolzhen-byl-emu-pomogat-a-on-mne-zhirinovskij-o-pervom-seksualnom-opyte%2F",
    "date": "2018-11-17",
    "summary": "러시아 정치인 블라디미르 지리놉스키가 라디오 방송에 나와 어린 시절 첫 성적 경험을 이야기한 기사다. 그는 이웃 소년의 요구로 헛간에서 자위행위를 도왔던 일을 회상했다. 진행자가 이 일이 그의 삶에 영향을 주었는지 묻자, 그는 자신은 그렇지 않다고 부인했다. 기사에는 같은 시기 우크라이나 보안국이 그를 조사하고 2014년 '인민공화국' 무장단체 자금 조달 혐의로 의심을 통보했다는 내용도 함께 실려 있다.",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Betelgeuse | Paideuma.tv",
    "title_lang": "en",
    "title_tr": {
      "ko": "베텔게우스",
      "ru": "Бетельгейзе"
    },
    "url": "https://paideuma.tv/group/betelgeuse",
    "date": "2019-11-27",
    "summary": "Betelgeuse는 시기를 특정할 수 없을 만큼 오래전에 만들어졌다고 소개하는 실험적 개념 음악 집단의 자기소개 페이지입니다. 집단의 구성원이 누구인지조차 알려져 있지 않으며, 다양한 악기와 전자 장비, 소프트웨어를 사용해 자신들의 곡을 연주합니다. 이들의 곡은 존재한 적 없는 장치와 기계에 대한 기술 설명서 같은 형식을 띠며, 때로는 다른 작가와 음악가의 작품을 다루기도 합니다. 또한 이 집단은 사람들이 자신들의 음악을 적게 들을수록 집단과 청취자 모두에게 좋다고 여깁니다.",
    "tags": [
      "영상·음악"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Hans Zivers - Кровавый Навет",
    "title_lang": "ru",
    "title_tr": {
      "ko": "한스 지베르스 – 피의 비방(Кровавый навет)",
      "en": "Hans Zivers – Blood Libel"
    },
    "url": "http://zivers.lenin.ru/",
    "date": "",
    "summary": "이 페이지는 러시아 음악가 한스 지베르스(Ганс Зиверс)가 1981~84년에 만든 노래들을 1986년 아마추어 장비로 녹음한 앨범 소개 페이지입니다. 모스크바 1970년대 말~80년대 초 지하 예술계를 돌아보는 자료로 엮였으며, 관련 평론과 함께 소개되어 있습니다. 본문에는 \"아스타롯\", \"안나벨\", \"레스보스 섬\", \"나르키소스\" 등 21곡의 가사가 실려 있습니다. 가사는 악마적 이미지, 신화와 연금술 상징, 기괴하고 도발적인 성적 묘사가 뒤섞인 것이 특징입니다.",
    "tags": [
      "영상·음악",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Все любят мертвых. Но я пока жив» «Россия 34» — лучший альбом Славы КПСС. Прямой и честный, без всяких ухмылок — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“모두가 죽은 자를 사랑한다. 하지만 나는 아직 살아 있다”: 「로시야 34」는 슬라바 KPSS의 최고 앨범. 비웃음 없이 솔직하고 정직하다",
      "en": "“Everyone Loves the Dead. But I’m Still Alive”: “Rossiya 34” Is Slava KPSS’s Best Album. Direct and Honest, Without Any Smirking"
    },
    "url": "https://meduza.io/feature/2024/10/30/vse-lyubyat-mertvyh-no-ya-poka-zhiv?utm_source=twitter&utm_medium=main",
    "date": "2024-10-30",
    "summary": "러시아 래퍼 슬라바 KPSS(본명 뱌체슬라프 마시노프)의 자전적 앨범 「Россия 34」를 다룬 글입니다. 2017년 옥시미론과의 배틀로 알려진 그가 2024년 들어 스트림 활동과 OG Buda와의 피처링 등으로 주목받는 가운데, 이 앨범에서는 이전의 냉소적 포스트아이러니 대신 솔직하고 직설적인 태도를 보였다고 평합니다. 앨범은 하바롭스크에서 상경해 페테르부르크에서 성장해 온 과정과, 하바롭스크·페테르부르크 뒷골목의 마약, 죽음, 경찰과의 충돌 같은 팍팍한 삶을 그립니다. 특히 「Все любят мертвых」는 역사 속 인물들을 통해 현실 권력을 간접적으로 비판하는 곡으로 소개되며, 글은 이 앨범을 래퍼 개인의 변화를 보여 주는 중요한 전환점으로 봅니다.",
    "tags": [
      "기사",
      "슬라바 KPSS",
      "옥시미론"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Роль молодежи Бурятии в реализации политики атеизации населения (1920-е гг. ) – тема научной статьи по истории и археологии читайте бесплатно текст научно-исследовательской работы в электронной библиотеке КиберЛенинка",
    "title_lang": "ru",
    "title_tr": {
      "ko": "주민 무신론화 정책의 실현에서 부랴티야 청년이 한 역할 (1920년대)",
      "en": "The Role of Buryatia’s Youth in Implementing the Policy of Atheizing the Population (1920s)"
    },
    "url": "https://cyberleninka.ru/article/n/rol-molodezhi-buryatii-v-realizatsii-politiki-ateizatsii-naseleniya-1920-e-gg",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Домогательства Жириновского",
    "title_lang": "ru",
    "title_tr": {
      "ko": "지리놉스키의 성추행",
      "en": "Zhirinovsky’s Sexual Harassment"
    },
    "url": "https://web.archive.org/web/20230711002205/https://spletnik.ru/155808_domogatelstva-zhirinovskogo",
    "date": "2018-03-22",
    "summary": "이 페이지는 2018년 3월 러시아 가십 사이트 Spletnik.ru에 올라온 글로, 자유주의민주당 지도자 지리놉스키에 대한 성추행 의혹을 다룹니다. 게시물 아래 댓글 일부와 1999년 5월 19일자 APN 기사, 그리고 2006년 2월 14일자 FLB 기사가 함께 실려 있습니다. 1999년 기사는 공산당 측이 국가두마에 돌렸다는 여성 노바크의 편지를 그대로 옮긴 것으로, 편지 작성자는 지리놉스키에게 일자리와 돈을 약속받은 뒤 그의 집에서 강요에 의한 성적 행위를 당했다고 주장합니다. 다만 기사 스스로 이 내용이 정치적 조작일 가능성도 배제하지 않으며, 편지 내용은 검증되지 않은 주장입니다. 2006년 기사는 미성년자 납치와 성폭행 혐의를 담은 고소장 사본이 언론에 전달되었다는 내용을 전하지만, 혐의의 사실 여부는 확인되지 않았습니다.",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Жириновский — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르 지리놉스키",
      "en": "Vladimir Zhirinovsky"
    },
    "url": "https://neolurk.org/wiki/%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%96%D0%B8%D1%80%D0%B8%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9",
    "date": "",
    "archive_date": "2026-11-18",
    "summary": "이 페이지는 러시아 정치인 블라디미르 지리놉스키를 조롱조로 다룬 네오루르크 위키 문서입니다. 본문은 그가 1990년대 이후 자유민주당(LDPR)을 이끌며 극단적인 민족주의 발언과 소란으로 주목받은 인물이었다는 점을 비꼬는 투로 서술합니다. 또한 그가 크렘린 체제의 \"맞수\" 역할을 하며 여론을 떠보는 역할을 했다는 주장과, 2022년 4월 사망 소식과 그 전후의 혼란스러운 보도를 함께 다룹니다. 다만 내용 대부분이 욕설과 과장, 근거 없는 음모론에 기대고 있어 사실 정보로 보기는 어렵습니다.",
    "tags": [
      "사이트",
      "지리놉스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Это была функция не просто кукловода, но демиурга\" - РИА Новости, 01.03.2020",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“그것은 단순한 꼭두각시 조종사가 아니라 데미우르고스의 역할이었다”",
      "en": "“It Was the Role Not Just of a Puppeteer but of a Demiurge”"
    },
    "url": "https://ria.ru/20130508/936479439.html",
    "date": "2013-05-08",
    "summary": "푸틴 대통령의 측근이던 블라디슬라프 수르코프의 발언에 대해 여러 인사가 반응한 2013년 5월 RIA 노보스티 기사입니다. 수르코프가 통합러시아당이 최소 10년은 유지될 것이라고 말한 데 대해 푸틴은 그 말이 흥미롭다며, 오히려 수르코프가 자신을 위해 일한다고 답했습니다. 메드베데프는 '주권 민주주의'라는 표현이 이상적이지 않다고 지적했고, 글레프 파블롭스키는 수르코프가 선거와 정당, 지방 주지사 사업을 하나의 정치 의제로 묶어 프로그래밍했다고 설명했습니다. 미하일 호도르콥스키는 수르코프의 \"일반 시민 1억 4천만 명의 의견이 국가 정책을 결정해야 한다\"는 말에 동의한다고 밝혔습니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "메드베데프",
      "파블롭스키",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Зенькович Н. А. \"Покушения и инсценировки: От Ленина до Ельцина.\"",
    "title_lang": "ru",
    "title_tr": {
      "ko": "N. A. 젠코비치 『암살 미수와 자작극: 레닌에서 옐친까지』",
      "en": "N. A. Zenkovich, “Assassination Attempts and Staged Incidents: From Lenin to Yeltsin”"
    },
    "url": "https://web.archive.org/web/20070928120009/http://galaxy.com.ua/publications/library/pokush/16.htm",
    "date": "",
    "summary": "1990년 9월 모스크바에서 옐친이 탄 승용차가 교차로에서 개인 자동차와 부딪힌 사고를 다룬 글입니다. 당시 여러 소문이 돌았지만, 운전자 예린(Ерин)은 신호 무시로 생긴 단순 교통사고라고 해명했습니다. 글은 1992년 6월 도로에서 울린 총성도 같은 방식으로 살핍니다. 실제로는 대통령 차량이 지나갈 길에 쓰러진 큰 사슴을 경호원들이 쏘아 치운 일이었습니다. 1996년 3월 극장 앞에서 경호원이 한 승용차를 세운 사건도 다룹니다. 이 역시 무장 테러가 아니라 신호를 무시한 민간인 차량을 경호팀이 제지한 일이었고, 당사자들은 확인 후 풀려났습니다. 저자는 옐친 주변에서 이런 사건이 소문으로 과장되는 과정과, 그 소문이 생기는 배경을 함께 짚습니다.",
    "tags": [
      "책·논문",
      "옐친",
      "예린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Апокалипсис уже наступил\" Интервью с писателем Захаром Прилепиным: Культура: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“종말은 이미 왔다”: 작가 자하르 프릴레핀 인터뷰",
      "en": "“The Apocalypse Is Already Here”: An Interview with Writer Zakhar Prilepin"
    },
    "url": "https://lenta.ru/articles/2011/05/11/zakhar/",
    "date": "2011-05-11",
    "summary": "2011년 5월 레이타루(Lenta.ru)에 실린 작가 자하르 프릴레핀과의 인터뷰입니다. 인터뷰는 그의 신작 중편 「검은 원숭이」를 중심으로, 2007년 「그레흐」 이후 처음 나온 대형 산문이 왜 이토록 어둡게 쓰였는지를 다룹니다. 작가는 이 작품을 인간 심리의 어두운 면을 그린 '지옥으로의 여행'이라고 설명하며, 주인공의 개인적 지옥이 바깥 세계에 그대로 비친다고 말합니다. 또 주인공이 작가 자신과 겹쳐 보이지만 그 거리를 강조하고, 정치와 문학은 분리해서 생각한다고 밝힙니다.",
    "tags": [
      "기사",
      "프릴레핀"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кремлевские стенания - Коммерсантъ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크렘린의 탄식",
      "en": "Kremlin Lamentations"
    },
    "url": "https://www.kommersant.ru/doc/1642377",
    "date": "2011-05-23",
    "summary": "이 글은 2011년 5월 코메르산트의 주간지 «블라스트»가 기획한 '푸틴 이후 VIP 회고록 가상 집필' 프로젝트의 첫 편으로, 작가 자하르 프릴레핀이 대통령 행정실 제1부실장 블라디슬라프 수르코프의 미래 회고록을 대신 써 본 것입니다. 편집부 서문은 푸틴 시대가 언젠가 끝나면 지금의 권력 핵심 인사들이 하나같이 자신이 그 시절 얼마나 고통받았고 체제에 얼마나 저항했는지를 이야기할 것이라고 예측하며 이 기획의 취지를 밝힙니다. 프릴레핀이 그려 낸 수르코프는 권좌에서 물러나 눈 덮인 시골집에서 얼음 깨는 도끼를 들고 지내는 쓸쓸한 노인이며, 자신이 지식인과 정치가 모두에게 실망했고 오랫동안 고독했다고 토로합니다. 그는 자신의 구상이 국가를 빈곤, 분리주의, 군과 관료 조직의 붕괴, 올리garch 지배에서 건져 냈고 혁명이 일어날 토대까지 마련했다고 자부하며, 아무도 자신의 말을 듣지 않았다고 한탄합니다. 회고록의 후반부는 혁명 직전 크렘린의 마지막 밤을 묘사하는데, 거기에서 수르코프는 계획서를 쓰레기통에 버리고 배신을 알면서도 정부에 알리지 않았다고 말하는 등 자신이 모든 판을 쥐고 있었다는 식의 자기변명과 과대망상을 풍자적으로 드러냅니다.",
    "tags": [
      "기사",
      "수르코프",
      "프릴레핀",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "ХОДОРКОВСКИЙ О СУРКОВЕ » СКАНДАЛЫ.ру",
    "title_lang": "ru",
    "title_tr": {
      "ko": "호도르콥스키가 말하는 수르코프",
      "en": "Khodorkovsky on Surkov"
    },
    "url": "https://web.archive.org/web/20170731163601/https://scandaly.ru/2005/08/04/hodorkovskij-o-surkove/",
    "date": "2005-08-04",
    "summary": "2005년 8월 4일 스칸달리 닷루에 실린 인터뷰로, 당시 수감 중이던 미하일 호도르콥스키가 전 직원이던 블라디슬라프 수르코프에 대해 밝힌 생각을 담고 있습니다. 호도르콥스키는 유코스 사태의 책임을 로만 아브라모비치에게 돌리는 레오니트 네브즐린의 견해에 동의하지 않으며, 사건의 주도자는 푸틴의 영향력을 두고 경쟁하던 이고리 세친이었다고 말합니다. 또한 수르코프가 유코스 사건은 정치적 목적이나 재산 재분배가 아니었다고 주장한 데 대해, 그와 여러 부분에서 의견이 같다고 답합니다. 특히 국가 정책은 1억 4천만 일반 시민의 의견을 기준으로 삼아야 한다는 수르코프의 말에 동의하며, 자신과 달리 그가 아직 구속되지 않은 것을 기뻐한다고 덧붙입니다.",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Орден непорочного Единорога",
    "title_lang": "ru",
    "title_tr": {
      "ko": "순결한 유니콘 결사",
      "en": "The Order of the Immaculate Unicorn"
    },
    "url": "https://web.archive.org/web/19981202080122/http://gelios.hypermart.net/edinorog.htm",
    "date": "",
    "summary": "이 페이지는 2000년대 초 러시아 극우·신비주의 계열 저자가 쓴 책의 발췌문으로, 여성 중심의 고대 사회(모계제, 아마존 신화)와 이를 되살리려는 비밀 여성 조직이 있다는 주장을 다룹니다. 글은 스위스 학자 바호펜의 모권론과 독일 학자 허트의 주장을 빌려, 모권이 한때 보편적이었고 그 뒤 가부장제가 들어서며 쇠퇴했다고 설명합니다. 또한 그 과정에서 허트가 모권을 고귀한 아리안 문명과 연결 지었다고 소개하며, 여기에 인종주의적 색채를 더합니다. 나아가 페미니즘과 여성 비밀결사가 고대 여성 질서의 회복을 노린다는 음모론적 추측을 펼치고, 러시아 민속 의례인 '뻐꾸기 장례식'과 중세 유니콘 상징을 이 주장의 근거로 끌어옵니다. 근거가 된 역사적 자료가 제시되지 않은 채 추측이 이어지므로, 역사적 사실이 아니라 음모론적 세계관을 담은 글로 보는 것이 적절합니다.",
    "tags": [
      "책·논문"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Дугин: антинационалист, антирасист и антибелый психопат, выдающий себя за антиглобалиста. Часть 3. | Манифест | Дзен",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉산드르 두긴: 반세계화주의자 행세를 하는 반민족주의자, 반인종주의자, 반백인 사이코패스. 3부",
      "en": "Alexander Dugin: An Anti-Nationalist, Anti-Racist and Anti-White Psychopath Posing as an Anti-Globalist. Part 3"
    },
    "url": "https://dzen.ru/a/ZJHXn1hMygP8ce03",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ],
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Программа НБП – 2004",
    "title_lang": "ru",
    "title_tr": {
      "ko": "민족볼셰비키당 강령 – 2004",
      "en": "NBP Program – 2004"
    },
    "url": "https://web.archive.org/web/20080213022948/http://www.nazbol.ru/rubr28/index0/264.html",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Дугин и Лимонов придумали НБП: отрывок из книги «Черный ветер, белый снег» - Афиша Daily",
    "title_lang": "ru",
    "title_tr": {
      "ko": "두긴과 리모노프는 어떻게 민족볼셰비키당을 구상했나: 『검은 바람, 흰 눈』 발췌",
      "en": "How Dugin and Limonov Came Up with the NBP: An Excerpt from “Black Wind, White Snow”"
    },
    "url": "https://daily.afisha.ru/culture/5141-kak-dugin-i-limonov-pridumali-nbp-otryvok-iz-knigi-chernyy-veter-belyy-sneg/",
    "date": "2017-04-18",
    "summary": "1990년대 중반 러시아 국가주의 운동을 이끈 두 인물, 두긴과 리모노프가 민족볼셰비키당(NBP)을 어떻게 만들었는지 다룬 글입니다. 1993년 의회 무력 충돌 이후 옐친 정권이 강경 노선으로 기울며 반대 세력을 흡수한 과정과, 이후 국가주의 세력이 정당을 조직하게 된 배경을 설명합니다. 두 사람은 정당 이름과 상징, 도발적인 정치 연출을 함께 고안했지만 노선과 역할을 두고 견해가 달랐습니다. 글은 이 당이 정치적 목표보다 반체제 문화 운동의 성격을 띠었다는 점도 짚습니다.",
    "tags": [
      "기사",
      "리모노프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Арестович скандал - экс-советника ОП обвинили в жестком сексизме",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아레스토비치 스캔들: 대통령실 전 고문, 심한 성차별로 비판받아",
      "en": "Arestovych Scandal: Former Adviser to the President’s Office Accused of Harsh Sexism"
    },
    "url": "https://www.unian.net/society/arestovich-skandal-eks-sovetnika-op-obvinili-v-zhestkom-seksizme-12407964.html",
    "date": "2023-09-28",
    "summary": "젤렌스키 대통령실의 전 고문 알렉세이 아레스토비치가 유료 세미나에서 한 성차별적·폭력적 발언이 논란이 된 기사입니다. 언론인들이 자신들의 유튜브 채널에 공개한 세미나 발췌 영상에서 그는 여성을 \"사탄에게 봉사하는 존재\", \"분열된 존재\"라고 부르고, 여성을 거세하려 한다는 취지로 말했습니다. 그는 특히 여성을 목 졸라 죽이고 싶다는 식의 노골적인 폭력적 표현까지 사용한 것으로 전해졌습니다. 이에 대해 누리꾼들의 비판이 쏟아졌으며, 아레스토비치는 자신의 텔레그램 채널에 농담조의 게시물을 올려 반응했습니다. 기사는 그가 이전에도 성소수자에 대한 발언과 시민들을 향한 욕설로 논란을 일으킨 적이 있다는 점도 함께 전하고 있습니다.",
    "tags": [
      "기사",
      "아레스토비치"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Понимает, что влип\": против Арестовича открыли производство из-за сексистских заявлений | УНИАН",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“큰일 난 줄 안다”: 성차별 발언으로 아레스토비치에 대한 절차 개시",
      "en": "“He Realizes He’s in Trouble”: Proceedings Opened Against Arestovych over Sexist Statements"
    },
    "url": "https://www.unian.net/society/ponimaet-chto-vlip-protiv-arestovicha-otkryli-proizvodstvo-iz-za-seksistskih-zayavleniy-12423654.html",
    "date": "2023-10-13",
    "summary": "우크라이나 매체 UNIAN이 전한 기사로, 전 대통령실 고문 알렉세이 아레스토비치의 성차별적 발언에 대한 수사 개시 소식을 다룹니다. 아레스토비치는 유료 세미나에서 여성을 비하하고 여성에게 폭력을 가하고 싶다는 식의 발언을 해 논란이 되었습니다. 이에 국회의원 인나 소브순이 경찰에 고소했고, 경찰은 형사 수사 개시를 확인했습니다. 기사는 이 사건에 적용된 혐의가 우크라이나 형법 제300조(폭력과 잔혹성 숭배, 인종·민족·종교적 불관용과 차별을 조장하는 자료의 제작·유포)이며, 2~3년의 징역형이 규정되어 있다고 전합니다.",
    "tags": [
      "기사",
      "아레스토비치",
      "소브순"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Алексей Арестович - биография главного \"психотерапевта\" Украины | ВЕСТИ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉세이 아레스토비치: 우크라이나 최고 ‘심리치료사’의 약력",
      "en": "Oleksiy Arestovych: Biography of Ukraine’s Chief “Psychotherapist”"
    },
    "url": "https://vesti.ua/files/aleksej-arestovich-chto-izvestno-o-glavnom-psihoterapevte-strany",
    "date": "2022-03-10",
    "archive_date": "2023-04-15",
    "summary": "알렉세이 아레스토비치는 1975년생으로, 전쟁 전에는 연기자, 정보 분야 종사자, 심리학 교육을 거친 인물이다. 이 글은 우크라이나 방송사 베스티(Vesti)가 2022년 3월에 게재한 프로필로, 그가 우크라이나 정부의 공식 대변인 중 한 명이 된 배경을 소개한다. 그는 키이우와 오데사에서 학업을 마쳤고, 연기 활동 뒤 1994년부터 2005년까지 정보 기관에서 일했다고 적혀 있다. 정치 활동으로는 2005년 극우 성향 정당 '형제단'에 들어가 부당수를 지낸 일, 2014년 이후 민간 예비대 프로그램과 민스크 협상 대표단 참여가 소개된다. 2022년 초에는 대통령실 고문직과 협상 대표단 대변인직을 그만두었다고 하며, 글은 전쟁 발발 이후 그가 공식 대변인이 되었다는 사실로 마무리된다.",
    "tags": [
      "기사",
      "아레스토비치"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто такой и чем знаменит Алексей Арестович – «Холод» | Журнал «Холод» — Новости России и мира сегодня",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉세이 아레스토비치는 누구이며 무엇으로 유명한가",
      "en": "Who Is Oleksiy Arestovych, and What Is He Known For?"
    },
    "url": "https://holod.media/2022/08/12/arestovich/",
    "date": "2022-08-12",
    "summary": "우크라이나 대통령실 고문 알렉세이 아레스토비치의 전쟁 전 경력과 전쟁 이후 그에 대한 평가를 정리한 「Холод」 기사입니다. 아레스토비치는 군 정보기관 근무, 배우 활동, 심리 트레이닝 등 여러 직업을 거쳤고, 2005년 극우 성향 정당 '형제'에 관여했던 경력도 언급됩니다. 전쟁 후 그는 유튜브 영상으로 인기를 얻었으나, 과거 발언 번복, 성소수자 관련 발언, 블로그 언어 선택 등으로 비판을 받고 있습니다. 기사는 그가 전쟁 초기 발표한 예측 중 일부는 맞았지만 일부는 크게 빗나가 조롱거리가 되었다고 전합니다.",
    "tags": [
      "기사",
      "아레스토비치"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "영어",
    "title": "Ivan Ilyin, Putin’s Philosopher of Russian Fascism | Timothy Snyder | The New York Review of Books",
    "title_lang": "en",
    "title_tr": {
      "ko": "푸틴에게 러시아 파시즘을 제공한 철학자, 이반 일린 – 티머시 스나이더",
      "ru": "Иван Ильин, путинский философ русского фашизма – Тимоти Снайдер"
    },
    "url": "https://www.nybooks.com/online/2018/03/16/ivan-ilyin-putins-philosopher-of-russian-fascism/?lp_txn_id=1560591",
    "date": "2018-03-16",
    "summary": "팀시 스나이더가 2018년 3월 뉴욕 서평(NYRB)에 실은 글로, 러시아 철학자 이반 일린의 사상을 다룹니다. 일린은 신이 세계를 완성하려다 실패했다고 보았고, 이 때문에 정치적 전체주의와 러시아식 기독교 파시즘을 정당화했습니다. 글은 그가 법을 보편적 이성의 원리에서 임의적 권력을 법으로 받아들이는 감정의 문제로 바꿔 갔다고 분석합니다. 이런 사상이 소련 붕괴 후 되살아나 오늘날 러시아 지도층의 담론, 특히 블라디미르 푸틴의 정치 논리에 영향을 주고 있다고 설명합니다.",
    "tags": [
      "기사",
      "이반 일린",
      "티머시 스나이더",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "В молодости носил прозвище Жако, писал о Путине только большими буквами, в бизнес попал благодаря однокласснику «Проект» выпустил большой материал о Пригожине. Вот некоторые факты из него — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "젊은 시절 별명은 ‘자코’, 푸틴에 관해서는 대문자로만 썼고, 동급생 덕에 사업에 들어섰다: ‘프로옉트’의 프리고진 심층 보도에서 뽑은 몇 가지 사실",
      "en": "In His Youth He Was Nicknamed “Zhako,” He Wrote About Putin Only in Capital Letters, and He Got into Business Thanks to a Classmate: Some Facts from Proekt’s Major Story on Prigozhin"
    },
    "url": "https://amp.meduza.io/amp/feature/2023/07/12/v-molodosti-nosil-prozvische-zhako-pisal-o-putine-tolko-bolshimi-bukvami-v-biznes-popal-blagodarya-odnoklassniku",
    "date": "2023-07-12",
    "summary": "이 글은 독립 매체 《메두자》가 러시아 독립 탐사보도 매체 《프로예크트》의 대형 기사를 바탕으로 정리한 내용으로, 바그너 용병단 창설자 예브게니 프리고진의 생애를 다룹니다. 젊은 시절 절도 사건으로 여러 차례 복역한 이력부터 레스토랑 사업으로 성장해 푸틴과 가까워진 과정까지 훑습니다. 기사는 측근 증언과 이메일 유출 자료를 근거로, 그가 직원들의 폭력을 묵인하고 많은 범죄가 제대로 수사되지 않았다고 전합니다. 또 바그너의 아프리카 활동, 여론 조작을 위한 '트롤 공장' 등 정치적 역할과, 암 치료 중이라는 건강 문제도 언급합니다. 마지막으로 측근들은 2023년 6월 무장 반란을 그의 충동적 성격 탓으로 돌린다고 전합니다.",
    "tags": [
      "기사",
      "프리고진",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин с человеческим лицом // Немного теплых красок для избирателя - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "인간의 얼굴을 한 푸틴 // 유권자를 위한 따뜻한 색감 조금",
      "en": "Putin with a Human Face // A Few Warm Colors for the Voter"
    },
    "url": "https://web.archive.org/web/20230822231648/https://www.compromat.ru/page_9354.htm",
    "date": "",
    "summary": "이 글은 러시아 매체 「아르구멘티 이 파크트이(Аргументы и Факты)」 2000년 1월 19일 기사 「블라디미르 푸틴의 알려지지 않은 일화들」을 재수록한 페이지입니다. 당시 대통령 권한대행이던 푸틴의 학창 시절, 가족, KGB 시절, 상트페테르부르크 시절 등 사생활에 가까운 일화를 가볍고 친근한 톤으로 모은 글입니다. 학교 성적이 좋지 않았던 점, 운동과 등반 등 몸을 쓰는 취미, 난처한 상황을 재치로 넘긴 일화 등이 소개됩니다. 독일 근무 시절 독일어 때문에 겪은 어려움과 정보기관 업무 방식에 대한 이야기도 실려 있습니다. 다만 기사 내용은 선거를 앞둔 유권자에게 인간적인 면모를 보여 주려는 성격이 강합니다. 본문 속 일부 일화는 확인되지 않은 것이며, 사이트 이름(Compromat.Ru)이 말해 주듯 사실 확인보다는 이미지 형성에 무게가 실려 있다는 점을 감안해야 합니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Одиночество полукровки? | Петр и Мазепа",
    "title_lang": "ru",
    "title_tr": {
      "ko": "혼혈의 고독?",
      "en": "The Loneliness of a Half-Breed?"
    },
    "url": "https://petrimazepa.com/ru/odinocestvo_polukrovki",
    "date": "",
    "summary": "이 글은 페트르 이 마제파(Петр и Мазепа) 블로그에 실린 칼럼으로, 블라디슬라프 수르코프가 학술지 『세계 정치의 러시아』에 발표한 글을 비판적으로 해부한다. 글쓴이는 수르코프의 글이 흔히 보이는 러시아식 낙관적 과시 대신 \"우리는 서구에도 동구에도 뿌리내리지 못한 혼혈 국가\"라는 자기 설명에 머물러 있다고 본다. 그러면서 이를 2014년 이후 실패한 대외 정책, 즉 크림과 돈바스, 시리아에서의 실패를 미리 계획된 운명처럼 포장하려는 시도로 읽는다. 결국 이 글은 미래 전망이 아니라 패배를 설명하는 변명에 가깝다는 것이 칼럼의 핵심 주장이다.",
    "tags": [
      "게시물",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Компромат Бориса Березовского: Как западные спецслужбы готовят свержение Путина - KP.RU | kp.ru - Сайт «Комсомольской правды»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "보리스 베레좁스키의 폭로 자료: 서방 정보기관은 푸틴 타도를 어떻게 준비하나",
      "en": "Boris Berezovsky’s Kompromat: How Western Intelligence Agencies Are Preparing Putin’s Overthrow"
    },
    "url": "https://www.kp.ru/daily/26365.3/3245334/",
    "date": "2015-04-07",
    "archive_date": "2026-04-09",
    "summary": "이 글은 2015년 4월 『콤소몰스카야 프라브다』가 전직 보안책임자 세르게이 소콜로프와 나눈 인터뷰 형식의 기사다. 소콜로프는 베레좁스키가 2013년 영국에서 숨진 것은 자살이 아니라 서방 정보기관의 쿠데타 계획에 관한 자료를 푸틴에게 넘기려 한 탓에 살해된 것이라고 주장한다. 그는 베레좁스키가 모은 자료로 우크라이나 사태의 전개와 서방의 대러 제재 과정을 설명했다. 다만 기사에 실린 주장은 인터뷰 대상자 한 사람의 진술이며, 기사도 이를 독립적으로 입증하지 못한다.",
    "tags": [
      "기사",
      "베레좁스키",
      "푸틴",
      "소콜로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Агония и гипноз. Дугин о статье Суркова про «век путинизма» | Национальная Служба Новостей - НСН",
    "title_lang": "ru",
    "title_tr": {
      "ko": "단말마와 최면: ‘푸틴주의의 세기’를 말한 수르코프의 글에 대한 두긴의 논평",
      "en": "Agony and Hypnosis: Dugin on Surkov’s Article About the “Century of Putinism”"
    },
    "url": "https://nsn.fm/policy/policy-agoniya-i-gipnoz-dugin-o-state-surkova-pro-vek-putinizma",
    "date": "2019-02-11",
    "summary": "알렉산드르 두긴이 NSN 방송에서 블라디슬라프 수르코프의 글 「푸틴의 긴 국가」를 분석한 인터뷰입니다. 수르코프는 러시아가 오랫동안 강국으로 남을 것이며 푸틴 체제가 앞으로도 계속된다고 주장했는데, 두긴은 이를 현 체제를 영구화하려는 바람이자 체제가 붕괴 직전일 때 나타나는 자기 최면의 징후로 해석합니다. 두긴은 푸틴의 공로는 인정하면서도, 그가 이미 할 수 있는 일을 다 했고 이제는 현상 유지만 남았기 때문에 머지않아 큰 변화가 불가피하다고 봅니다. 또한 엘리트와 국민 사이의 괴리를 지적하며, 푸틴에 대한 우호적 태도가 그 긴장을 겨우 누르고 있을 뿐이라고 말합니다.",
    "tags": [
      "기사",
      "수르코프",
      "두긴",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Экс-советник администрации президента обвинил Суркова в плагиате путинизма | Национальная Служба Новостей - НСН",
    "title_lang": "ru",
    "title_tr": {
      "ko": "전 대통령 행정실 고문, 수르코프가 푸틴주의를 표절했다고 비판",
      "en": "Former Presidential Administration Adviser Accuses Surkov of Plagiarizing Putinism"
    },
    "url": "https://nsn.fm/policy/policy-eks-sovetnik-administracii-prezidenta-obvinil-surkova-v-plagiate-putinizma",
    "date": "2019-02-11",
    "summary": "전 대통령 행정실 내부정책 담당 자문관이었던 정치학자 올레크 마트베이체프가, 수르코프가 「독립신문」에 낸 글이 자신이 준비 중인 책의 구상을 베꼈다고 주장하는 기사입니다. 수르코프는 「푸틴주의」가 앞으로 러시아의 이념이 될 것이라고 썼고, 마트베이체프는 같은 생각을 자신도 책으로 쓰고 있다며 아이디어가 새어 나간 것 같다고 의심했습니다. 다만 그는 수르코프의 글을 읽지 않았다고 털어놓았고, 푸틴의 통치 방식을 레닌주의나 마오주의처럼 별도의 용어로 불러야 한다는 점을 책에서 자세히 풀겠다고 밝혔습니다. 기사는 마트베이체프가 앞서 메딘스키 문화부 장관의 책에서 자신의 책 「정신의 주권」을 베낀 흔적이 발견됐을 때는 오히려 고마워했다는 일화도 함께 전합니다.",
    "tags": [
      "기사",
      "수르코프",
      "올레크 마트베이체프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как развивалось дело режиссера Серебренникова. От встречи с президентом - до годовщины ареста - BBC News Русская служба",
    "title_lang": "ru",
    "title_tr": {
      "ko": "연출가 세레브렌니코프 사건의 전개: 대통령과의 만남에서 체포 1주년까지",
      "en": "How the Case of Director Serebrennikov Unfolded: From a Meeting with the President to the Anniversary of His Arrest"
    },
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/features-45249032.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17422262937465&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Ffeatures-45249032",
    "date": "2018-08-22",
    "summary": "BBC 러시아어판이 2018년 8월 22일 연출가 키릴 세레브렌니코프 사건의 경과를 연표 형식으로 정리한 특집 기사입니다. 2011년 3월 메드베데프 대통령과의 만남에서 세레브렌니코프가 \"플랫폼\" 프로젝트를 소개하고 국가의 지원을 요청한 일에서 출발해, 문화부가 2011~2014년에 약 2억 1650만 루블을 보조금으로 지급하고 매년 결산 보고를 별다른 문제 제기 없이 받아들인 과정을 다룹니다. 이후 2015년 의원들의 조사 요청과 \"국경 없는 예술\" 재단의 고발, 검찰 조사를 거쳐 수사위원회가 대규모 사기 혐의로 형사 사건을 연 경위, 2017년 5월 압수수색과 관계자 구속, 8월 세레브렌니코프의 체포와 기소가 이어집니다. 연표에는 피해액이 6800만 루블에서 1억 3300만 루블로 늘어난 점, 푸틴 대통령이 정치적 동기는 없다고 밝힌 일, 볼쇼이 극장의 발레 「누레예프」 초연, 칸 영화제 상영작 「여름」, 어머니의 장례에 가지 못한 일 등이 함께 담겨 있습니다. 2018년 8월 시점에도 그는 가택 연금 상태였고, 법원이 가택 연금을 9월 19일까지 연장했다는 내용으로 끝납니다.",
    "tags": [
      "기사",
      "세레브렌니코프",
      "메드베데프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коржаков признался, что Ельцин предлагал ему убить Хасбулатова и Руцкого — newizv.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "코르자코프 “옐친이 하스불라토프와 루츠코이를 죽이라고 제안했다” 인정",
      "en": "Korzhakov Admits Yeltsin Suggested He Kill Khasbulatov and Rutskoy"
    },
    "url": "https://newizv-ru.cdn.ampproject.org/v/s/newizv.ru/news/2022-12-30/korzhakov-priznalsya-chto-eltsin-predlagal-emu-ubit-hasbulatova-i-rutskogo-392202?amp=1&_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D",
    "date": "2022-12-30",
    "summary": "",
    "tags": [
      "기사",
      "옐친",
      "코르자코프",
      "하스불라토프",
      "루츠코이"
    ],
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Борис Немцов: «Эта фраза сбила меня с ног» - Новости - Ельцин Центр",
    "title_lang": "ru",
    "title_tr": {
      "ko": "보리스 넴초프: “그 한마디가 나를 무너뜨렸다”",
      "en": "Boris Nemtsov: “That Phrase Knocked Me Off My Feet”"
    },
    "url": "https://yeltsin.ru/news/boris-nemcov-eta-fraza-sbila-menya-s-nog/",
    "date": "2020-08-13",
    "summary": "이 페이지는 옐친 센터 웹사이트에 실린, 보리스 넴초프가 모스크바 이주를 결정한 과정을 회고한 글이다. 넴초프는 1997년 초 니즈니노브고로드 주지사로 있을 때 모스크바 정부에 들어오라는 제안을 받았다. 그는 처음에는 거절했으나, 옐친의 딸 타티야나가 \"아버지가 지금 힘드시니 이번엔 네가 도와 드려야 한다\"는 말을 하자 결국 마음을 바꾸었다. 이 회고와 함께 타티야나 유마셰바가 넴초프를 추모하며 쓴 글도 함께 실려 있다.",
    "tags": [
      "기사",
      "넴초프",
      "옐친",
      "유마셰바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Татьяна Юмашева: «Мифы прижились, и с ними очень трудно бороться» | Forbes Woman | Forbes.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "타티야나 유마셰바: “신화가 굳어져 맞서 싸우기가 매우 어렵다”",
      "en": "Tatyana Yumasheva: “The Myths Have Taken Root, and They’re Very Hard to Fight”"
    },
    "url": "https://www.forbes.ru/forbes-woman/karera/303663-mify-prizhilis-i-s-nimi-ochen-trudno-borotsya",
    "date": "2015-10-22",
    "archive_date": "2026-09-22",
    "summary": "이 글은 포브스 우먼이 2015년 10월 22일에 실은, 옐친의 딸 타티야나 유마셰바와의 인터뷰입니다. 유마셰바는 아버지 이름을 딴 옐친 대통령 센터 박물관 건립 과정을 설명합니다. 그는 1990년대를 '혼란의 시대'로 부르는 시각이 부당하다고 주장하며, 당시 경제 개혁과 체첸 문제, 언론 자유에 대한 옐친의 입장을 옹호합니다. 아울러 옐친이 푸틴을 후계자로 택한 것이 개인적 보장 때문이었다는 주장은 사실이 아니라고 반박합니다.",
    "tags": [
      "기사",
      "옐친",
      "유마셰바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Юмашев коррумпировал Ельцина | Все блоги | Блоги | Каспаров.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "유마셰프는 어떻게 옐친을 타락시켰나",
      "en": "How Yumashev Corrupted Yeltsin"
    },
    "url": "https://www.kasparov.ru/material.php?id=5D6B743B0F7E5",
    "date": "2019-09-01",
    "archive_date": "2022-05-10",
    "summary": "이 글은 카스파로프닷루 블로그에 실린 '푸틴은 어떻게 만들어졌나' 시리즈 72편으로, 1990년대 러시아 권력과 재벌의 유착을 다룹니다. 블라디미르 코로티치의 회고록과 파벨 흘레브니코프의 책 『크렘린의 대부 보리스 베레좁스키』, 그리고 알렉산드르 코르자코프 경호실장의 증언을 인용하고 있습니다. 내용은 발렌틴 유마셰프가 옐친의 회고록 『대통령의 수첩』을 집필하는 과정에서 베레좁스키와 맺은 관계, 출판 대가와 명목상 '작가 보수'를 통해 정치인에게 돈이 건네진 정황, 그리고 옐친 딸 타티야나 디야첸코의 영향력이 담겨 있습니다. 또 1995년 담보 경매에서 몇몇 재벌이 이권을 나눠 가진 과정도 다룹니다. 글 속에는 녹취 기록도 실려 있는데, 이는 해당 인물들의 주장으로 소개된 것이며 이 요약은 그 내용을 사실로 확정하지 않습니다.",
    "tags": [
      "게시물",
      "옐친",
      "유마셰프",
      "베레좁스키",
      "코로티치",
      "푸틴"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "ВАВИЛОН: Журналы...: МИТИН ЖУРНАЛ, вып.55: Ярослав МОГУТИН: \"Из новых стехов\"",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『미틴 주르날』 55호: 야로슬라프 모구틴, 「새로운 시들에서」(Из новых стехов)",
      "en": "Mitin Zhurnal, Issue 55: Yaroslav Mogutin, “From the New Poems”"
    },
    "url": "https://www.vavilon.ru/metatext/mj55/mogutin.html",
    "date": "",
    "summary": "이 페이지는 러시아 시인 야로슬라프 모구틴(Ярослав Могутин)이 문예지 『비아빌론』 계열 아카이브에 실은 시 모음으로, 「새로운 스티히 중에서」라는 제목 아래 여러 편이 묶여 있다. 시들은 1990년대 말 파리와 뉴욕을 배경으로 성, 폭력, 타락, 도덕적 금기를 노골적이고 과장된 언어로 다룬다. 성적 묘사가 대부분을 차지하며 일상의 소외와 사회적 혼란에 대한 냉소적 시선이 함께 드러난다. 본문의 표현 수위가 매우 높아, 같은 글을 공유할 때는 이 점을 염두에 두어야 한다.",
    "tags": [
      "책·논문",
      "모구틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Партизаны должны работать с кем угодно» «Медуза» и «Система» рассказывают, как российские бизнесмены помогают оппозиции — и почему они это делают — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“빨치산은 누구와도 함께 일해야 한다”: 러시아 기업인들은 어떻게, 왜 야권을 돕나 – ‘메두자’와 ‘시스테마’ 취재",
      "en": "“Partisans Should Work with Anyone”: Meduza and Systema on How Russian Businessmen Help the Opposition, and Why They Do It"
    },
    "url": "https://meduza.io/feature/2025/03/26/partizany-dolzhny-rabotat-s-kem-ugodno",
    "date": "2025-03-26",
    "summary": "러시아 독립 매체 «메두자»와 «시스테마»가 공동으로 낸 기획 기사로, 러시아 반체제 진영을 재정적으로 돕는 사업가들의 사례와 그들이 이런 지원을 하는 이유를 추적합니다. 프라하의 '새로운 자리' 클럽과 서적 모임, 체스 팀 후원 등 사업가 유리 타타르스키의 활동이 중심 사례로 소개됩니다. 타타르스키는 옴스크에서 사업을 하다 2000년대 후반 유죄 판결을 받은 인물로, 본인은 이를 기업 사냥(레이더 공격)이라고 주장합니다. 기사는 이런 후원이 반전 운동을 지탱하는 동시에, 후원자 본인의 체류 자격 문제 같은 사적 이해관계와 얽혀 있다는 점도 함께 다룹니다.",
    "tags": [
      "기사",
      "타타르스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Очень много государственных денег. И Игорь Сечин Как «Открытие» превратилось в крупнейший частный банк в стране и почему прогорело. Репортаж Ильи Жегулева — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "막대한 국가 자금, 그리고 이고리 세친: ‘오트크리티예’는 어떻게 러시아 최대 민간 은행이 되었고 왜 무너졌나. 일리야 제굴료프 르포",
      "en": "A Great Deal of State Money. And Igor Sechin: How Otkritie Became the Country’s Largest Private Bank and Why It Went Bust. A Report by Ilya Zhegulev"
    },
    "url": "https://meduza.io/feature/2017/09/12/ochen-mnogo-gosudarstvennyh-deneg-i-igor-sechin",
    "date": "2017-09-12",
    "summary": "이 글은 메두자(Meduza) 기자 일리야 제굴료프가 쓴 탐사 보도로, 러시아 대형 민간은행 '오트크리티에(Открытие)'가 어떻게 성장했고 왜 무너졌는지를 다룹니다. 글은 2017년 8월 중앙은행이 이 은행에 임시 관리를 도입한 사건을 출발점으로 삼습니다. 은행 자본에 최대 4,000억 루블의 구멍이 났을 것이라는 추정이 나왔다는 내용입니다. 은행의 성장 과정도 추적합니다. 중개 회사에서 출발해 2006년 은행을 인수했고, 국영 에너지 기업 RAO ES 로시야와 국영은행들의 대규모 대출과 지원 속에 덩치를 키웠다고 설명합니다. 또한 '트라스트' 은행 구제에 막대한 국가 자금이 투입된 사례와 석유 기업 로스네프트, 정·재계와의 연결고리가 이 은행의 성장과 몰락에 어떤 역할을 했는지 짚습니다.",
    "tags": [
      "기사",
      "세친",
      "제굴료프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "СМИ рассказали о разногласиях Набиуллиной с Улюкаевым и Сечиным",
    "title_lang": "ru",
    "title_tr": {
      "ko": "언론, 나비울리나와 울류카예프·세친의 이견 보도",
      "en": "Media Report on Nabiullina’s Disagreements with Ulyukaev and Sechin"
    },
    "url": "https://www.forbes.ru/news/329255-smi-rasskazali-o-raznoglasiyakh-nabiullinoi-s-ulyukaevym-i-sechinym",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "세친",
      "나비울리나",
      "울류카예프"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "영어",
    "title": "EXCLUSIVE. Vladislav Sourkov, the wizard of the Kremlin : \"Russia will expand in all directions, as far as God wills\" – L'Express",
    "title_lang": "en",
    "title_tr": {
      "ko": "[단독] ‘크렘린의 마법사’ 블라디슬라프 수르코프: “러시아는 신이 원하는 만큼 사방으로 확장할 것이다”",
      "ru": "ЭКСКЛЮЗИВ. Владислав Сурков, «волшебник Кремля»: «Россия будет расширяться во всех направлениях, насколько будет угодно Богу»"
    },
    "url": "https://www.lexpress.fr/monde/europe/exclusive-vladislav-sourkov-the-kremlins-wizard-russia-will-expand-in-all-directions-as-far-as-god-WWIE5OJMPVHJ5KTTAHNLE4WPME/?cmp_redirect=true",
    "date": "2025-03-19",
    "summary": "이 글은 프랑스 시사지 렉스프레스(L'Express)가 2025년 3월 19일에 실은 블라디슬라프 수르코프(Vladislav Sourkov)와의 단독 인터뷰이다. 수르코프는 푸틴 집권기 크렘린 정치 기술자로 일하며 '주권 민주주의' 같은 개념을 만든 인물로 소개된다. 인터뷰에서 그는 러시아가 \"신이 허락하는 한 모든 방향으로\" 영향력을 넓힐 것이라고 말하고, '러시아 세계'라는 개념을 통해 영토와 무관한 확장 논리를 설명한다. 또한 우크라이나를 인위적인 정치 실체로 규정하고, 2014년 이후 서방의 개입을 비판하며 우크라이나를 자연스러운 지역으로 나누어야 한다는 입장을 밝힌다. 유럽연합에 대해서는 반쪽짜리 결정만 내리는 비대한 구조라고 평가하면서, 권위주의적 방향의 재편을 언급한다. 트럼프의 집권을 두고는 그의 정치 구호가 수르코프가 주창한 주권 민주주의와 닮았다고 주장하는 등, 미국과 러시아, 유럽을 아우르는 '북방 문명' 구상을 펼친다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Жестче надо, до слюней кровавых». Что известно о «переписке Невзлина» и нападениях на Волкова, Жданова и Петрачкову — The Insider",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“더 세게 해야 한다, 피 섞인 침이 나올 때까지”: ‘네브즐린 대화록’과 볼코프·주다노프·페트라치코바 습격에 관해 알려진 것",
      "en": "“It Has to Be Harsher, Until They Drool Blood”: What We Know About the “Nevzlin Correspondence” and the Attacks on Volkov, Zhdanov and Petrachkova"
    },
    "url": "https://theins.ru/inv/274550",
    "date": "2024-09-13",
    "summary": "러시아 독립 매체 The Insider가 공개한 기사 「\"Жестче надо, до слюней кровавых\"」는 기업가 레오니트 네브즐린(Невзлин)이 야권 인사 레오니트 볼코프, 이반 주다노프, 마리야 페브차흐의 남편 막심 미로노프의 아내 알렉산드라 페트라치코바를 공격하도록 지시했다는 정황을 다룹니다. 이 기사는 반(反)부패재단(ФБК) 측과 제보자 안드레이 마투스가 넘겨준 텔레그램·시그널 대화 캡처 등을 분석해 해당 대화가 진짜일 가능성이 매우 높다고 판단합니다. 대화에는 네브즐린이 실행 과정과 그 소식이 퍼지는 방식까지 세세하게 챙긴 흔적이 있다고 기사는 전합니다. 또한 기사는 공격 실행자들이 연방보안국(ФСБ) 소속 부서와 연관되었을 가능성, 그리고 네브즐린이 야권 인사들을 상대로 오랫동안 적대 행위를 해 왔다는 점도 함께 짚고 있습니다.",
    "tags": [
      "기사",
      "네브즐린",
      "볼코프",
      "주다노프",
      "페트라치코바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Главная идея, которой бредит Белоусов, – экономическая мобилизация\". Что известно о новом министре обороны России? | Настоящее Время",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“벨로우소프가 사로잡힌 핵심 구상은 경제 동원이다”: 러시아 신임 국방장관에 관해 알려진 것",
      "en": "“The Main Idea Belousov Is Obsessed with Is Economic Mobilization”: What Is Known About Russia’s New Defense Minister?"
    },
    "url": "https://www.currenttime.tv/a/glavnaya-ideya-kotoroy-bredit-belousov-ekonomicheskaya-mobilizatsiya/32944024.html",
    "date": "2024-05-13",
    "summary": "2024년 5월, 푸틴이 세르게이 쇼이구 국방장관을 해임하고 경제학자 안드레이 벨로우소프를 후임 국방장관으로 지명했다는 소식을 다룬 기사다. 기사는 벨로우소프가 러시아 방위산업과 경제 전반을 전시 체제로 재편하는 역할을 맡게 된 것으로 보는 전문가들의 해석을 전한다. 그의 이력도 함께 소개하는데, 2011년 푸틴의 3기 대선 공약이었던 전략이니셔티브청(ASI) 구상에 관여했고, 2014년 크림 병합을 지지한 몇 안 되는 경제 관료였으며, 기술 주권을 강조해 왔다고 한다. 또한 2000년대 중반 미국국제개발처(USAID) 지원을 받은 연구센터를 이끌었다는 점도 짚는다. 기사는 그가 국가 개입과 재정 지출 확대를 주장하는 케인스주의자이며 푸틴에게 충성도가 높은 인물이라고 평가하면서, 군사 부문 외에는 남는 것이 없는 경제 구조가 더 심화될 수 있다는 우려를 전한다.",
    "tags": [
      "기사",
      "벨로우소프",
      "푸틴",
      "쇼이구"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Центр макроэкономического анализа и краткосрочного прогнозирования",
    "title_lang": "ru",
    "title_tr": {
      "ko": "거시경제 분석·단기 예측 센터",
      "en": "Center for Macroeconomic Analysis and Short-Term Forecasting"
    },
    "url": "http://www.forecast.ru/default.aspx",
    "date": "2000-03-31",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Белоусов Андрей Рэмович период выполнения гранта: с 1 июня 2004г по 30 июня 2005г. Итоговый отчет",
    "title_lang": "ru",
    "title_tr": {
      "ko": "안드레이 레모비치 벨로우소프, 연구 지원금 수행 기간: 2004년 6월 1일~2005년 6월 30일. 최종 보고서",
      "en": "Andrei Removich Belousov, Grant Period: June 1, 2004 – June 30, 2005. Final Report"
    },
    "url": "https://refdb.ru/look/1348437.html",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문",
      "벨로우소프"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Людмила Путина о своем суженом мерзавце: ru_crazy_news — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "류드밀라 푸티나, 자신의 천생연분 ‘악당’을 말하다",
      "en": "Lyudmila Putina on Her Destined Scoundrel"
    },
    "url": "https://ru-crazy-news.livejournal.com/425856.html",
    "date": "2024-05-12",
    "archive_date": "2025-07-26",
    "summary": "푸틴 전 대통령의 전 부인 류드밀라 푸티나가 1980년대 레닌그라드 시절 두 사람의 연애와 결혼 과정을 회고한 대담 내용이다. 이 글은 올레크 블로츠키의 책 『블라디미르 푸틴: 권력으로 가는 길』에 실린 대목을 옮긴 것이다. 출처 블로그는 러시아 웹사이트 uainfo.org를 인용했다고 밝힌다. 푸티나는 푸틴이 자주 약속 시간에 늦었지만 그 이유를 늘 일 때문이라고 설명했다고 말한다. 또 1983년 7월 28일 결혼 이전에 청혼이 이루어진 과정과, 함께 떠난 신혼여행 등 개인적인 일화를 전한다.",
    "tags": [
      "게시물",
      "류드밀라 푸티나",
      "푸틴",
      "블로츠키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мобилизация в Украине – Кабмин предлагает изменить правила для получения отсрочки для тех, кто учится в профтехучилищах и колледжах – детали законопроекта | OBOZ.UA",
    "title_lang": "ru",
    "title_tr": {
      "ko": "우크라이나 동원: 내각, 직업학교·전문대 재학생의 징집 유예 규정 변경 제안 – 법안 세부 내용",
      "en": "Mobilization in Ukraine: Cabinet Proposes Changing Deferment Rules for Vocational School and College Students – Details of the Bill"
    },
    "url": "https://news.obozrevatel.com/abroad/38942-on-bral-menya-izmorom-lyudmila-putina-rasskazala-vsyu-pravdu-ob-otnosheniyah-s-byivshim-muzhem.htm",
    "date": "2015-03-09",
    "archive_date": "2025-07-26",
    "summary": "이 페이지는 2015년 3월 9일 알려진 날짜에 올라온, 전 러시아 대통령 부인 류드밀라 푸티나의 회고를 옮긴 글입니다. 올레크 블로츠키의 책 「블라디미르 푸틴. 권력으로 가는 길」에 실린 그녀의 육성 독백이 발췌되어 있습니다. 두 사람이 처음 만난 날의 어색한 기억, 블라디미르의 잦은 지각과 그로 인한 감정 소모, 그리고 그가 감정 표현에 인색하면서도 결정은 스스로 내리던 방식이 담겨 있습니다. 1983년 7월 28일 결혼식과 그 뒤 자동차로 떠난 신혼여행의 소소한 일화도 전합니다. 다만 글의 대부분이 개인적 추억이고, 원문은 발췌라 이 자료만으로 두 사람의 관계 전체를 가늠하기는 어렵습니다.",
    "tags": [
      "기사",
      "류드밀라 푸티나",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "그외",
    "title": "Останні новини України та світу.- головні новини дня - UAinfo",
    "title_lang": "uk",
    "title_tr": {
      "ko": "우크라이나와 세계의 최신 뉴스 – 오늘의 주요 뉴스",
      "en": "Latest News from Ukraine and the World – Top Stories of the Day",
      "ru": "Последние новости Украины и мира – главные новости дня"
    },
    "url": "https://uainfo.org/",
    "date": "2026-12-19",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "С диггерским приветом! - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "지하 탐험가가 보내는 인사!",
      "en": "Greetings from a Digger!"
    },
    "url": "https://web.archive.org/web/20230823191224/https://www.compromat.ru/page_24843.htm",
    "date": "",
    "summary": "이 글은 러시아 언론인 Ekaterina Kuzmina 식의 회고 성격을 가진 필자의 칼럼으로, 1990년대 '모스크바 언론인 헌장(Московская Хартия журналистов)' 모임과 그 구성원들의 변화를 되짚습니다. 필자는 푸틴 시기에 옛 동료들이 자기검열이나 권력과의 타협, 이직과 침묵으로 흩어진 모습을 씁니다. 2003년 4월 한 차례 모임이 열렸으나 옛 멤버 대부분이 참석하지 않았고, 그 자리는 한 동료의 장례를 기리는 자리였습니다. 글은 소련 시절 반체제 경험을 동경하던 시절과 지금의 자신을 대비하며, 권력이 만들어 내는 공포와 생존의 대가를 성찰하는 내용으로 끝맺습니다.",
    "tags": [
      "기사",
      "리트비넨코"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Владимирович™",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르 블라디미로비치™",
      "en": "Vladimir Vladimirovich™"
    },
    "url": "https://web.archive.org/web/20230823223947/http://vladimir.vladimirovich.ru/",
    "date": "",
    "summary": "이 페이지는 \"블라디미르 블라디미로비치™\"라는 연작 풍자 단편들을 모아 둔 러시아어 유머 사이트의 아카이브입니다. 각 이야기는 \"어느 날 푸틴이 …\"로 시작하며, 푸틴을 가공의 인물처럼 등장시켜 당시 러시아 정치를 비꼽니다. 가장 최근 글은 2014년 3월 19일자로, 푸틴이 시바시 호수 옆 페레코프 지협에서 크림 쪽을 바라보는 짧은 장면입니다. 발밑에는 \"푸틴에게, 러시아 인민으로부터. 우리는 모든 것을 되돌려 놓을 것이다\"라는 글자가 적혀 있습니다. 2014년 1월 10일자 글에서는 푸틴이 집무실에서 키셀료프, 미줄리나, 오흘로비스틴, 차플린 신부, 쿠라예프, 경호실장 무로프를 불러 놓고 진행 상황을 점검합니다. 그는 이들이 사실 모두 \"진짜 민주주의자\"이며, 극단적인 동성애 혐오 발언으로 숨은 혐오자들을 가려내는 임무를 맡았다고 말합니다. 마지막에는 그렇게 가려낸 사람들을 \"화로에 넣는다\"고 하여, 정권의 위선을 뒤집어 보여 주는 블랙 코미디로 끝납니다. 2013년 12월 31일자 글은 푸틴이 보드카와 캐비아가 놓인 식탁에서 \"지쳤으니 후계자를 생각해야 한다\"고 말하며 시작합니다. 로고진, 쇼이구, 소뱌닌, 이바노프가 서로 자기가 후계자라며 다투고, 초대받은 나발니는 \"도둑놈들\"이라고 외치며 취한 채 소란을 피웁니다. 역대 지도자가 대머리와 털보로 번갈아 나왔다는 속설을 두고 말이 길어지는 대목에서 본문이 끝납니다.",
    "tags": [
      "사이트",
      "푸틴",
      "키셀료프",
      "미줄리나",
      "오흘로비스틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Владимир Владимирович.ру»:«Тимакова носила избранные главы почитать президенту» — История Интернета — Афиша",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「블라디미르 블라디미로비치.ру」: “티마코바가 고른 장들을 대통령에게 가져가 읽게 했다” – 인터넷의 역사",
      "en": "“Vladimir Vladimirovich.ru”: “Timakova Would Bring Selected Chapters for the President to Read” – History of the Internet"
    },
    "url": "https://web.archive.org/web/20121004233857/http://internet.afisha.ru/vladimir/",
    "date": "",
    "summary": "러시아 인터넷의 역사를 다루는 아피샤 연재 중 하나로, 풍자 사이트 '블라디미르 블라디미로비치.ru'를 만든 막심 코노넨코의 회고를 담은 글입니다. 코노넨코는 자신의 사이트 '미스터 파커의 정신병원'에 올린 글과 3D 붉은 광장 모델로 사람들의 눈길을 끌었고, 이후 3D 레닌 묘를 내세운 lenin.ru, '푸시킨을 죽여라'라는 dantes.ru, 러시아 최초로 이메일 확인 방식 서명을 도입한 반전 서명 사이트 '이건 내 전쟁이 아니다' 같은 프로젝트를 잇달아 만들었다고 말합니다. 도메인 이름으로 부칭(父稱)을 등록하면 재미있겠다는 생각에 vladimirovich.ru를 먼저 잡았고, 처음에는 푸틴에 관한 이야기를 쓸 생각이 없었다고 합니다. 옐친의 자유분방한 시대가 끝나고 텔레비전이 온통 '존경하는 블라디미르 블라디미로비치'만 말하던 때, 푸틴은 아직 정체를 알 수 없는 인물이어서 그가 쓴 이야기가 푸틴의 이미지를 채웠다고 설명합니다. 파블롭스키가 그의 글을 푸틴의 발언으로 인용한 일화도 소개됩니다. 사이트는 지금은 몇 달에 한 번 갱신되며, 최근에는 푸시 라이엇 재판과 푸틴의 두루미 비행이 새 글의 소재가 되었고 공식 커프스단추도 판매한다고 전합니다.",
    "tags": [
      "기사",
      "코노넨코",
      "푸틴",
      "파블롭스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Vladimir.vladimirovich.ru — Викиреальность",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르.블라디미로비치.ru",
      "en": "Vladimir.vladimirovich.ru"
    },
    "url": "https://wikireality.ru/wiki/Vladimir.vladimirovich.ru#cite_note-0",
    "date": "",
    "summary": "이 페이지는 러시아 대통령 푸틴을 풍자하는 유머 사이트 Vladimir.vladimirovich.ru에 대한 위키리얼리티 항목입니다. 사이트는 2002년부터 맥심 코노넨코가 운영했으며, 푸틴이 등장하는 자작 우스개 이야기를 매일 올렸습니다. 예를 들어 푸틴이 시민들의 질문에 답하면서 연금 개혁을 중국식 자기 저축으로 돌리겠다고 말하는 식의 풍자가 실려 있습니다. 2010년대 들어 게시가 점점 줄었고, 항목 기준으로 마지막 이야기는 2014년 3월에 올라왔습니다.",
    "tags": [
      "사이트",
      "푸틴",
      "코노넨코"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Гламурная\" секта Лимонова - KP.RU",
    "title_lang": "ru",
    "title_tr": {
      "ko": "리모노프의 ‘글래머러스한’ 종파",
      "en": "Limonov’s “Glamorous” Sect"
    },
    "url": "https://www.kp.ru/daily/23665/50405/",
    "date": "",
    "archive_date": "2007-05-19",
    "summary": "2007년 Komsomolskaya Pravda(KP.RU)에 실린 기사로, 극우 성향 민족볼셰비키당(NBP)과 당 지도자 에두아르트 리모노프를 비판하는 글입니다. 기사는 2007년 2월 24일 열린 13개 지역 활동가 임시 대회에서 리모노프의 당 지도부 직위가 정지됐다고 전합니다. 활동가들은 그가 당헌을 어기고 독단적으로 당원을 임명·제명하며, 자유주의 정당과 손을 잡고 화려한 사교 생활을 한다고 비판했습니다. 기사는 리모노프가 당을 사이비 종파처럼 운영한다고 주장하며, 내부 비판을 금지하고 반대자를 \"배신자\"로 몰아 쫓아낸다고 적고 있습니다. 본문 후반부에는 기사와 직접 관련 없는 행사 안내(기자회견, 상담 전화 등)가 함께 실려 있습니다.",
    "tags": [
      "기사",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Постановление Съезда народных депутатов СССР от 26 декабря 1990 г. N 1866-I \"О сложении полномочий членов Верховного Совета СССР, обратившихся с личными заявлениями о выходе из его состава\"",
    "title_lang": "ru",
    "title_tr": {
      "ko": "소련 인민대의원대회 1990년 12월 26일 결의 제1866-I호 「탈퇴를 직접 신청한 소련 최고회의 위원의 권한 종료에 관하여」",
      "en": "Resolution of the Congress of People’s Deputies of the USSR of December 26, 1990, No. 1866-I, “On the Termination of the Powers of Members of the Supreme Soviet of the USSR Who Submitted Personal Requests to Leave It”"
    },
    "url": "https://web.archive.org/web/20160304202900/http://bazazakonov.ru/doc/?ID=1897866",
    "date": "",
    "summary": "이 페이지는 1990년 12월 26일 소련 인민대표대회가 채택한 결의안 제1866-I호의 원문이다. 소련 최고 소비에트 의원들이 개인 명의로 사임을 신청한 데 따라, 그 의원들의 최고 소비에트 자격을 해제하는 내용을 담고 있다. 본문은 사임을 승인할 의원들의 명단을 소속 선거구와 직책과 함께 나열하며, 소련 최고 소비에트 의원 중 소련 공화국별로 묶어 적고 있다. 명단에는 러시아 공화국과 우크라이나 공화국 대표들이 포함되어 있다. 본문이 중간에 끊겨 있어 나머지 공화국 명단은 확인할 수 없다.",
    "tags": [
      "책·논문"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Укрепление вертикали власти",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수직적 권력의 강화",
      "en": "Strengthening the Power Vertical"
    },
    "url": "https://www.yabloko.ru/Elections/2003/Otchet_IIIs/otchet_IIIs030.html",
    "date": "",
    "summary": "2000년 푸틴 대통령이 국가두마에 제출한 연방 법안 패키지와, 이 법에 대한 야블로코 당 두마 의원단의 입장을 정리한 2003년 10월 보고 페이지입니다. 법안의 핵심은 지역 지도자의 해임 또는 면직을 허용해 연방 권력이 지역 기관에 직접 개입할 수 있도록 한 것입니다. 지역 입법기관이나 고위 공직자가 법을 어기고 법원 판결을 따르지 않을 때 대통령이 이를 취할 수 있게 했습니다. 야블로코 의원단은 1993년 헌법에 연방 개입 제도가 빠져 있었던 것을 바로잡을 필요가 있다며 법안 지지를 결정했습니다. 다만 자의적 해임을 막기 위해 절차를 엄격히 하고 연방 대법원의 역할을 강화하는 수정안을 냈으며, 그중 일부가 반영되었습니다. 예컨대 형사 사건 기소만으로는 직무 정지가 되지 않고 중대범죄 혐의가 제기된 뒤에만 가능하도록 했고, 해임된 지도자가 대법원에 이의를 제기할 권리를 확보했습니다. 페이지에는 삼독회 표결 결과도 실려 있으며, 찬성은 대부분 정파에서 높은 비율로 나타났습니다.",
    "tags": [
      "책·논문",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Осьминог » Страдания по декадентству",
    "title_lang": "ru",
    "title_tr": {
      "ko": "데카당스를 향한 앓이",
      "en": "Pining for Decadence"
    },
    "url": "https://www.peremeny.ru/books/osminog/3703",
    "date": "",
    "summary": "이 글은 필자가 프릴레핀이 수르코프를 소재로 쓴 글을 비판하는 에세이로, 2011년 5월 「코메르산트 블라스트」에 실린 글을 다룬다. 이 잡지는 작가들에게 정치 거물들의 미래 회고록을 대신 지어 보라고 청했고, 프릴레핀은 2013년의 수르코프가 권력 시절을 회상하는 가상 회고록을 썼다. 프릴레핀은 이 글이 \"자신의 불가항력적 데카당스를 극복하려다 못 하는 인물\"을 그린 것이라고 해명했지만, 필자는 글 어디에서도 데카당스를 찾지 못했다고 말한다. 필자가 보기에 프릴레핀은 체첸의 산, 경찰서, 비굴한 \"토끼 사상가들\" 같은 장치로 수르코프를 한껏 부풀려, 과대망상에 가까운 인물로 그렸다. 필자는 수르코프가 권력을 쥐고 정치 놀음과 철학에만 몰두해 러시아의 쇠퇴를 불렀다고 지적하고, 국가 건설자이자 구원자라는 찬양과 그의 재산 문제를 외면한 점을 들어 민족볼셰비키당 당원임을 내세우는 프릴레핀이 과연 진짜 반대파인지 의문을 제기한다. 글은 프릴레핀이 따로 쓴 데카당스 논문을 인용하며 끝나는데, 그는 데카당스를 쇠퇴가 아니라 낡은 문화에서 벗어나는 \"이탈\"로 정의한다.",
    "tags": [
      "기사",
      "프릴레핀",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Путин кормил меня суши - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "푸틴이 내게 스시를 대접한 이야기",
      "en": "How Putin Treated Me to Sushi"
    },
    "url": "https://web.archive.org/web/20230823191238/https://www.compromat.ru/page_24806.htm",
    "date": "",
    "summary": "이 글은 러시아 저널리스트 옐레나 트레구보바가 1998년 말 당시 연방보안국(FSB) 국장 푸틴과 가진 비공식 점심 자리를 회고한 글입니다. 글쓴이는 도쿄 식당 '이즈미'에서 푸틴과 스시를 먹으며 나눈 대화를 풀어 놓습니다. 대화의 핵심은 검찰이 가이다르 연구소와 민영화를 주도한 인사들을 겨냥한 형사 사건을 준비하고 있다는 소문, 그리고 1998년 8월 위기 직후 옐친 측근 유마셰프가 정부 해산의 근거로 내세운 정보기관 자료가 실제로 있었는지 여부입니다. 푸틴은 FSB가 그런 정보를 준 적이 없다고 부인하며, 그 말이 유마셰프의 거짓말을 보여 준다는 식으로 글쓴이에게 전합니다. 다만 이는 글쓴이 개인의 회상이므로 사건의 사실관계는 다른 자료와 대조해 확인할 필요가 있습니다.",
    "tags": [
      "기사",
      "푸틴",
      "트레구보바",
      "유마셰프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЗАХАР ПРИЛЕПИН: Имею наглость называть себя счастливым человеком",
    "title_lang": "ru",
    "title_tr": {
      "ko": "자하르 프릴레핀: “나는 뻔뻔하게도 스스로를 행복한 사람이라 부른다”",
      "en": "Zakhar Prilepin: “I Have the Audacity to Call Myself a Happy Man”"
    },
    "url": "https://zaharprilepin.ru/ru/pressa/intervyu/svoi-vzglyad.html",
    "date": "2007-10-19",
    "summary": "2007년 10월 19일 무렵 니즈니노브고로드 지역 매체에 실린 작가 자하르 프릴레핀의 인터뷰입니다. 프릴레핀은 리모노프 계열 활동가이면서도 수르코프와 크렘린에서 문학을 두고 대화를 나눌 만큼 주목받는 작가로, 자신을 행복한 사람이라 부르며 정치와 문학, 가족을 굳이 하나만 고르지 않는다고 말합니다. 그는 수르코프를 비판하는 글을 쓴 뒤 언론의 집중 공격을 받았지만, 오히려 수르코프가 자신의 글에서 무언가를 읽어 냈다고 전하고, 두 사람이 같은 고향 지역 출신이라는 점도 이야기합니다. 체첸 참전 경험을 두고는 \"증후군\"이라는 말이 심리학자들의 발명일 뿐이며, 참전자들이 겪는 진짜 문제는 제대 후 국가에서 버려졌다는 사회적 소외감이라고 봅니다. 2008년을 앞둔 러시아가 푸틴 한 사람에 기대고 있고 크렘린 내부 세력들의 반목이 극심하다고 진단하면서, 결국 희망은 국민이 공유하는 미래상을 만들어 내는 집단 지성에 있다고 말합니다.",
    "tags": [
      "기사",
      "프릴레핀",
      "수르코프",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "К нам едет Пересвет. Отчет за нулевые, Захар Прилепин",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『페레스베트가 우리에게 온다: 2000년대 결산』, 자하르 프릴레핀",
      "en": "“Peresvet Is Coming to Us: A Report on the 2000s” by Zakhar Prilepin"
    },
    "url": "https://www.livelib.ru/book/263292/readpart-k-nam-edet-peresvet-otchet-za-nulevye-zahar-prilepin",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문",
      "프릴레핀"
    ],
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "СЛУЧАЙНЫЕ ЗАМЕТКИ (10): sergey_v_fomin — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "잡상 (10)",
      "en": "Random Notes (10)"
    },
    "url": "https://sergey-v-fomin.livejournal.com/308335.html",
    "date": "2018-11-30",
    "archive_date": "2024-09-13",
    "summary": "이 글은 러시아 블로거 세르게이 포민이 쓴 「잡상(10)」으로, 유리 마믈레예프의 책 『모스크바 갬빗』에 실린 '유소프 서클' 관련 대목을 다룹니다. 글은 알렉산드르 두긴의 정치·사상 활동을 여러 언론과 연구 자료에 기대어 추적하며, 그가 1991년 프로하노프의 신문 「데이」를 통해 대중에 알려지기 시작한 과정을 설명합니다. 또 1993년 방송 「세기의 비밀」 제작에 두긴이 관여했다는 점과, 그 자료가 뒤늦게 유리 보로비에프스키의 단독 작업으로 소개된 경위를 짚습니다. 글쓴이는 이 방송과 프랑스 책 『마법사들의 아침』이 러시아 정교 진영의 '오컬트 제3제국' 신화 형성에 영향을 주었다고 주장합니다.",
    "tags": [
      "기사",
      "두긴",
      "프로하노프",
      "마믈레예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Архив : №15. 13.04.2007",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아카이브: 제15호, 2007년 4월 13일",
      "en": "Archive: No. 15, April 13, 2007"
    },
    "url": "https://web.archive.org/web/20121022031837/http://www.litrossia.ru/2007/15/01412.html",
    "date": "2012-10-19",
    "summary": "알렉산드르 두긴의 1962년 출생부터 2000년대 중반까지의 경력과 활동을 정리한 인물 소개 페이지입니다. 그는 1980~90년대에 민족주의 단체와 신우파 계열 출판을 이끌었고, 이후 '에라지야' 운동과 국제에라지야운동을 조직했습니다. 본문은 그가 '나치 아넨에르베 문서' 연구와 여러 신문·라디오 프로그램 출연을 통해 활동 기반을 넓힌 과정을 소개합니다. 또한 민족볼셰비키당과의 결별, 정치 단체에서의 권력 다툼, 청년 조직 '에라지야 청년연맹'의 극단적 행동과 '우익 행진'에 대한 비판적 설명을 함께 담고 있습니다.",
    "tags": [
      "기사",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Finis Mundi. Записи радиопередач. Дугин Александр, скачать книгу бесплатно",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『피니스 문디(Finis Mundi)』 라디오 방송 녹음 – 알렉산드르 두긴, 무료 다운로드",
      "en": "“Finis Mundi”: Radio Broadcast Recordings – Alexander Dugin, Free Book Download"
    },
    "url": "https://modernlib.net/books/dugin_aleksandr/finis_mundi_zapisi_radioperedach/",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문",
      "두긴"
    ],
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Цикл: FINIS MUNDI | Paideuma.tv",
    "title_lang": "ru",
    "title_tr": {
      "ko": "시리즈: 피니스 문디(FINIS MUNDI)",
      "en": "Series: FINIS MUNDI"
    },
    "url": "https://paideuma.tv/course/cikl-finis-mundi",
    "date": "2020-03-19",
    "summary": "이 페이지는 러시아 매체 Paideuma.tv의 음악 라디오극 시리즈 \"Finis Mundi\"를 소개하는 글로, 문화·정치·철학 등 다양한 분야의 인물을 다룹니다. 이 가운데 본문은 프랑스 철학자 르네 게농을 중심으로, 현대 세계를 \"어두운 시대\"로 보는 그의 전통주의 사상을 소개합니다. 게농은 현대 문명을 정신이 쇠퇴한 세계로 비판하고, 그 원천을 서양에서 찾으며, 동양의 전통과 이슬람 신비주의에서 대안을 찾았다고 설명합니다. 글은 그의 사상이 아방가르드 예술과 산업음악 등에 영향을 미쳤다고 덧붙이며, 게농의 사상을 전적으로 옹호하는 입장에서 쓰여 있습니다.",
    "tags": [
      "영상·음악",
      "게농"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "@дневники:",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘드네브니키’(일기) 사이트",
      "en": "“Dnevniki” (Diaries) Website"
    },
    "url": "https://web.archive.org/web/20170526001457/http://ruspolitics.diary.ru:80/",
    "date": "",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Третий Рим :: @дневники: асоциальная сесть",
    "title_lang": "ru",
    "title_tr": {
      "ko": "제3의 로마",
      "en": "The Third Rome"
    },
    "url": "https://web.archive.org/web/20191120021738/http://www.diary.ru/~ruspolitics/",
    "date": "",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Baron_fon_Zell – профиль автора фанфиков и ориджиналов – Книга Фанфиков",
    "title_lang": "ru",
    "title_tr": {
      "ko": "Baron_fon_Zell – 팬픽·창작 소설 작가 프로필",
      "en": "Baron_fon_Zell – Profile of a Fan Fiction and Original Fiction Author"
    },
    "url": "https://ficbook.net/authors/1089295/profile/works#content",
    "date": "",
    "summary": "이 페이지는 러시아 팬픽 사이트 '북 오브 팬픽션(Книга Фанфиков)'에 올라온 작가 Baron_fon_Zell의 작품 목록 페이지입니다.",
    "tags": [
      "게시물"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://ficbook.net/readfic/1653079",
    "title_lang": "",
    "url": "https://web.archive.org/web/*/https://ficbook.net/readfic/1653079*",
    "date": "",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "DataLife Engine > Версия для печати > Смешные картинки дугин",
    "title_lang": "ru",
    "title_tr": {
      "ko": "인쇄용 페이지 > 두긴 웃긴 그림",
      "en": "Printable Version > Funny Pictures: Dugin"
    },
    "url": "https://funny.klev.club/smeh/print:page,1,4434-smeshnye-kartinki-dugin.html",
    "date": "",
    "summary": "이 페이지는 러시아 밈 사이트의 '두긴' 검색 결과 갤러리로, 알렉산드르 두긴을 소재로 한 그림과 짤 29개를 모아 둔 목록입니다. 제목과 파일명에 적힌 것은 '두긴 밈', '두긴 나치즘', '두긴 철학자', '두긴 인용구' 같은 표현이며, 두긴을 민족주의자나 파시스트로 묘사하는 조롱조 이미지가 많습니다. 본문에는 이미지 설명이 거의 없고 제목 목록만 있어서, 각 그림의 구체적인 내용이나 맥락은 확인할 수 없습니다. 따라서 이 페이지는 두긴에 대한 정치적 평가나 사실 정보보다는 인터넷에서 그를 소재로 한 유머와 밈의 모음으로 보는 것이 적절합니다.",
    "tags": [
      "기사",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Телеграм удалял ВЧК-ОГПУ / vchkogpu.info",
    "title_lang": "ru",
    "title_tr": {
      "ko": "텔레그램은 ВЧК-ОГПУ 채널을 어떻게 삭제했나",
      "en": "How Telegram Deleted VChK-OGPU"
    },
    "url": "https://vchkogpu.info/ru/konfidencialno/kak-telegram-udalial-vck-ogpu",
    "date": "2025-04-07",
    "summary": "텔레그램 채널 'VChK-OGPU'(ВЧК-ОГПУ)가 텔레그램에 의해 삭제된 경위를 밝히는 폭로성 글로, 채널 운영진의 입장에서 쓰였고 필자는 티모페이 그리신입니다. 채널은 120만 구독자를 거느린 채 사전 경고 없이 금요일 밤 삭제되었고, 채널을 개설한 전화번호의 접속도 막혔으며 문의에 대한 답은 하루가 넘도록 오지 않았다고 합니다. 텔레그램과 크리스티나 포투프칙은 \"소유주가 직접 삭제한 것 같다\"고 했지만, 글쓴이는 구독자가 1,000명을 넘는 채널은 소유주가 스스로 지울 수 없고 해킹 흔적도 없다며 이를 반박합니다. 그 근거로 러시아 통신감독청(로스콤나드조르)이 텔레그램에서 37만 3천 개가 넘는 채널과 게시물을 삭제했으며 이 채널도 삭제를 요구했다고 밝혔다는 점을 듭니다. 마지막으로 두로프 측근발 정보라며, 요청의 배후로 FSB 제1부국장 세르게이 코롤료프와 알리셰르 우스마노프를 거론합니다.",
    "tags": [
      "기사",
      "그리신",
      "두로프",
      "코롤료프",
      "우스마노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Владимир Путин выиграл, потому что назвал вещи своими именами\" - Коммерсантъ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“블라디미르 푸틴이 이긴 것은 있는 그대로 말했기 때문이다”",
      "en": "“Vladimir Putin Won Because He Called Things by Their Proper Names”"
    },
    "url": "https://www.kommersant.ru/doc/284797",
    "date": "2001-09-28",
    "summary": "푸틴이 체첸 무장세력에게 준 시한이 끝난 날, 사업가 보리스 베레좁스키가 코메르산트와 가진 인터뷰다. 베레좁스키는 1996년 하사뷰르트 협정 체결에 관여한 인물이다. 그는 푸틴이 9·11 직후 테러와의 싸움이라는 틀로 체첸 문제를 설명했으나, 이후 체첸 사태에는 종교적 요인보다 훨씬 깊은 역사적 원인이 있다고 인정했다고 평가한다. 그는 이것을 푸틴이 현실을 직시하게 된 진전이라고 보며 지지 의사를 밝힌다. 다만 시한 72시간이 무장 해제 기한이 아니라 협상 대표를 지명하는 기한이라는 해석도 함께 실려 있다.",
    "tags": [
      "기사",
      "푸틴",
      "베레좁스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Le patriotisme d'enfer",
    "title_lang": "fr",
    "title_tr": {
      "ko": "지옥의 애국주의",
      "en": "Patriotism from Hell",
      "ru": "Адский патриотизм"
    },
    "url": "http://imperium.lenin.ru/FRIDMAN/PERSONS/dugin.html",
    "date": "",
    "summary": "이 글은 러시아 인터넷 자료 사이트 Lenin.ru의 Dugin 인물 페이지에 실린, 두긴에 얽힌 일화 모음 기사입니다. 두긴이 들려준 것으로 전해지는 이야기들을 모은 형식이며, 본문 중 상당수는 '~라고 한다', '~했다고 한다'처럼 전언으로 적혀 있습니다. 주요 내용은 1990년대 초 레닌그라드에서 열린 정치 행사에 얽힌 풍자적 일화로, 나시오날볼셰비키 운동 계열 인사들이 등장합니다. 가령 에두아르트 리모노프와 두긴이 지지 집회에 참석해 벌인 소동, 엘리트 클럽에서 벌어진 기묘한 만남, 대학 강연에서 있었던 해프닝 등이 그려집니다. 글 전체는 인물들의 기행과 과장된 장면을 웃음거리로 삼는 어조를 띠고 있어, 사실 기록보다는 풍자적 회고에 가깝습니다.",
    "tags": [
      "게시물",
      "두긴",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "От БГ и Курёхина до Лимонова и Дугина (Григорий Саталов) / Проза.ру",
    "title_lang": "ru",
    "title_tr": {
      "ko": "БГ(그레벤시코프)와 쿠료힌에서 리모노프와 두긴까지 (그리고리 사탈로프)",
      "en": "From BG and Kuryokhin to Limonov and Dugin (Grigory Satalov)"
    },
    "url": "https://proza.ru/2022/07/07/1257",
    "date": "2022-07-07",
    "summary": "이 글은 게오르기 사탈로프가 2022년 7월 7일 프로자루에 올린 회고 성격의 글로, 1980~90년대 러시아 록·정치 문화의 인물들과 국가 민족볼셰비키당 주변 인물들의 관계를 다룬다. 글은 저자가 지인이던 역사가·언론인 드미트리 즈바니야의 회고록 『홍위병의 길』을 읽고 떠올린 이야기를 중심으로 쓰였다. 쿠료힌이 민족볼셰비키당 가입을 밝힌 일, 그가 1995년 세상을 떠난 뒤 리모노프와 두긴이 갈라선 일, 그리고 리모노프의 투옥과 그 뒤의 정치 활동이 함께 서술된다. 저자는 이 인물들의 행적을 개인적 일화와 함께 나열하지만, 일부 대목은 근거가 확인되지 않은 주장과 소문에 기대고 있다.",
    "tags": [
      "기사",
      "쿠료힌",
      "리모노프",
      "두긴",
      "그레벤시코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Бард Ганс Зиверс, он же Александр Дугин: messie_anatol — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "음유시인 한스 지베르스, 곧 알렉산드르 두긴",
      "en": "Bard Hans Zivers, a.k.a. Alexander Dugin"
    },
    "url": "https://messie-anatol.livejournal.com/381205.html",
    "date": "2014-06-28",
    "archive_date": "2026-04-12",
    "summary": "1980년대 모스크바 지하 문화를 다룬 블로그 글로, 가수이자 철학자인 알렉산드르 두긴이 '한스 지베르스'라는 이름으로 낸 자작곡과 그의 이력을 다룹니다. 글쓴이는 1985년 망명 잡지 『물레타』에서 읽은 모스크바 편지를 계기로 두긴을 처음 알게 된 경위를 적습니다. 이어서 두긴의 생년, 유리 마믈레예프 문하 활동, 1990년대 정치 활동 등 약력을 소개하고, 그의 곡들에 담긴 고딕풍 초현실주의와 유럽 문학의 흔적을 분석합니다. 2000년에 나온 앨범 『피의 무고』에 대한 음반 평도 함께 실려 있습니다.",
    "tags": [
      "게시물",
      "두긴",
      "마믈레예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Hans Zivers - Кровавый Навет",
    "title_lang": "ru",
    "title_tr": {
      "ko": "한스 지베르스 – 피의 비방(Кровавый навет)",
      "en": "Hans Zivers – Blood Libel"
    },
    "url": "http://zivers.lenin.ru/#4",
    "date": "",
    "summary": "이 페이지는 러시아 음유 가수 한스 지베르스(Hans Zivers)의 1981~84년 곡을 모은 CD 소개 및 가사 모음입니다. 1986년 아마추어 장비로 녹음된 곡들로, 1970년대 말~80년대 초 모스크바 언더그라운드 음악의 기록으로 소개되어 있습니다. 아스타롯, 아나벨, 소련의 지하실, 레스보스 섬 같은 제목의 곡들이 나열되어 있고, 가사는 신비주의와 기괴한 이미지, 악마적 상징이 어우러진 시적 표현으로 이루어져 있습니다. 페이지에는 관련 평론 목록과 보너스 자료 링크도 함께 실려 있습니다.",
    "tags": [
      "영상·음악",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Надо выпить и спать\". Что мы узнали из уникальной хроники Манского о восхождении Путина к власти | Настоящее Время",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“한잔하고 자야지”: 푸틴의 집권 과정을 담은 만스키의 희귀 기록 영상에서 알게 된 것",
      "en": "“Time for a Drink and Then Bed”: What We Learned from Mansky’s Unique Chronicle of Putin’s Rise to Power"
    },
    "url": "https://www.currenttime.tv/a/29102463.html",
    "date": "2018-03-16",
    "summary": "2000년 3월 26일 푸틴의 첫 대선 승리 날을 담은 비탈리 만스키(Виталий Манский) 감독의 희귀 기록영상을 소개하는 『현재 시각(Настоящее Время)』 기사입니다. 영상은 투표 당일 푸틴, 고르바초프, 옐친 가족, 대선 선거대책본부 인사들의 모습을 담고 있습니다. 옐친이 푸틴에게 권력을 넘긴 과정과 출구조사를 기다리는 선거본부 분위기, 승리 직후 \"마시고 자자\"라는 푸틴의 발언이 전해집니다. 기사는 영상에 등장한 인물 가운데 이후 정치적으로 몰락하거나 숨진 이들의 행적도 함께 짚습니다.",
    "tags": [
      "기사",
      "푸틴",
      "만스키",
      "고르바초프",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Культура | Paideuma.tv",
    "title_lang": "ru",
    "title_tr": {
      "ko": "문화",
      "en": "Culture"
    },
    "url": "https://paideuma.tv/it/taxonomy/term/2584/%2A",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "Прерванное интервью Александра Дугина Би-би-си - BBC News Русская служба",
    "title_lang": "ru",
    "title_tr": {
      "ko": "중단된 알렉산드르 두긴의 BBC 인터뷰",
      "en": "Alexander Dugin’s Interrupted BBC Interview"
    },
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/media-38669857.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17463146838571&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Fmedia-38669857",
    "date": "2017-01-18",
    "summary": "BBC 러시아어 방송이 2017년 1월 18일 무렵 올린 글로, 알렉산드르 두긴과의 중단된 인터뷰를 다룹니다. 글은 BBC 「파노라마」 프로그램이 다룬 도널드 트럼프 당선인과 러시아의 연관성, 그리고 러시아 정보기관이 그에 대해 가지고 있다는 이른바 \"콤프로마트\"에 대한 보도를 소개합니다. 또 미국 대선에 러시아가 개입했다는 의혹이 제기됐지만 러시아 당국은 이를 여러 차례 부인해 왔다고 전합니다. 두긴은 이런 의혹이 근거가 없다고 주장했고, 기자는 그와 크렘린 반대파 살해 문제 등을 이야기했으나 인터뷰는 길게 이어지지 못했습니다.",
    "tags": [
      "기사",
      "두긴",
      "트럼프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Тёмный Курёхин: тернии подлинной свободы | syg.ma",
    "title_lang": "ru",
    "title_tr": {
      "ko": "어두운 쿠료힌: 진정한 자유의 가시밭길",
      "en": "Dark Kuryokhin: The Thorns of True Freedom"
    },
    "url": "https://syg.ma/@asebeia/tyomnyy-kuryohin-ternii-podlinnoy-svobody",
    "date": "2024-06-16",
    "summary": "쿠료힌 탄생 70주년(2024년 6월 16일)을 맞아 출판사가 준비한 회고 자료로, 철학자 알렉산드르 두긴과 저널리스트 유리 사프리킨의 1990년대 중후반 쿠료힌에 대한 미공개 회고를 엮은 글입니다. 두긴은 쿠료힌이 보수적 요소를 도발과 충격을 위해 사용했을 뿐, 근본 목표는 전면적인 자유였다고 봅니다. 그는 쿠료힌이 포스트모더니즘의 한계를 드러냈다고 평가하며, 그의 말년이 자유주의 진영에서 편리하게 지워지고 있다고 주장합니다. 사프리킨은 쿠료힌의 말년 행보를 1990년대 초의 가치 붕괴와 냉소적 상업주의에 대한 반응으로 읽으면서, 그것이 주류를 벗어난 비정통적 사상과 예술을 향한 탐구였다고 설명합니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "두긴",
      "사프리킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Neo-Platonism | Internet Encyclopedia of Philosophy",
    "title_lang": "en",
    "title_tr": {
      "ko": "신플라톤주의",
      "ru": "Неоплатонизм"
    },
    "url": "https://iep.utm.edu/neoplato/",
    "date": "",
    "summary": "신플라톤주의는 플로티노스의 저작에서 시작해 529년 유스티니아누스 황제가 플라톤 학원을 폐쇄할 때까지 이어진 플라톤 철학의 한 시기를 가리키는 말입니다. 이 흐름은 헬레니즘 시대의 혼합주의 속에서 영지주의, 헤르메스 전승, 유대교 경전과 기독교 사상의 영향을 받아 형성되었습니다. 플로티노스는 모든 존재가 '하나'(τὸ ἕν)에서 흘러나온다고 보았고, 개별 영혼이 그 신적 근원을 잊고 감각 세계에 빠지는 것을 악과 고통의 원인으로 설명했습니다. 이후 포르피리오스, 이암블리코스, 프로클로스가 이 체계를 이어받아 발전시켰고, 위(僞)디오니시오스의 저작은 플라톤 철학과 기독교 신학을 결합해 중세 신비주의와 르네상스 인문주의에 큰 영향을 주었습니다.",
    "tags": [
      "사이트",
      "플로티노스",
      "포르피리오스",
      "이암블리코스",
      "프로클로스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пелевина и Касьянов видео без купюр: оригинал видео появился в интернете с интимными сценами",
    "title_lang": "ru",
    "title_tr": {
      "ko": "펠레비나와 카시야노프의 무삭제 영상: 은밀한 장면이 담긴 원본, 인터넷에 등장",
      "en": "Uncensored Video of Pelevina and Kasyanov: The Original, with Intimate Scenes, Appears Online"
    },
    "url": "https://jenkers.com/ru#!t=10292909",
    "date": "",
    "summary": "야당 정치인 미하일 카시야노프와 나탈리야 펠레비나의 사적인 장면이 담긴 영상이 편집 없이 인터넷에 올라왔다는 내용의 페이지입니다. 요약은 제목만 보고 적었습니다.",
    "tags": [
      "기사",
      "카시야노프",
      "나탈리야 펠레비나"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "7 великих русских \"сумасшедших\" - Русская семерка",
    "title_lang": "ru",
    "title_tr": {
      "ko": "위대한 러시아 ‘광인’ 7인",
      "en": "7 Great Russian “Madmen”"
    },
    "url": "https://russian7.ru/post/7-velikix-russkix-sumasshedshix/",
    "date": "2016-08-22",
    "summary": "이 글은 러시아 역사와 문학, 음악 분야에서 정신 질환을 앓았다고 알려진 일곱 명의 인물을 한 편씩 다룬 대중 교양 글이다. 다뤄지는 인물은 화가 브루벨, 작가 고골, 차르 이반 뇌제, 시인 예세닌, 서기장 흐루쇼프, 작곡가 라흐마니노프, 시인 레르몬토프다. 각 인물의 생애에서 나타난 이상 행동, 환각, 우울과 조증 같은 증상과 그 최후가 일화 중심으로 소개된다. 다만 많은 부분이 당시 기록과 추측에 기대고 있어, 진단 자체는 확정되지 않은 가설로 읽는 편이 적절하다.",
    "tags": [
      "기사",
      "브루벨",
      "고골",
      "이반 뇌제",
      "예세닌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Ленин — гриб» Как гений мистификации Курехин обманул тысячи зрителей и навсегда изменил телевидение в России: ТВ и радио: Интернет и СМИ: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“레닌은 버섯이다”: 속임수의 천재 쿠료힌은 어떻게 수천 시청자를 속이고 러시아 텔레비전을 영원히 바꿨나",
      "en": "“Lenin Is a Mushroom”: How Kuryokhin, a Genius of Mystification, Fooled Thousands of Viewers and Changed Russian Television Forever"
    },
    "url": "https://lenta-ru.cdn.ampproject.org/v/s/lenta.ru/articles/2021/07/09/kyrokhin/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17468101241372&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Flenta.ru%2Farticles%2F2021%2F07%2F09%2Fkyrokhin%2F",
    "date": "2021-07-09",
    "summary": "1991년 레닌그라드 방송 '다섯 번째 바퀴'에서 음악가 세르게이 쿠료힌이 레닌은 버섯이었다는 내용을 진지하게 주장해 시청자들을 속인 일을 다룬 글입니다. 쿠료힌은 실험실에서 만든 약으로 지도자들이 클론으로 바뀌었다는 식의 황당한 주장도 인터뷰에서 펼쳤습니다. 그가 근거로 든 것은 아예 근거가 없는 억지 추론과 가짜 사실이며, 그 뿌리는 아예 허구였던 '버섯 기원설' 이론과 소설에 있었습니다. 방송을 믿은 시청자들이 정치 관계자에게 실제로 항의하러 갔다는 일화도 소개됩니다. 글은 이 사건이 러시아 텔레비전에 새로운 자유와 장난스러운 형식을 가져왔다는 평가와 함께 쿠료힌의 다른 도발적인 방송 활동도 짚습니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "레닌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "The Cosmology of Nick Land: Bataille, Gnosticism, and Contemporary Physics | The Dark Forest: Literature, Philosophy, and Digital Arts",
    "title_lang": "en",
    "title_tr": {
      "ko": "닉 랜드의 우주론: 바타유, 영지주의, 현대 물리학",
      "ru": "Космология Ника Ланда: Батай, гностицизм и современная физика"
    },
    "url": "https://socialecologies.wordpress.com/2015/10/25/the-cosmology-of-nick-land-bataille-gnosticism-and-contemporary-physics/",
    "date": "2015-10-25",
    "archive_date": "2026-09-25",
    "summary": "이 글은 철학·문학 블로그 The Dark Forest에 실린 에세이로, 닉 랜드(Nick Land)의 우주론을 바타유, 영지주의, 현대 물리학과 연결해 읽는 글입니다. 글은 우주의 대부분을 이루는 암흑물질과 암흑에너지가 우리에게 보이지 않는다는 천문학적 사실에서 출발합니다. 이어서 바타유의 '소비(expenditure)' 개념을 빌려, 우리가 보는 물질과 별들이 어쩌면 보이지 않는 거대한 에너지 흐름이 남긴 찌꺼기일 수 있다는 사변을 펼칩니다. 또한 과학이 신화와 영지주의의 우주론에서 벗어나면서 얻은 것과 잃은 것, 그리고 칸트 이후 이성의 권위가 어떻게 흔들리는지를 함께 다룹니다.",
    "tags": [
      "게시물",
      "닉 랜드"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Жариков - первый имиджмейкер Жириновского и экс-министр культуры теневого кабинета ЛДПР (1992г.) | Patreon",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 자리코프: 지리놉스키의 첫 이미지 메이커이자 자유민주당(ЛДПР) 그림자 내각의 전 문화장관 (1992년)",
      "en": "Sergey Zharikov: Zhirinovsky’s First Image-Maker and Former Minister of Culture in the LDPR Shadow Cabinet (1992)"
    },
    "url": "https://www.patreon.com/posts/sergei-zharikov-41521296?l=it",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "지리놉스키",
      "자리코프"
    ],
    "topics": [
      "pol90",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как «Прекрасный Дилетант» БГ* видел пепел и хоронил рок-н-ролл? | Культура | ШколаЖизни.ру",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘멋진 딜레탕트’ БГ*는 어떻게 재를 보고 로큰롤을 묻었나?",
      "en": "How Did the “Beautiful Dilettante” BG* See the Ashes and Bury Rock ’n’ Roll?"
    },
    "url": "https://amp-shkolazhizni-ru.cdn.ampproject.org/v/s/amp.shkolazhizni.ru/culture/articles/64267/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17472189076079&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.shkolazhizni.ru%2Fculture%2Farticles%2F64267%2F%3Fscheme%3Dhttps",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "그레벤시코프"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Фильм «Лимонов. Баллада»: рецензия, описание сюжета, актеры, дата выхода, где смотреть: Кино: Культура: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "영화 「리모노프. 발라드」: 리뷰, 줄거리, 출연진, 개봉일, 볼 수 있는 곳",
      "en": "The Film “Limonov: The Ballad”: Review, Plot, Cast, Release Date, Where to Watch"
    },
    "url": "https://lenta-ru.cdn.ampproject.org/v/s/lenta.ru/articles/2025/05/06/v-seti-limonov-kirilla-serebrennikova/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17477326938271&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Flenta.ru%2Farticles%2F2025%2F05%2F06%2Fv-seti-limonov-kirilla-serebrennikova%2F",
    "date": "2025-05-06",
    "summary": "영화 〈리모노프. 발라드〉는 키릴 세레브렌니코프가 연출한 첫 영어 영화로, 작가이자 정치인 에두아르트 리모노프의 삶을 1989년 모스크바 귀환 장면을 중심으로 되짚는다. 주연은 영국 배우 벤 위쇼가 맡았고, 프랑스 작가 에마뉘엘 카레르의 소설 『리모노프』를 바탕으로 한다. 영화는 하르키우의 가난한 청년기, 모스크바 보헤미안 시절, 뉴욕의 궁핍한 시기, 파리에서의 명성을 파편처럼 보여 준다. 다만 어린 시절과 말년이 거의 빠져 있고, 일부 인물과 사건이 생략되어 전기로서는 불완전하다는 평가가 나온다. 평론은 배우의 연기는 높이 평가하지만, 과도한 대중문화 인용과 카메오, 리모노프의 인물상을 지나치게 단순화한 점을 문제로 지적한다.",
    "tags": [
      "기사",
      "리모노프",
      "세레브렌니코프",
      "벤 위쇼",
      "카레르"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курёхин — Детский альбом (1996) | If music be the food of love, play on",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠료힌 – 「어린이 앨범」 (1996)",
      "en": "Sergey Kuryokhin – “Children’s Album” (1996)"
    },
    "url": "https://xomusic.wordpress.com/2011/07/24/detsky/",
    "date": "2011-07-24",
    "summary": "이 글은 러시아 록 음악 블로그에 실린 세르게이 쿠료힌의 유작 앨범 「Детский альбом」(1996)에 대한 리뷰다. 글쓴이는 장르에 대한 편견을 버리고 음악을 개별적으로 들어야 한다고 주장하며, 러시아 팝을 예로 든다. 쿠료힌은 일부러 저속하게 꾸민 편곡과 과장된 보컬로 \"나쁜 음악\"의 요소를 흉내 내면서 장르의 경계를 허문다. 글쓴이는 이 앨범이 쿠료힌의 피아노 연주 음반에 못지않은 수작이며, 그의 음악이 시장의 요구와 기존 음악 관습을 거스른다고 평가한다.",
    "tags": [
      "영상·음악",
      "쿠료힌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Стиль Курехин: что нам досталось от последнего русского авангардиста XX века | BURO.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "쿠료힌 스타일: 20세기 러시아의 마지막 아방가르드 예술가가 남긴 것",
      "en": "The Kuryokhin Style: What the Last Russian Avant-Gardist of the 20th Century Left Us"
    },
    "url": "https://m.buro247.ru/culture/arts/18-jun-2019-stil-kurejin.html",
    "date": "2019-07-19",
    "summary": "이 글은 러시아 BURO 매체에 실린 인터뷰형 기사로, 1980년대 레닌그라드 전위 음악가 세르게이 쿠료힌이 이끈 오케스트라 '팝 메하니카'의 유산을 그의 아내 아나스타샤 쿠료히나가 돌아본 내용이다. 팝 메하니카는 1982년 음악 평론가 예핌 바르반의 현대음악 페스티벌에서 재즈 공연으로 시작되었고, 이름은 1984년에 붙었다. 스스로 연극을 거부하고 엄격한 구조 안에서 즉흥성을 살리는 방식으로, 해프닝과 퍼포먼스의 성격을 띤 독자적 장르를 만들었다. 기사는 의상과 무대 디자인, 죽은 닭을 모자에 단 파격적인 연출, 레닌그라드 카페 '사이공'의 예술가 모임 분위기 등을 소개한다. 또한 팝 메하니카가 이후 러시아 대중음악과 군대식 미학에 끼친 영향을 짚고, 2019년 모스크바 MMOMA에서 열리는 전시와 페스티벌 '팝 메하니카의 자취를 따라'를 알린다.",
    "tags": [
      "기사",
      "쿠료힌",
      "예핌 바르반",
      "아나스타샤 쿠료히나"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Секс со смертью, солнце и сталь: как Юкио Мисима бунтовал против современности | snob.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "죽음과의 섹스, 태양과 철: 미시마 유키오는 어떻게 현대에 반기를 들었나",
      "en": "Sex with Death, Sun and Steel: How Yukio Mishima Rebelled Against Modernity"
    },
    "url": "https://snob.ru/literature/seks-so-smertiu-solntse-i-stal-kak-iukio-misima-buntoval-protiv-sovremennosti/",
    "date": "2025-01-31",
    "summary": "미시마 유키오는 죽음을 미학화하고 근대 자본주의 문명에 맞서 싸운 작가로, 이 글은 그의 죽음에 대한 매혹과 정치적 행동을 다룹니다. 글쓴이는 미시마의 여성 연애소설 『좋은 집안의 아가씨』를 예로 들며, 평범한 이야기 속에서도 병적인 심리를 깊이 파고드는 그의 작가적 면모를 짚습니다. 또한 그가 자위대 기지 점거 후 자결한 행동을 단순한 기행으로 보지 않고, 진정성과 신념을 지킨 선택으로 해석합니다. 글은 미시마와 리모노프를 수직적 정신과 전통주의의 관점에서 읽고, 현대 자본주의와 민주주의가 이를 불편해한다고 주장합니다. 다만 이는 글쓴이의 관점이 강하게 담긴 인터뷰식 글이므로, 정치적 해석에는 신중한 독서가 필요합니다.",
    "tags": [
      "기사",
      "미시마 유키오",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как одевался писатель и политик Эдуард Лимонов | snob.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "작가이자 정치인 에두아르트 리모노프의 옷차림",
      "en": "How Writer and Politician Eduard Limonov Dressed"
    },
    "url": "https://snob.ru/style/narciss-erotoman-buntar-kak-odevalsya-pisatel-eduard-limonov/",
    "date": "2024-02-22",
    "summary": "",
    "tags": [
      "기사",
      "리모노프"
    ],
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Купить Плащ Сталина | Фабрика качественных театральных костюмов «ТИЗ». Доставка по России.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "스탈린 외투 구매 – 러시아 전국 배송",
      "en": "Buy a Stalin Coat – Delivery Across Russia"
    },
    "url": "https://www.tizgroup.ru/shop/kostyumy/kostyumy_dlya_muzhchin/voennaya-forma-20-veka/forma-sssr/forma-suhoputnyh-vojsk/plashch-stalina/",
    "date": "",
    "summary": "이 페이지는 러시아 상트페테르부르크의 연극 의상 제작 업체 '띠즈(ТИЗ)'가 판매하는 스탈린 대원수용 레인코트(플라시치) 상품 안내 페이지입니다. 스탈린은 1945년 6월 27일 대원수 칭호를 받았으며, 이를 기념해 제작된 대원수 정복은 1812년 조국전쟁 장군 제복의 양식을 따랐으나 그는 너무 화려하다고 여겨 원수 제복을 고수했다고 합니다. 본문에 따르면 스탈린의 레인코트는 무릎 아래까지 오는 긴 길이에 넓은 깃과 허리띠가 달린 형태로, 야외 공식 행사용 의상으로 쓰였습니다. 이 상품은 회색 계열의 더블브레스티드 레인코트이며 어깨장식(견장)은 포함되지 않고, 영화·연극 등 무대 연출이나 역사 재현 행사용으로 판매된다고 소개되어 있습니다.",
    "tags": [
      "사이트",
      "스탈린"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "러시아어",
    "title": "Магазин el-rock",
    "title_lang": "ru",
    "title_tr": {
      "ko": "el-rock 상점",
      "en": "The el-rock Store"
    },
    "url": "https://artimprint.ru/",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "VII. Референдум о сохранении СССР",
    "title_lang": "ru",
    "title_tr": {
      "ko": "VII. 소련 유지에 관한 국민투표",
      "en": "VII. The Referendum on the Preservation of the USSR"
    },
    "url": "https://yurbus.su/referendum-o-sohranenii-sssr",
    "date": "2026-12-19",
    "summary": "1991년 3월 17일 실시된 소련 유지 여부 국민투표를 다룬 글로, 러시아 민족주의 성향의 개인 사이트에 실린 주장 글입니다. 글쓴이는 이 국민투표가 소련의 법적 정당성을 확인해 주었다고 주장하며, 소련을 '단일하고 주권을 가진 국가'로 규정합니다. 또한 투표 문항의 '개편된 연방'과 '인권 보장' 표현을 짚으면서, 공화국의 주권 해석과 개인의 권리 문제를 함께 논합니다. 다만 글 전반이 역사적 사실보다 글쓴이의 주장과 신념 표현에 치우쳐 있어, 사실 확인 없이 참고하기에는 어렵습니다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "영어",
    "title": "Senate to 'start moving' Russia sanctions bill next week, Graham says | The Kyiv Independent",
    "title_lang": "en",
    "title_tr": {
      "ko": "그레이엄 “상원, 다음 주 러시아 제재 법안 ‘움직이기 시작’”",
      "ru": "Грэм: Сенат «начнёт продвигать» законопроект о санкциях против России на следующей неделе"
    },
    "url": "https://kyivindependent.com/82-us-senators-back-bone-crushing-russia-sanctions-expected-to-advance-next-week-graham-says/",
    "date": "2025-05-30",
    "summary": "미국 상원이 다음 주에 러시아 제재 법안 심의를 시작할 것이라고 공화당 린지 그레이엄 상원의원이 키이우 기자회견에서 밝혔다. 이 법안은 러시아산 석유, 가스, 우라늄 등을 사는 나라의 수입품에 500% 관세를 물리는 내용이다. 그레이엄은 최소 82명의 상원의원이 찬성표를 던질 준비가 되어 있다고 말했고, 여름 휴회 전 법안 통과 여부에 대해서는 전에 없이 낙관적이라고 답했다. 그는 6월 2일 이스탄불 러시아·우크라이나 회담에서 진전을 기대하기 어렵다고 보았고, 러시아가 협상에 진지하지 않다고 비판했다. 또 그는 러시아 석유를 계속 사들이는 중국과 인도에 대해서도 관세 경고를 보냈다.",
    "tags": [
      "기사",
      "그레이엄",
      "푸틴",
      "트럼프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дело Буданова — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "부다노프 사건",
      "en": "The Budanov Case"
    },
    "url": "https://ru.wikipedia.org/wiki/%D0%94%D0%B5%D0%BB%D0%BE_%D0%91%D1%83%D0%B4%D0%B0%D0%BD%D0%BE%D0%B2%D0%B0",
    "date": "2007-04-06",
    "archive_date": "2026-11-19",
    "summary": "이 페이지는 러시아 위키백과에 실린 '부다노프 사건'의 항목으로, 2000년 체첸 소녀 엘자 쿵가예바 살해 혐의로 재판받은 연대장 유리 부다노프의 사건을 정리하고 있다. 2003년 법원은 그를 유죄로 판단해 10년형을 선고했고, 그는 약 여덟 년 반을 복역했다. 페이지는 체포 경위, 본인의 자백서와 그 전후 사정, 정신감정을 둘러싼 전문가들의 엇갈린 의견을 자세히 다룬다. 이후 2009년 가석방, 2011년 모스크바에서의 피살, 그리고 2013년 배심원 평결에 따른 용의자 유죄 판결까지 사건의 후속 경과도 함께 적혀 있다.",
    "tags": [
      "사이트",
      "부다노프",
      "쿵가예바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков прокомментировал новость о съемках фильма с Лоу в роли Путина — РБК",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프, 주드 로가 푸틴을 연기하는 영화 촬영 소식에 논평",
      "en": "Surkov Comments on News of a Film Starring Law as Putin"
    },
    "url": "https://amp.rbc.ru/rbcnews/rbcfreenews/67e291c49a7947f1d797a30e?utm_source=amp_textincutes",
    "date": "2025-03-25",
    "summary": "러시아 시사 매체 RBC가 보도한 기사로, 전 대통령 보좌관 블라디슬라프 수르코프가 푸틴을 다룬 영화 제작 소식에 대해 한 말을 전합니다. 영화 「크렘린의 마법사」는 줄리아노 다 엠폴리의 소설을 바탕으로 하며, 주드 로가 푸틴 역을 맡았다고 합니다. 수르코프는 이 소식에 대해 \"누구도 그런 일에서 자유롭지 않다\"고 말했고, 소설 속 주인공 바라노프의 모델이 바로 자신이라고 기사는 전합니다. 영화는 리가에서 촬영 중이며 감독은 올리비에 아사야스입니다. 한편 크렘린 대변인 페스코프는 이 영화에 대해 관련 연락을 받은 적이 없고 줄거리도 알지 못한다고 밝혔습니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "주드 로"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "В сети появились первые кадры со съемок фильма о Владимире Путине с Джудом Лоу в главной роли / РП-собрание / Русский пионер",
    "title_lang": "ru",
    "title_tr": {
      "ko": "주드 로 주연의 블라디미르 푸틴 영화, 첫 촬영 현장 사진 온라인 공개",
      "en": "First Shots from the Set of the Film About Vladimir Putin Starring Jude Law Appear Online"
    },
    "url": "https://ruspioner.ru/sobranie/m/single/12617",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "주드 로"
    ],
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "А.Ф.Скляр поет на стихи Мамлеева (день рождения Юрия Мамлеева - 2012) | Paideuma.tv",
    "title_lang": "ru",
    "title_tr": {
      "ko": "마믈레예프의 시를 노래하는 A. F. 스클랴르 (유리 마믈레예프 생일, 2012)",
      "en": "A. F. Sklyar Sings Mamleev’s Poems (Yuri Mamleev’s Birthday, 2012)"
    },
    "url": "https://paideuma.tv/video/afsklyar-poet-na-stihi-mamleeva-den-rozhdeniya-yuriya-mamleeva-2012",
    "date": "2012-12-14",
    "summary": "A.F. 스클랴르가 유리 마믈레예프의 시에 곡을 붙여 부른 영상이다. 이 영상은 2012년 마믈레예프의 생일을 기념해 옐레나 골로비나의 아파트에서 촬영되었다. 본문은 여러 곡이 담긴 재생목록 설명 형식이며, 같은 설명이 반복되어 있다. 각 곡은 마믈레예프의 시를 노래한 것으로 소개되어 있다.",
    "tags": [
      "영상·음악",
      "마믈레예프",
      "스클랴르"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "СЛУЧАЙНЫЕ ЗАМЕТКИ (9): sergey_v_fomin — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "잡상 (9)",
      "en": "Random Notes (9)"
    },
    "url": "https://sergey-v-fomin.livejournal.com/308057.html",
    "date": "",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "«У наших родителей был Высоцкий. У нас — Егор Летов» | Такие дела",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“우리 부모에게는 비소츠키가 있었다. 우리에게는 예고르 레토프가 있다”",
      "en": "“Our Parents Had Vysotsky. We Have Yegor Letov”"
    },
    "url": "https://takiedela.ru/2018/02/yeto-znaet-moya-svoboda/",
    "date": "2018-02-18",
    "summary": "이 글은 «Такие дела»가 예고르 레토프 사망 10주기(2018년 2월 19일)를 맞아 마련한 특별 기획의 일부로, 문학평론가·사제·음악 저널리스트·문화학자·정치학자·문헌학자 등 여러 분야 전문가에게 레토프의 의미를 물은 모음 글입니다. 시인 드미트리 보덴니코프는 레토프의 짧은 시를 글로 읽고서야 와닿았다고 말하고, 음악 저널리스트 안드레이 부하린은 시베리아 펑크가 러시아 록 언더그라운드에 끼친 영향을 짚습니다. 사제 프세볼로트 차플린은 레토프의 길을 신과의 만남에 이르지 못한 채 끝난 비극적 갈망으로 보면서도, 파괴의 파토스가 기독교와 완전히 무관하지는 않다고 평가합니다. 문화학자 아르톰 론다레프는 레토프를 예술적 의미보다 상징적 의미가 더 큰 반문화의 우상으로 보고, 모호한 가사 덕에 누구나 자기 입맛대로 해석할 수 있었던 점이 방대한 청중의 비결이라고 분석합니다. 정치학자 알렉산드르 베르홉스키는 레토프가 민족볼셰비키당(NBP)에서 창립 초기의 상징적 인물이었을 뿐 이념의 원천은 아니었으며, 그의 정치적 발언은 정치보다 예술적 제스처에 가까웠다고 설명합니다. 문헌학자 유리 도만스키는 레토프를 새로운 시적 언어를 만든 러시아 록의 네 기둥 중 한 명으로 꼽으며, 모순어법 같은 '공식'을 영화 편집처럼 이어 붙이는 작법이 그의 독창성이라고 풀이합니다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "드미트리 보덴니코프",
      "안드레이 부하린",
      "프세볼로트 차플린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Slavoj Zizek tells an old Russian joke | Kritische Studenten Utrecht",
    "title_lang": "en",
    "title_tr": {
      "ko": "슬라보이 지젝, 오래된 러시아 농담을 들려주다",
      "ru": "Славой Жижек рассказывает старый русский анекдот"
    },
    "url": "https://www.kritischestudenten.nl/krantje-boord/april-2012/slavoj-zizek-tells-an-old-russian-joke/",
    "date": "2012-03-30",
    "summary": "이 글은 슬라보이 지젝이 옛 소련 반체제 인사들 사이에서 돌던 농담을 소개하며 쓴 짧은 글이다. 농담은 몽골에 점령된 15세기 러시아의 농부가 아내를 겁탈당하는 상황에서, 몽골 병사에게 먼지가 묻지 않도록 고환을 잡아 달라는 요구를 받고도 기뻐하는 이야기다. 농부는 몽골 병사의 고환에 먼지를 잔뜩 묻혔다며 기뻐하는데, 이는 반체제 인사들의 항의가 실제로는 권력자에게 먼지를 묻히는 수준에 그쳤다는 자조를 담고 있다. 지젝은 이것을 오늘날 비판적 좌파에도 적용하며, 권력자의 고환에 먼지를 묻히는 데 그치지 말고 아예 잘라 내는 단계로 나아가야 한다고 주장한다.",
    "tags": [
      "기사",
      "지젝"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "러시아어",
    "title": "Между Бутыркой и Сиблагом. Судьба поэтессы \"графини Нины Похабиас\" | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "부티르카와 시블라크 사이: 시인 ‘니나 포하비아스 백작부인’의 운명",
      "en": "Between Butyrka and Siblag: The Fate of the Poet “Countess Nina Pokhabias”"
    },
    "url": "https://www.sibreal.org/a/mezhdu-butyrkoy-i-siblagom-sudba-skandalnoy-poetessy-grafini-niny-pohabias-/33340170.html",
    "date": "2026-03-07",
    "summary": "1920년대 모스크바 문단에서 스캔들로 이름을 날린 시인 니나 하비아스(Нина Хабиас)의 생애를 다룬 글입니다. 그는 여성의 성적 체험을 솔직하게 쓴 시집으로 \"치마 입은 바르코프\"라는 별명을 얻었고, 이후 대숙청 시기에 체포되어 시베리아 수용소에 보내졌습니다. 글은 그의 본명과 출생 연도조차 확인이 어려운 사정, 백군 정부 치하 옴스크와 이르쿠츠크에서의 활동, 1921년 모스크바에서의 생활 등을 자료에 따라 복원해 가는 과정을 따라갑니다. 무엇보다 역사에서 지워진 한 여성 작가의 이름을 되살리려는 연구자들의 노력을 전하는 글입니다.",
    "tags": [
      "기사",
      "니나 하비아스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Radio Waking",
    "title_lang": "en",
    "title_tr": {
      "ko": "라디오 웨이킹",
      "ru": "Радио Уэйкинг"
    },
    "url": "https://www.radiowaking.ru/",
    "date": "2009-11-28",
    "summary": "과거에 러시아 음반사 사이트였다.",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "релизы перово",
    "title_lang": "ru",
    "title_tr": {
      "ko": "페로보 발매작",
      "en": "Perovo Releases"
    },
    "url": "https://www.perovorecords.ru/",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Дугин А.Г. КАРЛ ШМИТТ: 5 УРОКОВ ДЛЯ РОССИИ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "A. G. 두긴, 「카를 슈미트: 러시아를 위한 다섯 가지 교훈」",
      "en": "A. G. Dugin, “Carl Schmitt: 5 Lessons for Russia”"
    },
    "url": "https://virmk.ru/read/d/Dugin_Shmitt.htm",
    "date": "",
    "summary": "이 글은 러시아 사상가 알렉산드르 두긴이 1991년에 쓰고 1992년 잡지 『나시 소브레멘니크』에 실은 글로, 독일 법학자 카를 슈미트의 사상에서 러시아가 배울 다섯 가지 교훈을 정리한 것이다. 글은 슈미트가 정치를 법과 경제보다 앞세운 점, 민족을 다른 정치 공동체와 구별되는 단위로 본 점, 그리고 적과 동지를 나누는 구분을 정치의 실존적 바탕으로 본 점을 소개한다. 또한 법 규범이 평상시만 다룬다고 보고 \"예외상태\"에서의 결단을 강조하는 슈미트의 이론을 설명하며, 이것이 보편주의적 이념에 대한 비판으로 제시된다. 다만 글의 논지는 슈미트의 이론을 빌려 민족 정체성과 정치적 결단을 강조하는 민족주의적 관점에 가깝다는 점을 함께 염두에 두고 읽을 필요가 있다.",
    "tags": [
      "책·논문",
      "두긴",
      "카를 슈미트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "한국어",
    "title": "heukmyodann",
    "title_lang": "",
    "url": "https://heukmyodann.tistory.com/",
    "date": "",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "A Complete Guide to Osho's Philosophy & Books",
    "title_lang": "en",
    "title_tr": {
      "ko": "오쇼의 철학과 저서 완전 안내",
      "ru": "Полное руководство по философии и книгам Ошо"
    },
    "url": "https://litfind.bookscape.com/non-fiction/society-spirituality/a-complete-guide-to-oshos-philosophy-books/",
    "date": "2025-01-14",
    "summary": "오쇼(바그완 슈리 라즈니시)의 철학과 저서를 안내하는 글로, 전통적 영성 스승과 달리 세속적 즐거움을 배척하지 않고 영적 성장과 통합하는 길을 강조했다고 소개합니다. 그의 동적 명상은 현대인의 정신에 맞춰 신체 움직임과 호흡, 카타르시스를 먼저 거친 뒤 고요에 이르도록 설계되었습니다. 글은 『비밀의 书』, 『자서전』, 『명상: 최초이자 최후의 자유』 같은 대표 저서와 선(禪) 강연집을 꼽고, 조직화된 종교와 의례 중심의 수행에 대한 그의 비판을 함께 다룹니다. 또한 자유와 자기 발견, 의식적인 관계, 창의성으로서의 일이라는 주제를 짚으며, 입문자에게 접근하기 쉬운 책부터 읽기를 권합니다.",
    "tags": [
      "기사",
      "오쇼"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Голубое сало | Владимир Сорокин | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『푸른 비계』 – 블라디미르 소로킨",
      "en": "“Blue Lard” – Vladimir Sorokin"
    },
    "url": "https://loveread.ec/read_book.php?id=81263",
    "date": "",
    "summary": "블라디미르 소로킨의 장편소설 『푸른 지방』의 도입부를 온라인으로 읽을 수 있는 페이지입니다. 라블레의 『가르강튀아와 팡타그뤼엘』, 니체의 『우상의 황혼』에서 따온 두 개의 제사로 시작하며, 본문은 보리스라는 인물이 연인에게 쓰는 편지 형식입니다. 러시아어에 중국어 음차와 영어, 신조어가 뒤섞인 기묘한 말투로, 시베리아 극동의 한 비밀 연구 시설에 일곱 달 동안 파견되어 가는 과정을 적고 있습니다. 통신 수단이 비둘기 우편뿐인 곳에서 공기썰매로 아친스크에서 여섯 시간을 달려와, 옛 방공 지휘소를 개조한 지하 벙커 'GENLABI-18'에 도착한 일과 그곳 사람들의 모습이 연애 편지의 노골적인 어조로 이어집니다. 1월 2일과 4일 두 편의 편지가 실려 있고, 뒤로 가면 이 낯선 세계의 설정과 소로킨 특유의 풍자적 문체가 서서히 드러납니다.",
    "tags": [
      "책·논문",
      "소로킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская. Интервью с зеркалом",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니야 데브랸스카야, 「거울과의 인터뷰」",
      "en": "Yevgenia Debryanskaya, “Interview with a Mirror”"
    },
    "url": "http://kolonna.mitin.com/books/debrjan/plav07.shtml",
    "date": "",
    "summary": "이 페이지는 러시아 작가 예브게니야 데브랸스카야의 단편 「거울과의 인터뷰」(Интервью с зеркалом)로, 가상의 문답 형식으로 쓰인 글입니다. 대화 상대는 작가 자신을 비추는 거울이며, 작가는 외모와 정체성, 글쓰기에 대해 도발적이고 과장된 말투로 답합니다. 본문에는 성적이고 노골적인 표현이 많아 일반 독자에게는 불편할 수 있습니다. 글의 중심에는 자기 이미지를 부정하고 조롱하는 태도와, 고통·사랑·욕망에 대한 거친 자기 성찰이 놓여 있습니다. 제목 「Учитесь плавать」(헤엄치는 법을 배우라)은 이 책의 한 부분으로 함께 실려 있습니다.",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская - Нежная агрессия паутины читать онлайн, стр. 8 | Книги читать онлайн бесплатно без регистрации",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니야 데브랸스카야 『거미줄의 부드러운 공격성』 온라인 읽기, 8쪽",
      "en": "Yevgenia Debryanskaya, “The Tender Aggression of the Spiderweb” – Read Online, p. 8"
    },
    "url": "https://libking.ru/books/prose-/prose-contemporary/122597-8-evgeniya-debryanskaya-nezhnaya-agressiya-pautiny.html#book",
    "date": "",
    "summary": "예브게니야 데브랸스카야의 소설 『거미줄의 부드러운 공격성』을 온라인으로 읽을 수 있는 도서 사이트의 8쪽으로, 현대 산문 작품의 한 대목이 실려 있습니다. 앞부분에서는 소녀 리자가 첫 월경을 겪고, 괴팍한 할머니와 월경혈을 어떻게 처리할지, 동생 콜랴와 파샤가 자신과 어떤 관계인지를 두고 수수께끼 같은 문답을 주고받습니다. 할머니는 피를 불로 말려 없애라고 일러 주고 \"작은 승리를 조심하라\"는 말을 남기며, 리자는 어머니 조야를 떠올리다 창밖으로 자신이 어른이 되었다고 외칩니다. 뒷부분은 시신 안치소가 배경으로, 파샤가 시체의 배를 가르고 두개골을 여는 과정과, 부검의가 장기를 하나씩 살피며 소견을 불러 주고 타자수가 받아 적는 장면이 섬뜩할 만큼 건조하게 이어집니다. 견학 온 중년 여성이 악취와 광경에 굳어 버리는 가운데, 파샤는 부검이 끝난 시신을 다시 꿰매 원래 모습으로 되돌려 놓습니다. 성장과 죽음, 육체에 대한 날것의 묘사가 한 쪽 안에서 교차하는 거친 문체의 소설 발췌입니다.",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская - Учитесь плавать (сборник) читать онлайн, стр. 40 | Книги читать онлайн бесплатно без регистрации",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니야 데브랸스카야 『수영을 배우세요』(작품집) 온라인 읽기, 40쪽",
      "en": "Yevgenia Debryanskaya, “Learn to Swim” (Collection) – Read Online, p. 40"
    },
    "url": "https://libking.ru/books/prose-/prose-contemporary/122596-40-evgeniya-debryanskaya-uchites-plavat-sbornik.html#book",
    "date": "",
    "summary": "이 페이지는 예브게니야 데브랸스카야의 단편집 『수영을 배우세요』에 실린 작품 가운데 한 부분을 소개하는 글이며, 평론가 예.골로빈이 쓴 해설 성격의 텍스트입니다. 글쓴이는 데브랸스카야의 문체를 이상하고 노골적이며 잔혹하고 아이러니하면서도 풍경을 우아하게 그리는 것으로 규정합니다. 작품 속 인물들은 친구, 연인, 우연히 만난 사람들과 모호한 관계를 따지고, 꿈과 환각 속에서 성적 욕망과 절대를 찾으려 합니다. 글쓴이는 이러한 이야기가 정신분석적으로 해석될 여지가 많지만, 맥락 속에서 그런 해석들이 흩어져 버린다고 말합니다. 또한 데브랸스카야의 이야기는 사회적 도덕에 대한 도발이라기보다, 대립을 포괄하는 순수한 통일성을 찾으려는 시도로 읽어야 한다고 제시합니다.",
    "tags": [
      "책·논문",
      "데브랸스카야",
      "골로빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская - Нежная агрессия паутины читать онлайн | Книги читать онлайн бесплатно без регистрации",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니야 데브랸스카야 『거미줄의 부드러운 공격성』 온라인 읽기",
      "en": "Yevgenia Debryanskaya, “The Tender Aggression of the Spiderweb” – Read Online"
    },
    "url": "https://libking.ru/books/prose-/prose-contemporary/122597-evgeniya-debryanskaya-nezhnaya-agressiya-pautiny.html",
    "date": "",
    "summary": "이 페이지는 옛 러시아 작가 예브게니야 데브랸스카야의 소설 『부드러운 거미줄의 공격성』을 온라인으로 읽을 수 있게 한 책 읽기 사이트의 본문 페이지다. 작품은 도시의 황폐함과 밤의 불안을 배경으로, 낯선 남자가 화자에게 털어놓은 이야기를 글로 옮기는 방식으로 시작한다. 이어서 한 화자가 남성성과 성적 욕망, 그리고 여성의 시선을 거칠고 도발적인 문체로 풀어내는 장면이 나온다. 본문은 읽기 편한 완성된 텍스트이기보다 실험적이고 파격적인 문장을 담고 있어, 노골적인 성적 표현이 많은 편이다.",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "The Post-Soviet Public Sphere: Multimedia Sourcebook of the Russian 1990s",
    "title_lang": "en",
    "title_tr": {
      "ko": "포스트소비에트 공론장: 러시아 1990년대 멀티미디어 자료집",
      "ru": "Постсоветская публичная сфера: мультимедийный сборник источников по российским 1990-м"
    },
    "url": "https://postsoviet90s.com/artifacts/evgenia-debryanskaya-i-don-t-give-a-damn-about-public-opinon?thematic_tags%5B%5D=LGBTQ%2B",
    "date": "",
    "summary": "1997년 러시아 주간지 『아르구멘티 이 팍티』에 실린 예브게니야 데브랸스카야의 인터뷰입니다. 그는 어린 시절부터 여성에게 끌렸으며 소비에트 시기부터 성소수자 권리를 주장해 온 활동가입니다. 인터뷰에서 데브랸스카야는 여론에 신경 쓰지 않는다고 말하고, 러시아에서 성소수자 권리 운동에 정부 지원이 없어 어렵다고 털어놓습니다. 그는 두 번 결혼했고 아들 둘을 두었으며, 자녀들에게 성적 지향이 별다른 영향을 주지 않았다고 이야기합니다. 글 말미에는 성소수자 청소년의 고민 편지에 대한 조언이 담겨 있으며, 작은 도시에서 자란 이들이 대도시로 떠나는 것이 현실적 선택이라고 말합니다. 해설 부분은 데브랸스카야가 서구식 성소수자 권리를 주장하면서도 러시아 민족주의 입장을 보였던 모순과, 그의 두 번째 남편이 극우 사상가 알렉산드르 두긴이었다는 점을 짚습니다.",
    "tags": [
      "기사",
      "데브랸스카야",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Window on Eurasia -- New Series: ‘Russia Not a Country but a Religion,’ Luchikhin Says",
    "title_lang": "en",
    "title_tr": {
      "ko": "유라시아를 보는 창 – 새 시리즈: “러시아는 나라가 아니라 종교” 루치힌의 말",
      "ru": "«Окно в Евразию» – новая серия: «Россия – не страна, а религия», говорит Лучихин"
    },
    "url": "https://windowoneurasia2.blogspot.com/2022/10/russia-not-country-but-religion.html?m=1",
    "date": "2022-10",
    "summary": "러시아 철학자 드미트리 루치힌의 주장을 정리한 글이다. 그는 러시아를 이탈리아나 독일 같은 나라가 아니라 하나의 종교로 보아야 한다고 말한다. 그에 따르면 러시아는 이교적 문화 위에 세워진 민족들의 연합체로, 자신을 모든 문화를 통합하는 존재라고 내세우며 주변을 그 신화 아래 종속시킨다. 그래서 러시아의 해체나 변형을 논할 것이 아니라, 이 종교적 권력 체계를 유지하느냐 그로부터 벗어나느냐의 문제로 봐야 한다고 주장한다. 글은 이 논리를 따라 모스크바의 힘을 카르타고에 비유하며, 더 나은 미래를 위해 '모스코비아'라는 종교를 무너뜨려야 한다는 결론에 이른다.",
    "tags": [
      "기사",
      "루치힌",
      "폴 고블"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Россия – это не страна, это религия | newizv.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아는 나라가 아니라 종교다",
      "en": "Russia Is Not a Country, It’s a Religion"
    },
    "url": "https://web.archive.org/web/20221017124206/https://newizv.ru/comment/dmitriy-luchihin/17-10-2022/rossiya-eto-ne-strana-eto-religiya",
    "date": "2022-10-17",
    "summary": "이 글은 러시아 매체 Izvestia(newizv.ru)에 실린 댐부리 루치힌의 기고문으로, 제목은 \"러시아는 나라가 아니라 종교다\"입니다. 글쓴이는 러시아를 이탈리아나 독일처럼 일반적인 국가로 보는 시각이 여러 논쟁을 헛돌게 만든다고 주장합니다. 대신 러시아를 언어와 문화가 다른 여러 민족을 하나의 지배적인 신화 아래 묶어 두는 종교적 체계로 규정합니다. 그에 따르면 이 신화는 발전 단계가 낮은 공동체를 흡수하고 주변 민족들을 복종시키는 방식으로 작동합니다. 글은 따라서 러시아의 해체나 변화를 말하기보다, 그 신화적 권력에서 민족들이 해방되는지 여부를 기준으로 보아야 한다고 결론짓습니다.",
    "tags": [
      "기사",
      "루치힌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лучшие документальные расследования (REN-TV, 2005)… | 4k-video.cc",
    "title_lang": "ru",
    "title_tr": {
      "ko": "최고의 탐사 다큐멘터리 (REN-TV, 2005)…",
      "en": "The Best Documentary Investigations (REN-TV, 2005)…"
    },
    "url": "https://4k-video.ru/fr/id-video/6a7lUM1dAnA/luchshie-dokumentalnye-rassledovaniya-ren-tv-2005-fragment",
    "date": "2023-08-02",
    "summary": "REN-TV가 2005년에 방영한 다큐멘터리 탐사 프로그램 가운데 호도르콥스키를 다룬 영상이 올라온 페이지입니다. 같은 영상이 유튜브에도 있습니다: https://youtu.be/6a7lUM1dAnA",
    "tags": [
      "영상·음악",
      "호도르콥스키"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "In-Freibug-Sein (реж. Артур Дугин) | Paideuma.tv",
    "title_lang": "de",
    "title_tr": {
      "ko": "프라이부르크-안에-있음 (감독 아르투르 두긴)",
      "en": "Being-in-Freiburg (dir. Artur Dugin)",
      "ru": "Бытие-во-Фрайбурге (реж. Артур Дугин)"
    },
    "url": "https://paideuma.tv/video/freibug-sein-rezh-artur-dugin",
    "date": "2013-09-27",
    "summary": "이 페이지는 아르투르 두긴 감독이 만든 영상 「In-Freibug-Sein」(2013)을 소개하는 Paideuma.tv의 강의·영상 안내 글입니다. 영상에는 A.G. 두긴과 F.-V. 폰 헤르만이 출연하며, 마르틴 하이데거의 사상을 다룹니다. 글쓴이는 하이데거를 현대 사상사에서 빠뜨릴 수 없는 기초적 저자로 보고, 그의 사상을 공부하지 않으면 사유와 철학, 문화사에 대한 이해가 불완전해진다고 주장합니다. 또한 '현존재(Dasein)'라는 말의 어원을 짚으며, 오늘날 자신의 존재를 되묻는 사람이라면 하이데거를 피해 갈 수 없다고 덧붙입니다.",
    "tags": [
      "영상·음악",
      "두긴",
      "아르투르 두긴",
      "하이데거"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Настя Лысогор: В постели Лимонов просто ноль | Stringer - информационное агентство",
    "title_lang": "ru",
    "title_tr": {
      "ko": "나스티야 리소고르: 침대에서 리모노프는 그냥 빵점",
      "en": "Nastya Lysogor: In Bed, Limonov Is Simply a Zero"
    },
    "url": "https://web.archive.org/web/20111210035636/http://www.stringer.ru/Publication.mhtml?Part=50&PubID=6837",
    "date": "",
    "summary": "이 페이지는 2006년 12월 Stringer 통신에 실린 인터뷰로, 전직 연인 나스탸 리소고르가 민족볼셰비키당 지도자 에두아르트 리모노프에 대해 말한 내용을 담고 있습니다. 인터뷰이는 리모노프가 돈을 당에 대부분 내놓았다는 평판과 달리 식당에서는 큰 돈을 쓰고 집에서는 아주 인색했다고 주장합니다. 또한 리모노프가 여성들에게 삭발을 요구했고 자신이 그 요구에 따랐다고 말하며, 성관계와 자녀 문제에 대해서도 개인적이고 단정적인 주장을 늘어놓습니다. 다만 이는 개인의 주관적 진술이며 본문에 실린 주장 대부분은 근거가 제시되지 않았고, 페이지 자체에도 반박 댓글과 논쟁이 함께 실려 있습니다.",
    "tags": [
      "기사",
      "리모노프",
      "나스티야 리소고르"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Наталья Медведева и Анастасия Лысогор <Настя и Наташа>",
    "title_lang": "ru",
    "title_tr": {
      "ko": "나탈리야 메드베데바와 아나스타시야 리소고르 「나스티야와 나타샤」",
      "en": "Natalia Medvedeva and Anastasia Lysogor, “Nastya and Natasha”"
    },
    "url": "https://web.archive.org/web/20071020003809/http://www.ee-records.de/booksbody.php?owner=28",
    "date": "",
    "summary": "에두아르트 리모노프가 엮은 책 『Настя и Наташа』를 소개하는 Emergency Exit 사이트의 페이지입니다. 2003년 세상을 떠난 나탈리야 메드베데바의 마지막 희곡과 나스티야 리소고르의 첫 습작을 한 권에 담았습니다. 리모노프는 두 사람 모두 자신이 사랑한 삶의 동반자였기 때문에 서로 만난 적 없는 두 사람의 글을 한 책으로 묶었다고 밝힙니다.",
    "tags": [
      "사이트",
      "리모노프",
      "나탈리야 메드베데바",
      "나스티야 리소고르"
    ],
    "topics": [
      "limonov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "ed_limonov, posts by tag: Анастасия Лысогор - LiveJournal — LiveJournal",
    "title_lang": "ru",
    "title_tr": {
      "ko": "ed_limonov, 태그 ‘아나스타시야 리소고르’의 글",
      "en": "ed_limonov, Posts by Tag: Anastasia Lysogor"
    },
    "url": "https://ed-limonov.livejournal.com/tag/%D0%90%D0%BD%D0%B0%D1%81%D1%82%D0%B0%D1%81%D0%B8%D1%8F%20%D0%9B%D1%8B%D1%81%D0%BE%D0%B3%D0%BE%D1%80/",
    "date": "2014-05-26",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프",
      "나스티야 리소고르"
    ],
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "한국어",
    "title": "러시아는 무엇을 꿈꾸는가: 러시아공산당 당수 쥬가노프 자서전",
    "title_lang": "ko",
    "title_tr": {
      "en": "What Does Russia Dream Of? The Autobiography of Zyuganov, Leader of the Russian Communist Party",
      "ru": "О чём мечтает Россия: автобиография Зюганова, лидера Компартии РФ"
    },
    "url": "https://www.hanulmplus.kr/books/view.php?idx=1551",
    "date": "",
    "summary": "이 책은 신생 러시아의 현실과 새로운 세계질서 속 인류문명의 미래, 그리고 러시아의 지위와 역할을 다룬 정치·사회 논설서다. 1부는 러시아의 과거와 전망, 국제정세 속 러시아의 부흥 문제를 살피고, 2부는 겐나지 주가노프가 밝힌 러시아가 원하는 방향, 곧 통치조직 구성과 권력을 인민에게 돌려주자는 주장을 담고 있다. 러시아가 직면한 정치·경제·사회 분야의 갈등을 이해하는 데 도움이 되는 책이다. 저자 김명호는 1960년 경북 안동에서 태어나 건국대학교에서 정치학 박사 학위를 받았고, 1992년 모스크바로 가 모스크바 국립대학교 객원교수로 일했다.",
    "tags": [
      "책·논문",
      "쥬가노프",
      "김명호"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "ДК: РЕЦЕНЗИИ И СТАТЬИ | Братья Летовы, Егор и Сергей",
    "title_lang": "ru",
    "title_tr": {
      "ko": "ДК: 리뷰와 기사 – 레토프 형제, 예고르와 세르게이",
      "en": "DK: Reviews and Articles – The Letov Brothers, Yegor and Sergey"
    },
    "url": "https://www.letov.ru/DK/text.html",
    "date": "",
    "archive_date": "2026-07-14",
    "summary": "이 페이지는 레토프 형제 공식 사이트(letov.ru)에서 모스크바 록 그룹 DK(ДК)에 관한 리뷰와 기사를 모아 놓은 목록입니다. 세르게이 레토프가 쓴 「DK와 KD」가 맨 위에 있으며, 부제로 보아 모스크바 개념주의자들의 학교 새해맞이 트리 앞 춤, 모스크바와 레닌그라드의 대립, \"알리사\" 때문에 \"센터\"에서 쫓겨난 일을 다룬 글로 보입니다. 이 글은 프랑스어 제목과 부제도 함께 달려 있습니다. 그 밖에 안드레이 고로호프의 글 「젬피라, 사운드, 해바라기」(2004년 3월 10일), 모스크바 개념주의자들이 소비에트 이데올로기를 어떻게 묻었는지를 다룬 「DMB-85」 관련 기사(PDF 11쪽), 볼코프와 구리예프가 쓴 「DK 그룹: 록 문화가 서식지로 돌아오다」, 알렉세이 비시냐가 쓴 자리코프 관련 연재의 마지막 회가 목록에 올라 있습니다. 본문 없이 제목과 링크만 모아 둔 색인 성격의 페이지라서, DK와 그 주변 모스크바 언더그라운드 록 씬을 살펴볼 때 출발점으로 쓸 수 있습니다.",
    "tags": [
      "기사",
      "자리코프",
      "예고르 레토프",
      "세르게이 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "eventfnt-asia.dsp-api.moloco.com",
    "title_lang": "",
    "url": "https://eventfnt-asia.dsp-api.moloco.com/rtb/click?exchange=APPLOVIN&imp_id=18bdb4a7da9c8473c037112cddbfb337ba5835e3&info=ChBSRuzW5dVDTq33EVojhZLsEL-th8gGGhQIARoQjSYVlcmbQJS8cW4hbE5H-CACKgAyAA&campaign_name=TRz1KzTKXKyxypPH&dcr=",
    "date": "",
    "summary": "예전에 콘서트 출연진을 안내하던 사이트였던 것으로 보이는 주소입니다. 지금은 접속되지 않습니다.",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Литературная страница Ярослава Могутина",
    "title_lang": "ru",
    "title_tr": {
      "ko": "야로슬라프 모구틴의 문학 페이지",
      "en": "Yaroslav Mogutin’s Literary Page"
    },
    "url": "http://kolonna.mitin.com/people/mogutin/index-2.shtml",
    "date": "",
    "summary": "이 페이지는 러시아 작가 야로슬라프 모구틴(Ярослав Могутин)의 작품과 그에 관한 자료를 모아 놓은 Kolonna Publications·『Митин журнал』 사이트의 목차 페이지입니다. 소설과 에세이, 인터뷰, 일기, 번역 작품, 그리고 작가 평론 목록이 장르별로 나뉘어 있습니다. 주요 수록작으로는 『SS: 초인간적 슈퍼텍스트』(뉴욕, 2000)에서 가져온 글들과 자전적 글 「레이 신의 체험」 같은 '자동 산문' 계열이 있습니다. 인터뷰 상대로는 앨런 긴즈버그, 가스 밴 샌트, 데니스 쿠퍼 등이 올라 있습니다. 본문 설명은 목록뿐이어서 각 글의 구체적인 내용은 알 수 없습니다.",
    "tags": [
      "책·논문",
      "모구틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ярослав Могутин, последний проклятый поэт",
    "title_lang": "ru",
    "title_tr": {
      "ko": "야로슬라프 모구틴, 마지막 저주받은 시인",
      "en": "Yaroslav Mogutin, the Last Accursed Poet"
    },
    "url": "https://bok-o-bok.com/rubrikiblog/yaroslav-mogutin-posledniy-proklyatyy-poet",
    "date": "2022-10-25",
    "summary": "러시아 90년대 게이 아이콘이자 시인이었던 야로슬라프 모구틴을 다룬 글이다. 그는 1974년 케메로보에서 태어나 모스크바로 옮겨 갔고, 1990년대 러시아 반문화의 대표 인물로 꼽힌다. 1994년 동성 파트너와 혼인 신고를 시도해 거부당했고, 이 사건과 여러 논란적인 글 때문에 형사 사건에 연루되어 결국 미국으로 떠났다. 글은 그의 산문, 인터뷰집, 그리고 과감한 시가 러시아 현대 문화에 남긴 자취를 짚고, 지금은 미국에서 조용히 지내는 그의 작업을 되돌아본다.",
    "tags": [
      "게시물",
      "모구틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Skin Flick - Peccadillo Pictures",
    "title_lang": "en",
    "title_tr": {
      "ko": "스킨 플릭",
      "ru": "Скин-флик"
    },
    "url": "https://www.peccapics.com/product/skin-flick/",
    "date": "2014-11-12",
    "archive_date": "2025-08-06",
    "summary": "브루스 라브루스 감독의 영화 〈Skin Flick〉(2014)을 소개하는 페이지입니다. 스킨헤드 깡패 무리가 돈을 노리고 부유한 게이 남성들의 저택에 침입하면서 벌어지는 성폭력과 폭력을 다룹니다. 처음에는 피해자였던 두 남성이 나중에 상황이 뒤집혀 모욕과 굴욕을 당하는 전개가 이어집니다. 페이지는 정치적이고 배설적인 소재를 거침없이 섞은 작품이라고 소개하며, 직접 봐야 믿을 수 있다고 덧붙입니다.",
    "tags": [
      "기사",
      "브루스 라브루스"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Skin flick (E) | Bruce LaBruce | 1997 | ACMI collection | ACMI: Your museum of screen culture",
    "title_lang": "en",
    "title_tr": {
      "ko": "스킨 플릭 (E등급) – 브루스 라브루스, 1997 – ACMI 소장품",
      "ru": "Скин-флик (рейтинг E) – Брюс ЛаБрюс, 1997 – коллекция ACMI"
    },
    "url": "https://www.acmi.net.au/works/90507--skin-flick-e/",
    "date": "2023-09-14",
    "summary": "이 페이지는 호주 ACMI 소장 자료로, 브루스 라브루스 감독의 1997년 작 \"Skin Flick(E)\"의 검열판 VHS 기록입니다. 원래 X등급 포르노그래피 영상을 R등급으로 검열해 편집한 버전이며, 상당수 장면이 크게 잘려 있습니다. 내용은 스킨헤드 파시스트 청년들이 동성애자와 유색인종을 폭행하는 한편 서로 성관계를 맺는 이야기입니다. 혼혈 게이 커플이 그들에게 폭행과 고문을 당한 뒤 복수에 나서지만, 폭력의 쾌감에 빠져든다는 줄거리가 소개되어 있습니다.",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Skin Flick (1999) | MUBI",
    "title_lang": "en",
    "title_tr": {
      "ko": "스킨 플릭 (1999)",
      "ru": "Скин-флик (1999)"
    },
    "url": "https://mubi.com/en/nl/films/skin-flick",
    "date": "2010-04-02",
    "summary": "MUBI에 올라 있는 1999년 영화 〈스킨 플릭〉(Skin Flick)의 작품 소개 페이지입니다. 영화는 스킨헤드 갱단이 매일같이 섹스, 집단 성행위, 노인 상대 절도, 좀도둑질, 전반적인 난동을 일삼는 모습을 따라갑니다. 연출은 〈No Skin Off My Ass〉와 〈The Raspberry Reich〉를 만든 감독 브루스 라브루스가 맡았습니다. 페이지에는 이 짧은 줄거리 소개가 줄거리 항목에도 똑같이 반복되어 있고, 그 밖의 자세한 정보는 담겨 있지 않습니다.",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Skin Flick – Pleasure Dome",
    "title_lang": "en",
    "title_tr": {
      "ko": "스킨 플릭",
      "ru": "Скин-флик"
    },
    "url": "https://pdome.org/1999/skin-flick/",
    "date": "",
    "summary": "Bruce LaBruce의 영화 〈Skin Flick〉(1999)을 토론토 Pleasure Dome 상영회에서 캐나다 초연하는 행사 소개 페이지입니다. 원래 포르노로 기획된 작품이지만 장르의 틀을 벗어나, 게이 주류 문화가 제복·인종·계급에 보이는 페티시를 아이러니하게 비꼬는 도발적인 작품으로 소개됩니다. 상영 앞에는 LA의 드랙 퍼포머 Vaginal Davis의 단편 〈The White to Be Angry〉(1999)가 함께 편성되어 있습니다. 페이지에는 LaBruce와 Vaginal Davis의 이력도 자세히 실려 있는데, 주로 호모코어(Homocore) 같은 실험적인 게이 펑크·영상 활동과 독립 영화 경력을 다룹니다.",
    "tags": [
      "기사",
      "브루스 라브루스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Bruce LaBruce",
    "title_lang": "en",
    "title_tr": {
      "ko": "브루스 라브루스",
      "ru": "Брюс ЛаБрюс"
    },
    "url": "https://web.archive.org/web/20010301200943/http://www.brucelabruce.com/skin/index.html",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ],
    "topics": [
      "queer"
    ]
  },
  {
    "category": "영어",
    "title": "Vimeo On Demand is no longer available on Vimeo",
    "title_lang": "en",
    "url": "https://vimeo.com/ondemand/skinflick",
    "date": "",
    "summary": "이 페이지는 동영상 호스팅 서비스 Vimeo의 주문형 영상 판매 기능인 'Vimeo On Demand'가 종료되었음을 알리는 안내 화면입니다. 본문에 따르면 Vimeo On Demand는 영구적으로 중단되어 더 이상 접근할 수 없습니다. 페이지에는 마케팅용 브랜드 영상, 웨비나, 직원 교육용 영상, 구매·구독·강의 수익화 등 Vimeo의 다른 기능 소개가 함께 실려 있습니다. 또한 기존 판매자를 위한 FAQ와 종료 공지에 대한 안내 링크가 제공되어 있습니다.",
    "tags": [
      "영상·음악"
    ],
    "dead": "keep",
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Емельянов, Валерий Николаевич — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "에멜리야노프, 발레리 니콜라예비치",
      "en": "Yemelyanov, Valery Nikolayevich"
    },
    "url": "https://ru.m.wikipedia.org/wiki/%D0%95%D0%BC%D0%B5%D0%BB%D1%8C%D1%8F%D0%BD%D0%BE%D0%B2,_%D0%92%D0%B0%D0%BB%D0%B5%D1%80%D0%B8%D0%B9_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B5%D0%B2%D0%B8%D1%87",
    "date": "",
    "summary": "",
    "tags": [
      "사이트",
      "에멜리야노프"
    ],
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Форум новейшей восточноевропейской истории и культуры - Русское издание",
    "title_lang": "ru",
    "title_tr": {
      "ko": "동유럽 현대사·문화 포럼 – 러시아어판",
      "en": "Forum of Contemporary East European History and Culture – Russian Edition"
    },
    "url": "https://www1.ku.de/ZIMOS/forum/inhaltruss20.html",
    "date": "",
    "summary": "이 페이지는 독일 뮌헨 대학의 ZIMOS 연구소가 발행하는 학술지 『Forum Ruß­land』 2013년 제2호의 목차입니다. 주요 주제는 2013~2014년 우크라이나 유로마이단 사태, 러시아 지식인과 '러시아 유럽인'의 사상, 소련의 러시아 중심주의, 포스트소비에트 공간과 반서구 사상, 독일의 대러시아 정책, 이탈리아 파시즘 논쟁입니다. 각 글의 필자는 레오니트 류크스, 안톤 셰홉초프, 안드레아스 움란트, 안드레이 포르트노프 등 역사학자·정치학자들입니다. 본문에는 각 논문의 제목과 필자, 쪽수가 적혀 있지만 개별 글의 내용은 나와 있지 않아, 여기서는 목차에 나타난 주제만 정리했습니다.",
    "tags": [
      "책·논문",
      "류크스",
      "셰홉초프",
      "움란트",
      "포르트노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Антисионисты» и неоязычники в русском националистическом движении СССР 1960-х – 1970-х гг.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "1960~70년대 소련의 러시아 민족주의 운동 속 ‘반시온주의자’와 신이교도",
      "en": "“Anti-Zionists” and Neo-Pagans in the Russian Nationalist Movement in the USSR in the 1960s–1970s"
    },
    "url": "https://www1.ku.de/ZIMOS/forum/docs/forumruss20/17Mitrokhin.pdf",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "영어",
    "title": "Public Thinker: Timothy Snyder on Russia and “Dark Globalization” - Public Books",
    "title_lang": "en",
    "title_tr": {
      "ko": "대중 사상가: 티머시 스나이더가 말하는 러시아와 ‘어두운 세계화’",
      "ru": "Публичный мыслитель: Тимоти Снайдер о России и «тёмной глобализации»"
    },
    "url": "https://www.publicbooks.org/public-thinker-timothy-snyder-on-russia-and-dark-globalization/",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "티머시 스나이더"
    ],
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Семантические хороводы, грань жизни-смерти и язык как друг: интервью с лауреатом «Нацбеста» Михаилом Елизаровым — Нож",
    "title_lang": "ru",
    "title_tr": {
      "ko": "의미의 원무, 삶과 죽음의 경계, 친구로서의 언어: ‘나츠베스트’ 수상자 미하일 옐리자로프 인터뷰",
      "en": "Semantic Round Dances, the Line Between Life and Death, and Language as a Friend: An Interview with National Bestseller Prize Winner Mikhail Elizarov"
    },
    "url": "https://knife.media/elizarov-nazbest/",
    "date": "2020-08-07",
    "summary": "온라인 매체 「나이프(Нож)」가 2020년 8월 전국 베스트셀러상 수상을 기념해 실은 미하일 옐리자로프 인터뷰입니다. 과학 담당 기자 이반 세르게예프가 수상작 『땅』이 아니라, 옐리자로프가 상트페테르부르크 대학 「현대 대수학과 응용」 연구실에서 하는 수학 연구를 주로 묻습니다. 옐리자로프는 소설 『땅』의 주제였던 삶과 죽음의 경계를 언어로 포괄할 수 있는지 고민하다 위상수학을 공부하게 되었다고 말하며, 수학 환경에 들어가 배우는 과정을 외국어를 익히는 일에 비유합니다. 그는 61차원 구면의 매끄러운 구조에 관한 중국 연구진의 결과, 바움-콘 추측 등 미해결 추측, 대수적 K이론, 모듈라이 공간 같은 관심사를 구체적으로 설명합니다. 응용 쪽에서는 위상수학적 데이터 분석(지속 호몰로지)이 이미지 비교와 컴퓨터 비전에 쓰이는 사례를 들고, 실로시빈이 뇌에 미치는 영향 연구도 언급합니다.",
    "tags": [
      "기사",
      "옐리자로프",
      "세르게예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "한국어",
    "title": "acedirect.co.kr/jsp/pdf/OTA/OTA_P.pdf",
    "title_lang": "",
    "url": "https://www.acedirect.co.kr/jsp/pdf/OTA/OTA_P.pdf",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Обломок Унитаза: все песни » скачать в MP3 или слушать онлайн бесплатно без регистрации в хорошем качестве – Spaces.im",
    "title_lang": "ru",
    "title_tr": {
      "ko": "오블로모크 우니타자(‘변기 조각’): 전곡 MP3 다운로드 또는 온라인 무료 감상",
      "en": "Oblomok Unitaza (“Toilet Shard”): All Songs – Download MP3s or Listen Online for Free"
    },
    "url": "https://spaces.im/music-online/artist/oblomok-unitaza-228155/",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악"
    ],
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "그외",
    "title": "Григорий Семёнов — Википедиа нэвтэрхий толь",
    "title_lang": "mn",
    "title_tr": {
      "ko": "그리고리 세묘노프",
      "en": "Grigory Semyonov",
      "ru": "Григорий Семёнов"
    },
    "url": "https://mn.m.wikipedia.org/wiki/%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D0%B8%D0%B9_%D0%A1%D0%B5%D0%BC%D1%91%D0%BD%D0%BE%D0%B2",
    "date": "",
    "summary": "",
    "tags": [
      "사이트",
      "그리고리 세묘노프"
    ]
  },
  {
    "category": "그외",
    "title": "ВІЙНА: Як ви можете нам допомогти",
    "title_lang": "uk",
    "title_tr": {
      "ko": "전쟁: 우리를 도울 수 있는 방법",
      "en": "WAR: How You Can Help Us",
      "ru": "ВОЙНА: как вы можете нам помочь"
    },
    "url": "https://heretic.camp/uk/vijna-yak-vi-mozhete-nam-dopomogti/",
    "date": "",
    "summary": "블랙메탈 음악을 소개하는 사이트 Heretic Camp의 우크라이나어 페이지입니다. 이 사이트의 중심 밴드인 러시아·우크라이나 출신 M8L8TH의 구성원들이 우크라이나 전쟁이 시작된 뒤 전선에 합류해 싸우고 있다는 소식과, 이들을 도울 방법을 전합니다.",
    "tags": [
      "사이트"
    ],
    "topics": [
      "war",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "prawdzinski — LiveJournal",
    "title_lang": "",
    "url": "https://prawdzinski.livejournal.com/",
    "date": "",
    "archive_date": "2017-12-17",
    "summary": "이 페이지는 러시아 코스트로마 출신으로 보이는 블로거 프라브진스키의 라이브저널 블로그로, 단편적인 생각과 글을 모아 둔 글 모음입니다. 첫머리에서는 인터넷 때문에 사람들이 자기와 비슷한 의견만 접하고, 다른 쪽의 목소리는 번역기로 익숙한 틀에 끼워 맞춰 이해한 뒤 자기 쪽을 더 좋아하게 된다고 비판합니다. 이어서 도시 계획(2~3층 저층 주거, 도시의 세 구역, 다차와 일회용 포장 쓰레기 문제), 세계 문화에서의 남성성과 여성성, 디자인에서 기호와 무늬의 대비, 청년은 혁신의 생산자가 아니라 소비자라는 주장 같은 짧은 단상들을 나열합니다. 다른 글에서는 코스트로마 사투리가 러시아 상인들의 은어 '페냐'와 갈리치 어부들의 은어에서 왔다고 풀이하고, '필로니치', '파한', '하바치' 같은 오늘날 쓰이는 말의 유래를 소개합니다. 마지막으로 청년 단체 '몰로다야 가르디야'의 웹 사이트 운영자가 쓴 2007년의 장문 글이 실려 있는데, 이 글은 지역 지부 지도자들의 활동이 형식적이고 성과가 없다고 강하게 질책하며 글의 후반부는 끊겨 있습니다.\n\n통합러시아당 청년 조직 '청년근위대'(МГЕР: Молодая гвардия Единой России) 소속 활동가가 쓰던 블로그로 보입니다.",
    "tags": [
      "게시물"
    ],
    "tags_ai": true,
    "summary_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Неозвученая ранее история: как Лимонов той Весной к Суркову ходил. ВИДЕО | Пикабу",
    "title_lang": "ru",
    "title_tr": {
      "ko": "지금껏 알려지지 않은 이야기: 그해 봄 리모노프는 어떻게 수르코프를 찾아갔나. 영상",
      "en": "A Previously Untold Story: How Limonov Went to See Surkov That Spring. VIDEO"
    },
    "url": "https://pikabu.ru/story/neozvuchenaya_ranee_istoriya_kak_limonov_toy_vesnoy_k_surkovu_khodil_video_7298806",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "수르코프",
      "리모노프"
    ],
    "topics": [
      "surkov",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лимонов рассказал о следе Суркова в Донецке | Украинская правда",
    "title_lang": "ru",
    "title_tr": {
      "ko": "리모노프, 도네츠크에 남은 수르코프의 흔적을 말하다",
      "en": "Limonov Speaks of Surkov’s Trace in Donetsk"
    },
    "url": "https://www-pravda-com-ua.cdn.ampproject.org/v/s/www.pravda.com.ua/rus/news/2015/05/2/7066673/index.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17556020406639&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.pravda.com.ua%2Frus%2Fnews%2F2015%2F05%2F2%2F7066673%2F",
    "date": "2015-05-02",
    "summary": "에두아르트 리모노프가 2015년 5월 2일 페이스북에 올린 글을 우크라이나 프라우다가 전한 기사입니다. 러시아에서 공식 금지된 정당 '다른 러시아'의 창설자 리모노프는, 도네츠크에서 메이데이 행사에 나갔던 민족볼셰비키당원 세 명이 무장대에 72시간 동안 구금됐다고 밝혔습니다. 이후 'DNR' 국가보안부 인원이 당 사무실에 와서 신문 '자프트라' 기자 이고리 보이코프 등 기자 두 명을 구금했고, 리모노프는 다섯 명 모두 72시간씩 잡혀 있다고 말했습니다. 리모노프는 이런 조치가 민족볼셰비키 자원병을 숙청하려는 의도라고 보았으며, 그 배후로 푸틴의 보좌관 블라디슬라프 수르코프를 지목했습니다.",
    "tags": [
      "기사",
      "리모노프",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "limonov",
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Так кто придумал «Наших»? В споре между Достоевским и Лимоновым побеждает Сурков — Новая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "그래서 ‘나시’는 누가 만들어 냈나? 도스토옙스키와 리모노프의 다툼에서 승자는 수르코프",
      "en": "So Who Came Up with “Nashi”? In the Dispute Between Dostoevsky and Limonov, Surkov Wins"
    },
    "url": "https://novayagazeta-ru.cdn.ampproject.org/v/s/novayagazeta.ru/amp/articles/2011/11/12/46743-tak-kto-pridumal-171-nashih-187?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17556020406639&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fnovayagazeta.ru%2Farticles%2F2011%2F11%2F12%2F46743-tak-kto-pridumal-171-nashih-187",
    "date": "2011-11-12",
    "summary": "2011년 11월 노바야 가제타에 실린 이 글은 크렘린 이데올로그 블라디슬라프 수르코프가 친정권 청년 운동 '나시에(우리들)'의 이름과 기획을 누가 처음 만들었는지를 두고 벌어진 논쟁을 다룹니다. 리모노프는 자신이 이 이름을 처음 썼다고 주장했지만, 글쓴이는 '나시에'라는 말이 러시아 사회에서 이미 흔히 쓰였고 도스토옙스키의 소설 『악령』에서 비롯되었다고 짚습니다. 글쓴이는 『악령』의 표트르 베르호벤스키가 조직하려는 '우리 사람들'과 수르코프의 '나시에' 기획을 나란히 놓고, 두 기획 모두 관료화와 동원의 방식으로 흐른 점을 비교합니다. 또한 수르코프와 스타브로긴 같은 인물의 유사성, 그리고 도스토옙스키를 다룬 텔레비전 드라마가 체제 선전의 맥락에서 읽힐 수 있다는 점을 덧붙입니다.",
    "tags": [
      "기사",
      "수르코프",
      "리모노프",
      "도스토옙스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лимонов: Сурков договорился с главарями «ДНР» и «ЛНР» о чистках среди боевиков из РФ • Портал Компромат",
    "title_lang": "ru",
    "title_tr": {
      "ko": "리모노프: 수르코프, ‘도네츠크·루한스크 인민공화국’ 수뇌부와 러시아 출신 전투원 숙청에 합의",
      "en": "Limonov: Surkov Agreed with the Leaders of the “DPR” and “LPR” on Purges Among Militants from Russia"
    },
    "url": "https://m.kompromat1.online/articles/14299-limonov_curkov_dogovorilsja_s_glavarjami_dnr_i_lnr_o_chistkah_sredi_boevikov_iz_rf?utm_referrer=https%3a%2f%2fwww.google.com%2f",
    "date": "2015-05-05",
    "summary": "이 글은 2015년 5월 5일자로 소개된 러시아 매체 「Компромат」의 기사로, 작가이자 정치인 에두아르트 리모노프가 자신의 블로그에 올린 주장을 전합니다. 리모노프는 대통령 보좌관 블라디슬라프 수르코프가 돈바스의 'DNR'과 'LNR' 지도자들과 만나, 러시아에서 온 자원병들을 상대로 숙청을 하기로 합의했다는 정보를 가지고 있다고 주장합니다. 그에 따르면 숙청은 좌파 민족볼셰비키뿐 아니라 우파에도 영향을 줄 수 있습니다. 글은 5월 1일 도네츠크에서 활동가 여러 명이 체포되었고, 민족볼셰비키 사무실에 있던 기자 두 명도 72시간 구금되었다는 내용을 함께 담고 있습니다.",
    "tags": [
      "기사",
      "수르코프",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "limonov",
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "12 подвигов Венедиктова | Кашин",
    "title_lang": "ru",
    "title_tr": {
      "ko": "베네딕토프의 열두 가지 위업",
      "en": "The Twelve Labors of Venediktov"
    },
    "url": "https://kashin.guru/2014/11/14/aavst/",
    "date": "2014-11-14",
    "summary": "이 글은 독립 블로거 올레크 카신(Олег Кашин)이 2014년 11월 자신의 블로그에 올린 글로, 모스크바 라디오 「에호 모스크비」의 편집장 알렉세이 베네딕토프의 행적 열두 가지를 정리한 것입니다. 글은 베네딕토프가 야당에 가까운 자유주의자로 알려져 있으면서도 실제로는 권력에 도움을 준 것으로 의심받아 온 인물이라는 시각에서 쓰였습니다. 2011년 12월 대규모 시위를 볼로트나야 광장으로 옮기는 협상 과정에서 그가 중재자 역할을 했다는 주장, 2011년 올림픽 경기장의 야유 사건을 두고 제기된 해석, 「도시디」 방송 사태와 관련된 의혹, 나발니 인터뷰 등이 사례로 소개됩니다. 다만 이는 주로 소문과 추측, 당사자들의 엇갈린 증언에 기댄 내용이므로 사실로 확정된 것으로 읽어서는 안 됩니다.",
    "tags": [
      "게시물",
      "베네딕토프",
      "카신"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Радиостанция \"Эхо Москвы\" / Спецпроекты / Алексей Венедиктов: Владимир Владимирович, знаете ли Вы?..",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉세이 베네딕토프: 블라디미르 블라디미로비치, 혹시 알고 계십니까?..",
      "en": "Alexei Venediktov: Vladimir Vladimirovich, Do You Know?.."
    },
    "url": "https://web.archive.org/web/20100810023435/http://www.echo.msk.ru/doc/700727-echo.html",
    "date": "2010-08-10",
    "summary": "2010년 여름 모스크바 라디오 '에호 모스크비' 편집장 알렉세이 베네딕토프가 푸틴 총리에게 던진 공개 질문 형식의 특집 글이다. 2010년 러시아 각지의 산불과 정부의 대응에 대해, 한 시민이 인터넷에 올린 거친 비판 글을 그대로 옮기며 그 생각을 전한다. 글쓴이는 시골 마을의 소방 체계가 무너진 현실을 꼬집는다. 소련 시절에 있던 소방 연못과 경종, 소방차가 사라졌고, 전화기는 연결도 안 된 채 설치돼 있으며, 소방관은 보호복과 헬멧뿐이다. 실제로 큰 불이 났을 때 소방차가 다섯 시간 뒤에야 도착해 결국 집 한 채를 잃었다. 글은 예산이 어디로 가는지, 혁신센터 같은 사업보다 기본적인 소방 장비가 먼저라는 주장을 담고 있다. 마지막에는 시 당국에 대한 요구와 함께 정부 관계자들을 향한 분노 섞인 호소가 실려 있다.",
    "tags": [
      "기사",
      "베네딕토프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Агентство «Васи». скандалы/детям до 16 не читать — Новая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘바샤네’ 에이전시. 스캔들 / 16세 미만 열람 금지",
      "en": "The “Vasi” Agency. Scandals / Not to Be Read by Children Under 16"
    },
    "url": "https://novayagazeta.ru/articles/2012/03/20/48898-agentstvo-171-vasi-187",
    "date": "2012-03-20",
    "summary": "러시아 신문 「노바야 가제타」가 2012년 3월 20일에 게재한 기사로, 청년 친정부 단체 '나시(Наши)'와 그 수장 바실리 야케멘코를 둘러싼 스캔들을 다룹니다. 기사는 2011년 가을 모스크바 고급 성매매 알선 업자 갈리나 I.의 전화 도청 기록을 바탕으로, 야케멘코로 알려진 인물이 대통령 행정실 고위 관리에게 여성을 소개하는 과정을 추적합니다. 호텔 '나치오날' 객실 비용과 '나시' 관계자들 사이의 이메일 내용이 함께 거론됩니다. 본문에는 미성년 여성을 소개하려는 대화도 포함되어 있어, 기사 자체가 16세 미만 독자에게 부적절하다는 경고가 붙어 있습니다.",
    "tags": [
      "기사",
      "야케멘코"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "영어",
    "title": "August 19, 2025: White House says Putin-Zelensky meeting plans are ‘underway’ following Trump meetings | CNN",
    "title_lang": "en",
    "title_tr": {
      "ko": "2025년 8월 19일: 백악관, 트럼프 회담 이후 푸틴-젤렌스키 회담 계획이 ‘진행 중’이라고 밝혀",
      "ru": "19 августа 2025 года: Белый дом заявил, что подготовка встречи Путина и Зеленского «уже идёт» после встреч с Трампом"
    },
    "url": "https://edition.cnn.com/world/live-news/trump-ukraine-russia-zelensky-putin-08-19-25#cmeiixnbm000d3b6osmsutuwd",
    "date": "2025-08-19",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "젤렌스키",
      "트럼프"
    ],
    "topics": [
      "war",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Так пишется история: maysuryan — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "역사는 이렇게 쓰인다",
      "en": "This Is How History Is Written"
    },
    "url": "https://maysuryan.livejournal.com/3053672.html",
    "date": "2025-06-13",
    "archive_date": "2026-02-23",
    "summary": "민주연합(DS) 창립 멤버였던 필자가 위키백과의 이 정당 항목에 가짜 정보가 줄마다 박혀 있다고 비판하는 글이다. 그는 DS가 처음부터 자유주의 정당이었던 것이 아니라 마르크스주의자, 트로츠키주의자, 사회민주주의자 등 여러 갈래를 모은 정당이었으며, 자유주의자들이 1991~1993년에 와서 과거를 다시 쓰고 있다고 주장한다. 구체적으로 그리고리안츠는 DS에 가입한 적이 없으므로 창립자가 아니고, 1988년 첫 대회에서 지리놉스키가 중앙집권 구조를 제안했다가 망신당하며 쫓겨났다는 서술도 사실과 다르며 오히려 그는 지도부에 선출되었다고 반박한다. 위키에 적힌 이념 목록과 늑대 상징, 시위 사진 설명도 당시의 DS와 무관하다고 지적하고, 실제 지도부는 노보드보르스카야, 데브랸스카야, 루카쇼프 세 사람이었다고 정리한다. 필자는 이런 식으로 역사가 쓰인다고 씁쓸하게 맺는다.",
    "tags": [
      "게시물",
      "그리고리안츠",
      "지리놉스키",
      "노보드보르스카야",
      "데브랸스카야"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Она была жесткая на митингах. Но в жизни — нежная и ранимая» Интервью Игоря Царькова — одного из самых близких друзей Валерии Новодворской, вместе с которой они основали партию «Демократический союз» — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“집회에서는 거침없었지만 삶에서는 다정하고 여린 사람이었다”: 발레리야 노보드보르스카야와 함께 ‘민주연합’ 당을 세운 절친한 벗 이고리 차르코프 인터뷰",
      "en": "“She Was Tough at Rallies. But in Life She Was Gentle and Vulnerable”: An Interview with Igor Tsarkov, One of Valeria Novodvorskaya’s Closest Friends, with Whom She Founded the Democratic Union Party"
    },
    "url": "https://amp.meduza.io/feature/2023/04/25/ona-byla-zhestkaya-na-mitingah-no-v-zhizni-nezhnaya-i-ranimaya",
    "date": "2023-04-25",
    "summary": "이 글은 메두자가 발행한 인터뷰로, 발레리아 노보드보르스카야의 오랜 친구이자 함께 '민주주의 연합' 당을 세운 물리·천문 교사 이고리 차르코프와 기자 이고리 사드레예프의 대화를 옮긴 것입니다. 두 사람은 1983년 기차 여행 중 만난 뒤 가까워졌고, 노보드보르스카야가 편지에서 드러낸 섬세하고 여린 면모를 이야기합니다. 본문에서는 1980년대 금지 도서 복사·배포, 체포와 수사, 1986년 리플릿 배포로 인한 구속 등 지하 활동의 세부 사항이 자세히 다뤄집니다. 또한 노보드보르스카야가 정신병원 수감 경험과 개혁 시기 정치 상황을 어떻게 받아들였는지도 함께 전합니다.",
    "tags": [
      "기사",
      "노보드보르스카야",
      "차르코프",
      "사드레예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Новодворская и \"Демократический союз\" в Перестройку: ed_glezin — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "페레스트로이카 시기의 노보드보르스카야와 ‘민주연합’",
      "en": "Novodvorskaya and the Democratic Union During Perestroika"
    },
    "url": "https://ed-glezin.livejournal.com/1006006.html",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "노보드보르스카야"
    ],
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Поединок (телепередача) — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「결투」(텔레비전 프로그램)",
      "en": "The Duel (Poyedinok, TV Program)"
    },
    "url": "https://ru.m.wikipedia.org/wiki/%D0%9F%D0%BE%D0%B5%D0%B4%D0%B8%D0%BD%D0%BE%D0%BA_(%D1%82%D0%B5%D0%BB%D0%B5%D0%BF%D0%B5%D1%80%D0%B5%D0%B4%D0%B0%D1%87%D0%B0)",
    "date": "2010-09-05",
    "archive_date": "2023-03-09",
    "summary": "러시아 채널 '로시야-1'에서 2010년부터 2017년까지 방영된 시사 토크쇼 「포에딘노크(Поединок, 결투)」를 소개하는 위키백과 문서입니다. 진행자는 언론인 블라디미르 솔로비요프이며, 서로 반대되는 견해를 가진 두 명의 유명인이 세 라운드에 걸쳐 토론하고 시청자가 전화와 문자로 승자를 投票하는 방식으로 진행되었습니다. 문서에는 방송 규칙과 역대 출연자 방문 횟수, 개인 대결 기록, 최다 득표 기록, 그리고 방송에 대한 비판과 패러디 방송에 관한 내용이 함께 정리되어 있습니다.",
    "tags": [
      "사이트",
      "솔로비요프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Война в Донбассе (2014—2022) — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "돈바스 전쟁 (2014~2022)",
      "en": "War in Donbas (2014–2022)"
    },
    "url": "https://ru.m.wikipedia.org/wiki/%D0%92%D0%BE%D0%B9%D0%BD%D0%B0_%D0%B2_%D0%94%D0%BE%D0%BD%D0%B1%D0%B0%D1%81%D1%81%D0%B5_(2014%E2%80%942022)",
    "date": "2017-05-09",
    "summary": "위키백과의 「돈바스 전쟁(2014–2022)」 문서는 2014년 4월 12일 슬라뱐스크 점령으로 시작된 돈바스 무력 충돌을 다룹니다. 이 분쟁은 우크라이나 도네츠크·루한스크 지역에서 러시아 측이 통제한 무장 세력과 우크라이나 군 사이의 전투로, 2022년 2월 러시아의 전면 침공 이전까지 이어졌다고 설명합니다. 문서는 2014~2021년 사이 약 1만 3천여 명이 사망하고 대규모 난민이 발생했다는 유엔 인권 자료를 인용하며, 러시아가 이를 내전이라 부르며 개입을 부인했다는 점도 짚습니다. 또한 2014년 5월 주민투표 이후 '인민공화국' 선포, 민스크 협정, 2015년 2월 재협정과 이후의 동결된 분쟁 상태, 무력 충돌 과정에서 벌어진 납치·고문 등 인권 침해 보고를 정리합니다.",
    "tags": [
      "사이트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Современные троцкисты – кто они? – Российская коммунистическая рабочая партия (РКРП-КПСС)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "현대의 트로츠키주의자들, 그들은 누구인가?",
      "en": "Modern Trotskyists: Who Are They?"
    },
    "url": "https://xn--j1akbb.xn--p1acf/2020/03/24/%D1%81%D0%BE%D0%B2%D1%80%D0%B5%D0%BC%D0%B5%D0%BD%D0%BD%D1%8B%D0%B5-%D1%82%D1%80%D0%BE%D1%86%D0%BA%D0%B8%D1%81%D1%82%D1%8B-%D0%BA%D1%82%D0%BE-%D0%BE%D0%BD%D0%B8/",
    "date": "2020-03-24",
    "summary": "러시아 공산당(РКРП-КПСС) 이데올로기위원회가 쓴 분석글로, 오늘날 자칭 '트로츠키주의자'들의 정체를 다룬다. 글은 트로츠키주의를 소비에트 시기부터 쓰여 온 욕설처럼 쓰이는 용어로 보면서도, 그것이 실재하는 혁명 사조로서 소부르주아적 경제 기반을 반영한다고 설명한다. 현대 트로츠키주의 집단으로는 국제사회주의 경향 같은 네오트로츠키주의 계열과 프랑스 사례가 예로 들려지고, 이들의 특징으로 트로츠키 인용, 사회주의 성취 부정(소련을 국가자본주의로 규정), 형식 중심의 시위 활동 등이 제시된다.",
    "tags": [
      "기사",
      "트로츠키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Российский объединённый трудовой фронт — Большая российская энциклопедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아 통합노동전선",
      "en": "Russian United Labour Front"
    },
    "url": "https://bigenc.ru/c/rossiiskii-ob-edinionnyi-trudovoi-front-baed44",
    "date": "2023-09-26",
    "archive_date": "2026-03-27",
    "summary": "러시아 위대한 백과사전(Большая российская энциклопедия)에 실린 '러시아 노동 전선(РОТ Фронт)' 항목입니다. 2010년 마르크스-레닌주의 성향의 좌파 급진 정당으로 출범해 2012년 이후 1차 서기 빅토르 튤킨이 이끌었고, 노동자 권리 확대와 사회주의 건설을 목표로 삼았습니다. 정당은 2020년 대법원 판결로 등록이 취소되어 이후 공공단체로 활동했으며, 2022년에는 우크라이나 특별군사작전을 둘러싸고 지도부가 분열했습니다. 지도부 일부는 작전을 지지했고, 다른 일부는 이에 반대하며 조직의 정보 자원과 명칭을 이어받았습니다.",
    "tags": [
      "사이트",
      "튤킨",
      "우달초프"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сволочей на колени! Каких? – Российская коммунистическая рабочая партия (РКРП-КПСС)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "악당들을 무릎 꿇려라! 어떤 악당들을?",
      "en": "Bring the Scoundrels to Their Knees! Which Ones?"
    },
    "url": "https://web.archive.org/web/20210512151831/https://rkrp-rpk.ru/2014/03/03/%D1%81%D0%B2%D0%BE%D0%BB%D0%BE%D1%87%D0%B5%D0%B9-%D0%BD%D0%B0-%D0%BA%D0%BE%D0%BB%D0%B5%D0%BD%D0%B8-%D0%BA%D0%B0%D0%BA%D0%B8%D1%85/",
    "date": "2014-03-03",
    "summary": "러시아공산당(РКРП-КПСС) 중앙위 정치위원회가 2014년 3월 3일 낸 성명으로, 크림과 우크라이나 사태에 대한 입장을 밝히고 있다. 성명은 러시아 연방평의회가 우크라이나 상황을 이유로 군사력 사용을 승인한 데 주목하면서, 이 조치가 겉으로는 시민 보호를 내세우지만 실제로는 제국주의적 이해관계를 감추는 수단일 수 있다고 비판한다. 또한 소련 해체와 민족 간 분쟁의 원인을 자본주의로 돌리고, 고르바초프 등 소련 해체에 관여한 인물들을 책임 있는 인물로 지목한다. 끝으로 성명은 크림과 우크라이나 주민의 자체 조직화와 자결권을 인정하면서도, 외부 세력과 자본 전반을 경계하고 노동자들이 자본주의에 맞서 단결해야 한다고 촉구한다.",
    "tags": [
      "기사",
      "고르바초프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Присоединиться к Антивоенному комитету | Антивоенный комитет России",
    "title_lang": "ru",
    "title_tr": {
      "ko": "반전위원회에 참여하기",
      "en": "Join the Anti-War Committee"
    },
    "url": "https://antiwarcommittee.info/join/",
    "date": "2023-09-01",
    "summary": "이 페이지는 러시아 안티전쟁위원회(АКР)가 민주·반전 단체와 활동가에게 '연계 회원'으로 참여를 권유하는 안내 글입니다. 베를린 선언에 서명했고 투명한 구조와 재정을 갖춘 단체나 인사가 대상이라고 밝힙니다. 연계 회원이 되면 위원회 회원들과 공동 행동을 논의·조율하고, 공동 행사와 주요 이니셔티브를 함께 추진할 수 있다고 설명합니다. 신청은 페이지의 양식을 작성하는 방식이며, 위원회가 5일 안에 연락한다고 적혀 있습니다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Российское левое движение: дела хуже, чем у либералов",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아 좌파 운동: 자유주의자들보다 사정이 나쁘다",
      "en": "The Russian Left: Worse Off Than the Liberals"
    },
    "url": "https://web.archive.org/web/20170806101708/https://www.openrussia.org/notes/711938/",
    "date": "",
    "summary": "",
    "tags": [
      "기사"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Иногда они возвращаются. Госпропаганда взяла на довольствие националистов. «Черную сотню» однажды тоже благословляли российские власти, но это не спасло от революции — Новая Газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "때로 그들은 돌아온다. 국영 선전이 민족주의자들을 거두어들였다. 러시아 당국은 한때 ‘검은 백인대’도 축복했지만 그것이 혁명을 막아 주지는 못했다",
      "en": "Sometimes They Come Back. State Propaganda Has Put Nationalists on Its Payroll. The Russian Authorities Once Blessed the “Black Hundreds” Too, but It Didn’t Save Them from Revolution"
    },
    "url": "https://novayagazeta.ru/amp/articles/2023/06/22/inogda-oni-vozvrashchaiutsia",
    "date": "2023-06-22",
    "summary": "이 글은 노바야 가제타에 실린 기사로, 러시아의 국가 선전이 민족주의 세력을 다시 끌어안고 있다는 문제의식을 다룹니다. 1990년대 러시아 민족주의는 권력에 순응하지 않는 급진적 성격을 띠었고, 군주제·종교·소련에 대한 입장도 집단마다 달랐습니다. 당시 일부 민족주의 단체는 서로 연합하기도 했고, 체제 정치인들도 이들에게 접근하며 우호적인 태도를 보였습니다. 정교회 일부 세력도 이들의 반유대주의 담론에 동조했으며, 2010년대 초에는 반유대주의 문헌이 교회 서점에서 유통되기도 했습니다. 기사는 2014년 크림 병합 이후 민족주의 운동이 되살아나면서 내부가 갈라졌다는 점을 짚으며 글을 시작합니다.",
    "tags": [
      "기사",
      "바르카쇼프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Анатолий Чубайс | Facebook",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아나톨리 추바이스",
      "en": "Anatoly Chubais"
    },
    "url": "https://www.facebook.com/anatoly.chubays/",
    "date": "",
    "summary": "",
    "tags": [
      "사이트",
      "추바이스"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Спасибо моей \"Матросской тишине\" Михаил Ходорковский Александру Проханову о \"своих университетах\": Россия: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "나의 ‘마트로스카야 티시나’(구치소)에 감사한다: 미하일 호도르콥스키가 알렉산드르 프로하노프에게 들려준 ‘나의 대학들’",
      "en": "Thanks to My “Matrosskaya Tishina” Prison: Mikhail Khodorkovsky to Alexander Prokhanov on “His Universities”"
    },
    "url": "https://lenta-ru.cdn.ampproject.org/v/s/lenta.ru/articles/2005/09/10/prison/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17576086944782&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Flenta.ru%2Farticles%2F2005%2F09%2F10%2Fprison%2F",
    "date": "2005-09-10",
    "summary": "2005년 9월 10일 Lenta.ru에 실린 미하일 호도르콥스키와 신문 '자프트라' 편집장 알렉산드르 프로하노프의 인터뷰입니다. 호도르콥스키는 구금 생활을 통해 사색과 독서의 시간을 얻었고, 사람을 알아보게 되었다고 말합니다. 그는 유코스 사건이 정치적 이유보다 회사 자산을 빼앗기 위한 것이었다고 주장하며, 대통령 중심 체제를 대통령·의회 공화제로 바꿔야 한다고 강조합니다. 또한 국가 발전 전략과 국민 동원을 언급하며 '좌파적 전환'의 필요성을 이야기합니다.",
    "tags": [
      "기사",
      "호도르콥스키",
      "프로하노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Привет от Ходорковского Проханову и Белковскому / Культура / Независимая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "호도르콥스키가 프로하노프와 벨콥스키에게 보내는 인사",
      "en": "Greetings from Khodorkovsky to Prokhanov and Belkovsky"
    },
    "url": "https://www.ng.ru/culture/2005-10-14/12_privet.html",
    "date": "2005-10-14",
    "summary": "이 글은 독립신문(NG)에 실린 2005년 10월 14일자 문화면 기사로, 소설 『정치학자』 출간 기념 행사의 분위기를 전합니다. 작가 프로하노프의 신작 낭독회 겸 파티에서는 정치 컨설턴트 벨콥스키를 모델로 한 장면을 설치 퍼포먼스로 연출했고, 행사장에는 푸틴 대통령 명의의 축하 메시지와 호도르콥스키의 옥중 편지가 전달되었습니다. 기사는 행사 중간에 프로하노프가 OMON(특수경찰)을 불렀다고 농담을 던진 일과, 출판사들이 그의 다작을 두고 이야기를 나눈 일 등 가벼운 장면을 함께 묘사합니다. 또한 『정치학자』의 문학적 완성도와 프로하노프의 출판 활동을 짧게 짚으며, 그가 기존 출판사와의 관계를 유지하면서 새 출판사와도 작업을 이어 가고 있다고 전합니다.",
    "tags": [
      "기사",
      "프로하노프",
      "벨콥스키",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "В Санкт-Петербурге создали нового мэра Москвы в миниатюре",
    "title_lang": "ru",
    "title_tr": {
      "ko": "상트페테르부르크에서 모스크바 신임 시장의 미니어처 제작",
      "en": "Moscow’s New Mayor Created in Miniature in St. Petersburg"
    },
    "url": "https://www.mk.ru/photo/gallery/1893-28691.html",
    "date": "2011-03-09",
    "summary": "모스크바 시장 세르게이 소뱌닌의 주석 피규어를 만드는 상트페테르부르크의 미니어처 스튜디오를 소개한 사진 갤러리 글입니다. 글은 대통령이나 시장 같은 최고위 인사가 이곳에서 \"만들어진다\"는 식으로 가볍고 풍자적인 어조로 시작합니다. 스튜디오의 여성 조각가와 화가들이 실제 인물의 비율, 체격, 피부색 같은 세부까지 살펴 작업한다고 전합니다.",
    "tags": [
      "기사",
      "소뱌닌",
      "푸틴",
      "메드베데프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "РУССКИЙ ВИТЯЗЬ - Военно-историческая миниатюра, оловянные солдатики, оловянная миниатюра, Студия Андрея Арсеньева",
    "title_lang": "ru",
    "title_tr": {
      "ko": "루스키 비티아즈(러시아의 기사) – 군사사 미니어처, 주석 병정, 주석 미니어처, 안드레이 아르세니예프 스튜디오",
      "en": "Russky Vityaz (Russian Knight) – Military-Historical Miniatures, Tin Soldiers, Tin Miniatures, Andrey Arsenyev Studio"
    },
    "url": "https://ruvit.ru/",
    "date": "",
    "summary": "러시아 상트페테르부르크의 '루스키 비티아즈(Русский Витязь)' 공방, 곧 안드레이 아르세니예프 스튜디오를 소개하는 웹페이지입니다. 페이지는 오늘날 주석 병정이 장난감을 넘어 예술품으로 수집되고 있으며, 그 제작에는 뛰어난 솜씨와 역사 지식이 함께 필요하다고 설명합니다. 소련 시기에 끊겼던 주석 병정 제작은 페레스트로이카 이후 상트페테르부르크(당시 레닌그라드)에서 되살아났고, 아르세니예프 스튜디오도 그 무렵 시작되었다고 합니다. 이 스튜디오는 미국, 영국, 프랑스의 국제 전시회에서 메달과 최고상을 받았으며, 1998년에는 영국과 프랑스 두 전시회에서 최고상인 Best of Show를 받았다고 적혀 있습니다.",
    "tags": [
      "기사",
      "아르세니예프"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "러시아어",
    "title": "Неизвестный Жириновский. Что он говорил о евреях, Израиле и Холокосте",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알려지지 않은 지리놉스키: 그는 유대인, 이스라엘, 홀로코스트에 대해 무엇을 말했나",
      "en": "The Unknown Zhirinovsky: What He Said About Jews, Israel, and the Holocaust"
    },
    "url": "https://jewlife.ru/neizvestnyj-zhirinovskij-chto-on-govoril-o-evreyah-izraile-i-holokoste/",
    "date": "2022-04-11",
    "archive_date": "2025-02-18",
    "summary": "이 페이지는 유대인 매체 «예브레이스카야 지즌»이 블라디미르 지리놉스키의 별세를 맞아 쓴 추모성 기사입니다. 지리놉스키가 최근 30년 러시아 정치에서 가장 화려하면서도 평가가 엇갈리는 인물이었다고 소개하며, 76세로 수요일에 사망했다고 전합니다. 그는 격정적인 연설로 자주 화제가 되었지만 민족주의자라는 비난과 자신의 유대계 뿌리를 인정하지 않으려 한다는 비판도 자주 받았다고 설명합니다. 2007년에 낸 책 『나의 아버지』에서는 아버지 볼프 이사코비치 에이델시테인이 홀로코스트로 가족을 잃고 전쟁 뒤 이스라엘로 이주하면서 아들과 연락이 끊긴 사연을 다뤘다고 합니다. 기사는 유대인, 이스라엘, 홀로코스트에 관한 지리놉스키의 발언을 모아 대중에게 덜 알려진 모습을 보여 주겠다는 취지로 이어집니다.",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "dead": "keep",
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: Государственный переворот в России стоит 106 миллионов долларов: Россия: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "스타니슬라프 벨콥스키: 러시아에서 쿠데타 비용은 1억 600만 달러",
      "en": "Stanislav Belkovsky: A Coup d’État in Russia Costs 106 Million Dollars"
    },
    "url": "https://web.archive.org/web/20150618154117/https://lenta.ru/russia/2003/12/01/loneliness/",
    "date": "2003-12-01",
    "summary": "이 글은 정치 평론가 스타니슬라프 벨콥스키가 2003년 12월 Lenta.ru에 실린 글로, 러시아에서 올리가르히 엘리트가 2004년 2월에 국가 전복을 시도할 수 있다는 가상의 시나리오를 다룹니다. 글은 여름 푸틴 대통령의 기업 엘리트 압박과 유코스 사건, 호도르콥스키 체포를 배경으로 삼습니다. 시나리오에 따르면 올리가르히 측이 에너지 위기를 조장하고, 돈을 받은 수만 명이 모스크바로 모여 무기한 시위를 벌이며, 푸틴이 사임하고 호도르콥스키가 옹립되는 과정이 그려집니다. 글은 이 작전에 드는 비용을 1억 600만 달러로 추산합니다. 이 글은 벨콥스키의 앞선 글과 연구소 보고서, 그에 대한 글레프 파블롭스키의 반박이 이어진 정치 엘리트 간 권력 다툼의 맥락에서 읽을 수 있습니다.",
    "tags": [
      "기사",
      "벨콥스키",
      "푸틴",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Павловский хочет быть как Белковский // Донос Путину на \"оппозиционную курсу Президента РФ\" группу \"меньшевиков\" Пугачева-Сечина-Иванова - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "벨콥스키처럼 되고 싶은 파블롭스키 // ‘러시아 대통령의 노선에 반대하는’ 푸가초프-세친-이바노프의 ‘멘셰비키’ 그룹을 푸틴에게 밀고",
      "en": "Pavlovsky Wants to Be Like Belkovsky // A Denunciation to Putin of the Pugachev–Sechin–Ivanov “Menshevik” Group, “Opposed to the Course of the President of the Russian Federation”"
    },
    "url": "https://web.archive.org/web/20240519113758/https://www.compromat.ru/page_13552.htm",
    "date": "",
    "summary": "이 글은 2003년 8월 정치 기술자 글레프 파블롭스키가 크렘린 내부에 올린 것으로 알려진 내부 보고서 형식의 문서를, 한 사이트가 공개한 자료다. 글쓴이는 사업가 세르게이 푸가초프, 이고리 세친, 빅토르 이바노프를 중심으로 한 이른바 '그룹'이 대통령 노선과 어긋나는 공세를 펼친다고 주장한다. 그 그룹은 경제 재편과 국가 주도 체제를 밀어붙이며, 약한 대통령 이미지를 내세워 정치 개입과 권력 재편을 시도한다고 서술된다. 글은 이로 인한 권력 분산, 자산 재분배, 사회 분열의 위험을 경고하며, 그 그룹이 대통령을 사실상 인질로 만들 수 있다고 본다. 다만 이 글 자체는 특정 세력을 겨냥한 정치적 주장이므로, 사실 관계는 별도로 확인해야 한다.",
    "tags": [
      "기사",
      "파블롭스키",
      "푸가초프",
      "세친",
      "이바노프",
      "푸틴",
      "벨콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Жириновский нашел в Израиле могилу отца и обрел кузена - РИА Новости, 07.06.2008",
    "title_lang": "ru",
    "title_tr": {
      "ko": "지리놉스키, 이스라엘에서 아버지의 무덤을 찾고 사촌을 만나다",
      "en": "Zhirinovsky Finds His Father’s Grave and Gains a Cousin in Israel"
    },
    "url": "https://ria.ru/20060625/49993086.html",
    "date": "2006-06-25",
    "summary": "이 글은 러시아 국영 통신사 리아 노보스티가 2006년 6월 25일 텔아비브에서 보도한 기사로, 자유민주당(LDPR) 대표이자 국가두마 부의장인 블라디미르 지리놉스키가 이스라엘에서 오랜 수색 끝에 아버지의 묘를 찾았다는 내용을 다룬다. 지리놉스키는 기자회견에서 아버지 볼프 에델시테인이 법률가가 아니라 그르노블 대학을 졸업한 농학자이자 상인이었다고 밝혔다. 아버지는 1907년 우크라이나 코스토폴에서 태어났고, 제2차 세계대전 중 가족 상당수가 나치에게 희생되었으며, 1946년 폴란드를 거쳐 1949년 이스라엘로 이주했다. 이 기사에서 지리놉스키는 처음으로 텔아비브에 사는 사촌 이츠하크 에델시테인을 만났고, 그로부터 아버지에 관한 사진과 문서 120여 장을 받았다고 전한다.",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Жириновский как рупор сионизма | Русская народная линия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "시온주의의 대변자 지리놉스키",
      "en": "Zhirinovsky as a Mouthpiece of Zionism"
    },
    "url": "https://ruskline.ru/opp/2018/iyul/26/zhirinovskij_kak_rupor_sionizma",
    "date": "2018-07-25",
    "summary": "지리놉스키가 2018년 이스라엘에서 한 인터뷰 발언을 다룬 러시아 극우 성향 매체 『루스카야 나로드나야 리니야』의 칼럼입니다. 글쓴이는 지리놉스키가 예루살렘을 이스라엘 수도로 인정하고 러시아가 이스라엘의 영토 확장을 보장해야 한다는 등의 발언을 한 것을 강하게 비판합니다. 또한 지리놉스키가 유대계 혈통이며 크렘린 기획에 따라 움직이는 인물이라는 음모론적 주장을 펼치고 있어, 사실 확인 없이 읽어야 하는 글입니다.",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: \"Цель Путина – Ялта-2\" | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "스타니슬라프 벨콥스키: “푸틴의 목표는 제2의 얄타”",
      "en": "Stanislav Belkovsky: “Putin’s Goal Is Yalta-2”"
    },
    "url": "https://www.svoboda.org/a/27047314.html",
    "date": "2015-06-01",
    "summary": "이 글은 라디오 자유유럽(Радио Свобода) 방송 대담을 옮긴 기록이다. 진행자 미하일 소콜로프가 정치평론가 스타니슬라프 벨콥스키, 우크라이나 의원 타티야나 체르노볼, 그루지야 기자 아카키 미카제와 함께 미하일 사카슈빌리의 오데사 주지사 임명을 두고 이야기를 나눈다. 벨콥스키는 이 임명이 페트로 포로셴코의 정치적 계산, 즉 오데사를 둘러싼 이고리 콜로모이스키와의 대립과 서방 신뢰 회복이라는 의도를 담은 것이라고 분석한다. 미카제는 사카슈빌리가 그루지야에서 권위주의적 통치를 했다고 비판하며 그의 복귀 가능성에 회의적인 입장을 보인다. 반면 체르노볼은 그루지야에서의 경험을 들어 사카슈빌리의 성과를 긍정적으로 평가하고, 벨콥스키는 두 입장의 중간 지점에서 그의 평가를 조심스럽게 정리한다.",
    "tags": [
      "기사",
      "푸틴",
      "벨콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: Игры в Санкт-Путинбурге и Майдан | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "스타니슬라프 벨콥스키: ‘상트푸틴부르크’의 게임과 마이단",
      "en": "Stanislav Belkovsky: Games in “Sankt-Putinburg” and the Maidan"
    },
    "url": "https://www-svoboda-org.cdn.ampproject.org/v/s/www.svoboda.org/amp/25259994.html?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17579239842877&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.svoboda.org%2Fa%2F25259994.html",
    "date": "2014-02-11",
    "summary": "러시아 라디오 자유유럽(Радио Свобода)의 2014년 2월 대담 방송으로, 진행자 미하일 소콜로프가 러시아 야당 내부 분열과 우크라이나 정치 상황을 놓고 정치평론가 스타니슬라프 벨콥스키, 기자 옐레나 파나일로바와 이야기를 나눕니다. 방송은 야당 연합 'RPR-PARNAS'의 공동의장 세 명 가운데 블라디미르 리시코프가 탈당하게 된 경위를 다룹니다. 리시코프는 크렘린과 대화하는 온건 노선을, 나발니와 가까운 강경 노선과 대비시켜 설명합니다. 또한 러시아 정치가 권위주의적 환경 속에서 내부 갈등으로 흩어지는 현상을 짚고, 같은 시기 우크라이나에서 대규모 시위가 이어진 배경을 비교합니다.",
    "tags": [
      "기사",
      "벨콥스키",
      "리시코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: Рычагов давления на Украину у России не осталось | АРГУМЕНТ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "스타니슬라프 벨콥스키: 러시아에는 우크라이나를 압박할 지렛대가 남지 않았다",
      "en": "Stanislav Belkovsky: Russia Has No Levers of Pressure on Ukraine Left"
    },
    "url": "https://argumentua.com/stati/stanislav-belkovskii-rychagov-davleniya-na-ukrainu-u-rossii-ne-ostalos",
    "date": "2014-02-07",
    "archive_date": "2025-08-10",
    "summary": "러시아 정치학자 스타니슬라프 벨콥스키가 2014년 2월 우크라이나 상황에 대해 독일 포털 Ruslife.EU와 한 인터뷰를 옮긴 글이다. 그는 크렘린이 돈으로 우크라이나에 영향력을 행사하려 했지만 이는 야누코비치 측근에게만 도움이 됐고, 오히려 반러 정서를 키웠다고 본다. 또 러시아가 우크라이나 국가기구나 정보기관을 장악하고 있다는 견해는 신화에 가깝다고 주장한다. 야누코비치의 연이은 실책과 권위주의 시도가 실패로 이어졌으며, 그의 몰락은 시간문제라는 것이 글의 핵심 주장이다.",
    "tags": [
      "기사",
      "벨콥스키",
      "야누코비치"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Белковский: Я уехал из России в марте, поскольку статья о фейках про вооруженные силы мне вполне угрожала. Читайте на UKR.NET",
    "title_lang": "ru",
    "title_tr": {
      "ko": "벨콥스키: 내가 3월에 러시아를 떠난 것은 군 관련 가짜뉴스 처벌 조항이 나를 충분히 위협했기 때문이다",
      "en": "Belkovsky: I Left Russia in March Because the Article on Fakes About the Armed Forces Was a Real Threat to Me"
    },
    "url": "https://www.ukr.net/ru/news/details/world/93721486.html",
    "date": "2022-10-17",
    "summary": "",
    "tags": [
      "기사",
      "벨콥스키"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин, Александр | Lenta.RU",
    "title_lang": "ru",
    "title_tr": {
      "ko": "볼로신, 알렉산드르",
      "en": "Voloshin, Alexander"
    },
    "url": "https://lenta.ru/lib/14160884/",
    "date": "",
    "summary": "알렉산드르 볼로신(Александр Волошин)은 1990년대 말 러시아 대통령 행정실에서 경제 문제를 맡았던 관료이자 이후 대형 기업 이사회 의장을 지낸 인물입니다. 1956년 모스크바에서 태어나 교통공학 교육을 받았고, 1990년대 초부터 기업 관련 일에 관여하며 사업가 보리스 베레좁스키와 가깝게 지냈습니다. 1997년 말 행정실에 들어가 1998년 9월 부실장이 되었고, 옐친 대통령에게 경제 상황을 분석한 보고서를 자주 올리며 프리마코프 총리 내각을 비판했습니다. 이 두 사람의 대립은 1999년 초 검찰총장 스쿠라토프 해임 사건을 둘러싼 권력 다툼과도 얽혀 있었다고 이 글은 전합니다. 이후 그는 우랄칼리와 노릴스크 니켈 등 대기업의 이사회 의장을 맡았습니다.",
    "tags": [
      "기사",
      "볼로신",
      "옐친",
      "베레좁스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Почему Израиль стал убежищем для российских миллиардеров – Еврейская община (литваков) Литвы",
    "title_lang": "ru",
    "title_tr": {
      "ko": "이스라엘은 왜 러시아 억만장자들의 피난처가 되었나",
      "en": "Why Israel Became a Haven for Russian Billionaires"
    },
    "url": "https://www.lzb.lt/ru/2022/05/22/%D0%BF%D0%BE%D1%87%D0%B5%D0%BC%D1%83-%D0%B8%D0%B7%D1%80%D0%B0%D0%B8%D0%BB%D1%8C-%D1%81%D1%82%D0%B0%D0%BB-%D1%83%D0%B1%D0%B5%D0%B6%D0%B8%D1%89%D0%B5%D0%BC-%D0%B4%D0%BB%D1%8F-%D1%80%D0%BE%D1%81%D1%81/",
    "date": "2022-05-22",
    "summary": "러시아 출신 억만장자들이 이스라엘 여권을 얻어 두 번째 여권으로 삼는 현상을 다룬 글입니다. 이스라엘의 귀환법은 유대인 혈통을 증명하면 자동으로 입국과 시민권을 주는데, 이를 이용해 부흐만(Bukhman) 형제, 밀네르, 아브라모비치, 프로호로프 같은 인물이 시민권을 얻은 사례가 소개됩니다. 글은 유럽의 '골든 비자' 제도가 줄줄이 폐지되면서 이스라엘 여권의 인기가 높아졌다고 전합니다. 러시아의 우크라이나 침공 이후 이스라엘 변호사 사무소에 문의가 크게 늘었다는 내용도 포함됩니다. 또한 이스라엘에는 제재를 집행하는 자체 법이 없고, 귀환법에 정치적 이유로 신청을 거부하는 조항도 없어서 제재를 피하는 통로가 될 수 있다는 비판이 함께 제기됩니다.",
    "tags": [
      "기사",
      "부흐만",
      "밀네르",
      "아브라모비치",
      "프로호로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Михаил Фридман: «Не так много я встречал людей, которые мне близки в жизни» — НЕМЦОВ МОСТ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "미하일 프리드만: “살면서 마음이 가까운 사람을 그리 많이 만나지 못했다”",
      "en": "Mikhail Fridman: “I Haven’t Met That Many People in Life Who Are Close to Me”"
    },
    "url": "https://nemtsov--most-org.cdn.ampproject.org/v/s/nemtsov-most.org/2018/03/31/mikhail-fridman-i-have-not-met-so-many-people-who-are-close-to-me-in-life/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17581305271198&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fnemtsov-most.org%2F2018%2F03%2F31%2Fmikhail-fridman-i-have-not-met-so-many-people-who-are-close-to-me-in-life%2F",
    "date": "2018-03-31",
    "summary": "이 글은 미하일 피시만 기자가 보리스 넴초프 추모 다큐멘터리를 위해 엮은 회고 인터뷰 모음으로, 넴초프와 가까웠던 미하일 프리드만 등 다섯 명의 이야기를 싣고 있습니다. 넴초프가 1990년대 니즈니노브고로드 주지사를 지내던 시기, 알파캐피털 등이 지역 석유정제 공장과 기업 지분을 사들이며 생긴 갈등이 주요 내용입니다. 프리드만은 주지사를 처음 만났을 때 거만하고 호통치는 태도에 놀랐던 일과, 이후 여러 차례 부딪히며 관계가 바뀐 과정을 떠올립니다. 넴초프가 1997년 부총리로 발탁되기 직전의 분위기도 함께 담겨 있으며, 글 전체는 그를 소탈하고 자유주의적인 정치인으로 기억하려는 시선을 보여 줍니다.",
    "tags": [
      "기사",
      "프리드만",
      "넴초프",
      "피시만"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Молодая Гвардия Единой России — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "통합러시아당 청년근위대",
      "en": "Young Guard of United Russia"
    },
    "url": "https://ru.m.wikipedia.org/wiki/%D0%9C%D0%BE%D0%BB%D0%BE%D0%B4%D0%B0%D1%8F_%D0%93%D0%B2%D0%B0%D1%80%D0%B4%D0%B8%D1%8F_%D0%95%D0%B4%D0%B8%D0%BD%D0%BE%D0%B9_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8",
    "date": "2005-11-17",
    "archive_date": "2025-09-25",
    "summary": "러시아 집권당 '통합러시아'의 청년 조직인 '통합러시아 청년근위대(MGER)'의 위키백과 항목입니다. 2005년 11월 16일 보로네시에서 열린 '청년연합' 4차 대회에서 기존 조직을 해산하고 새로 세워졌으며, 조정위원회와 정치위원회 등 조직 구조와 연방 단위 프로젝트들의 변천을 연도별로 정리합니다. 이 조직이 당의 정치 홍보와 반대 세력 대응에 쓰였다는 평가, 자금·회계 및 여러 논란을 다룹니다.",
    "tags": [
      "사이트",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ъ представил генератор эпитетов по канонам Дмитрия Медведева | Коммерсантъ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「코메르산트」, 드미트리 메드베데프식 수식어 생성기 공개",
      "en": "Kommersant Presents an Epithet Generator in the Style of Dmitry Medvedev"
    },
    "url": "https://www.kommersant.ru/doc/7992199?from=editorial_popup",
    "date": "2025-09-19",
    "summary": "이 페이지는 코메르산트(Коммерсантъ) 매체가 만든 온라인 도구로, 드미트리 메드베데프의 공식 텔레그램 채널 글 600여 편에서 뽑은 단어를 조합해 형용어구(에피테트)를 무작위로 만들어 주는 생성기를 소개합니다. 메드베데프 전 대통령이자 현 안보회의 부의장의 말투를 흉내 내는 용도로 보입니다. 생성기는 자주 쓰는 표현과 드문 표현, 작가 특유의 표현을 함께 담고 있다고 설명합니다. 한 번에 약 1만 2천 가지 조합 중 하나가 나오며, 마음에 들지 않으면 다시 뽑을 수 있습니다. 이 글은 2025년 9월 19일자로 알려져 있습니다.",
    "tags": [
      "사이트",
      "메드베데프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Минфин установил исторический рекорд по объему размещения ОФЗ с постоянным купоном | РБК Инвестиции",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아 재무부, 고정금리 국채(ОФЗ) 발행 규모 사상 최대 기록",
      "en": "Russian Finance Ministry Sets All-Time Record for Placement of Fixed-Coupon OFZ Bonds"
    },
    "url": "https://www.rbc.ru/quote/news/article/68dd2aee9a794764fdb01f22",
    "date": "2025-10-01",
    "summary": "러시아 재무부가 2025년 10월 1일 고정 쿠폰 연방국채(OFZ-PD) 입찰 두 건을 진행해 총 2,316.7억 루블을 조달했다는 RBC 인베스트먼트의 기사입니다. OFZ-PD 26250(2037년 6월 만기) 입찰에서 2,110.7억 루블을 발행해 2015년 이후 고정 쿠폰 국채 입찰 중 역대 최대 규모를 기록했고, 가중평균 수익률은 15.18%였습니다. OFZ-PD 26224(2029년 5월 만기)는 206억 루블이 전량 소화되었으며, 가중평균 수익률은 14.62%였습니다. 재무부는 올해 국채 발행 계획을 4.781조 루블에서 6.981조 루블로 늘리는 수정안을 제시했고, 1~3분기에는 분기별 계획을 모두 초과 달성했다고 전합니다. 기사는 재무부가 연내 변동금리채 발행 가능성을 열어 두고 있으며, 다음 입찰이 10월 8일로 예정되어 있다는 점도 짚습니다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Гражданство Израиля - адвокатская коллегия \"Эли Гервиц\".",
    "title_lang": "ru",
    "title_tr": {
      "ko": "이스라엘 국적 – 변호사 사무소 ‘엘리 게르비츠’",
      "en": "Israeli Citizenship – Eli Gervits Law Office"
    },
    "url": "https://aliya.zakon.co.il/?utm_source=google&utm_medium=cpc&utm_campaign=d&utm_content=730761098784&utm_term=&utm_campaign=%D0%9A%D0%9C%D0%A1%20%D0%B1%D0%B0%D0%BD%D0%BD%D0%B5%D1%80%D1%8B%20%D0%93%D1%80%D0%B0%D0%B6%D0%B4%D0%B0%D0%BD%D1%81%D1%82%D0%B2%D0%BE&utm_source=google&utm_medium=cpc&utm_content=Ad%20group%201&utm_term=&gad_source=2&gad_campaignid=22133021978&gclid=CjwKCAjwi4PHBhA-EiwAnjTHuTTWDXUEtzm_9hIAGXbhEJI6a92x5W4jETcVDUiezN0bU0FDBGF1VBoCnDgQAvD_BwE",
    "date": "",
    "summary": "이스라엘 국적 취득을 돕는 법률 사무소의 러시아어 사이트입니다. 러시아인들이 이스라엘 국적을 얼마나 원하는지 알아보다가 찾은 링크입니다.",
    "tags": [
      "사이트"
    ],
    "topics": [
      "world"
    ]
  },
  {
    "category": "한국어",
    "title": "Maybrook 뉴스 | 공식 사이트",
    "title_lang": "ko",
    "title_tr": {
      "en": "Maybrook News – Official Site",
      "ru": "Новости Maybrook – официальный сайт"
    },
    "url": "https://www.weapons.co.kr/",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Lib.ru : Ходорковский Михаил, Невзлин Леонид. Человек с рублем",
    "title_lang": "ru",
    "title_tr": {
      "ko": "미하일 호도르콥스키, 레오니트 네브즐린 『루블을 가진 인간』",
      "en": "Mikhail Khodorkovsky, Leonid Nevzlin, “The Man with the Ruble”"
    },
    "url": "https://lit.lib.ru/n/newzlin_l_b/text_0010.shtml",
    "date": "2022-01-14",
    "summary": "이 페이지는 1992년에 출간된 책 『사람과 루블(Человек с рублем)』의 서문과 머리말 일부를 옮긴 것으로, 미하일 호도르콥스키와 레오니트 네브즐린이 쓴 글입니다. 저자들은 1917년 혁명 이후 \"무산자의 평등\"을 내세운 체제가 사람들의 부유해질 권리를 막아 나라를 가난에 빠뜨렸다고 주장합니다. 이어서 자신들이 세운 금융기업 메나테프(МЕНАТЕП)의 활동을 소개하며, 부의 추구를 정당한 삶의 목표로 긍정하는 입장을 밝힙니다. 본문에는 소련 시절의 부업 규제에 대한 사례와 1990년 언론 보도 발췌도 함께 실려 있습니다.",
    "tags": [
      "책·논문",
      "호도르콥스키",
      "네브즐린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Олег Дерипаска — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "올레크 데리파스카",
      "en": "Oleg Deripaska"
    },
    "url": "https://neolurk.org/wiki/%D0%9E%D0%BB%D0%B5%D0%B3_%D0%94%D0%B5%D1%80%D0%B8%D0%BF%D0%B0%D1%81%D0%BA%D0%B0",
    "date": "",
    "archive_date": "2026-02-22",
    "summary": "올레크 데리파스카는 러시아의 억만장자 사업가로, 푸틴과 가까운 것으로 알려진 인물입니다. 이 글은 그를 조롱하는 어조로 쓴 위키형 인물 소개입니다. 드즈르진스크 출신이며, 1990년대 소련 해체 후 국영 기업들을 헐값에 사들여 큰 부를 쌓았다고 서술합니다. 또한 정권을 도와 제재를 우회했다는 주장과 함께, 그 자신이 제재 명단에 올랐다고 적고 있습니다. 여러 차례 부패 의혹 수사에 연루되었으며, 한 여성과 관련된 스캔들과 그 과정에서 뇌물이 오갔다는 주장이 나왔다고 전합니다. 다만 이는 이 글 작성자의 서술이므로 사실 여부는 따로 확인이 필요합니다.",
    "tags": [
      "사이트",
      "데리파스카",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "net"
    ]
  },
  {
    "category": "영어",
    "title": "Wikipedia loses challenge against Online Safety Act verification rules",
    "title_lang": "en",
    "title_tr": {
      "ko": "위키백과, 온라인 안전법의 이용자 인증 규정에 맞선 소송에서 패소",
      "ru": "«Википедия» проиграла дело против правил верификации по Закону о безопасности в интернете"
    },
    "url": "https://www.bbc.com/news/articles/cjr11qqvvwlo.amp",
    "date": "2025-08-11",
    "summary": "위키백과를 운영하는 위키미디어 재단이 영국 온라인안전법(Online Safety Act)의 규정에 대해 제기한 소송에서 패소했다는 BBC 기사입니다. 재단은 해당 규정이 \"1등급(Category 1)\" 플랫폼에 적용되면 자원봉사 편집자들의 신원을 확인해야 하게 되어 개인정보와 안전이 위협받는다고 주장했습니다. 법원은 재단의 주장을 받아들이지 않았지만, 위키백과가 규제를 면제받을 여지는 남겨 두었다고 법률 전문가들은 평가합니다. 규제 기관 Ofcom은 판결을 확인하고 관련 안전 규칙의 이행 작업을 계속하겠다고 밝혔습니다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "러시아어",
    "title": "Сергей Кургинян — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠르기냔",
      "en": "Sergey Kurginyan"
    },
    "url": "https://neolurk.org/wiki/%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%9A%D1%83%D1%80%D0%B3%D0%B8%D0%BD%D1%8F%D0%BD",
    "date": "",
    "summary": "",
    "tags": [
      "사이트",
      "쿠르기냔"
    ],
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Люди разных взглядов: dolboeb — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "서로 다른 견해를 가진 사람들",
      "en": "People of Different Views"
    },
    "url": "https://dolboeb.livejournal.com/2249340.html",
    "date": "2011-12-10",
    "archive_date": "2025-12-04",
    "summary": "LiveJournal 블로거 dolboeb이 2011년 12월 정치 논객 막심 셰브첸코가 쓴 해명 글을 조롱하며 비판하는 짧은 게시물이다. 전날 셴데로비치가 폭로한 수르코프와 방송·언론계 인사들의 비공개 회동을 셰브첸코가 사실상 시인했다고 보고, 그의 반박 글을 길게 인용한다. 셰브첸코는 이 모임이 \"공개 대담\"이었고 고보루힌, 라지홉스키, 도렌코, 겔만, 푸시코프, 쿠르기냔, 칸델라키, 야케멘코 등 정치 견해가 다른 사람들이 참석했다고 주장하면서도, 누가 무슨 말을 했는지는 밝히지 않았다. 작성자는 그렇게 열린 대화였다면 참석자 모두가 약속이라도 한 듯 회동 사실을 숨긴 점이 모순이라고 꼬집고, 솔제니친의 「제1원」에서 밀고자를 가려내는 장면에 빗대어 셰브첸코의 태도를 비꼰다. 끝으로 진짜 부끄러워해야 할 사람은 셰브첸코가 아니라 \"에코 모스크바\" 동료 라지홉스키라고 덧붙인다.",
    "tags": [
      "기사",
      "수르코프",
      "셰브첸코",
      "셴데로비치",
      "라지홉스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ежедневный Журнал: Юстас - Алексу",
    "title_lang": "ru",
    "title_tr": {
      "ko": "유스타스가 알렉스에게",
      "en": "Eustace to Alex"
    },
    "url": "https://www.ej.ru/?a=note&id=11566",
    "date": "",
    "summary": "이 글은 러시아 독립 매체 『Ежедневный Журнал』에 실린 블로그 형식의 짧은 칼럼으로, 크렘린 측 정치 기획자 수르코프가 지식인들과 함께 시민 여론 대응책을 논의했다는 소식을 비꼬듯 전합니다. 글쓴이는 익명 소식통을 인용해, 지난 12월 8일 저녁 수르코프가 구 광장(Старая площадь, 대통령 행정실이 있던 곳)에서 쿠르기냔, 셰프추크, 푸시코프, 도렌코, 라지홉스키, 미나예프, 칸델라키 등 여러 정치평론가·방송인을 불러 \"깨어난 시민들\"을 어떻게 다룰지 브레인스토밍을 했다고 주장합니다. 글쓴이는 명단이 아직 불완전하다고 밝히면서도, 시민에게는 이 자문단의 명단을 알 권리가 있다고 말하며 그들의 분석 수준과 사고방식을 조롱합니다. 마지막에는 이 \"컨설팅\"의 결과를 기다리겠다는 말로 끝맺으며, 공개 석상에서의 여론 조작 시도를 풍자하는 것이 글의 핵심입니다.",
    "tags": [
      "기사",
      "수르코프",
      "쿠르기냔",
      "셰프추크",
      "푸시코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кургинян требует с РБК и Дугина 5 млн на тепловизоры для ополченцев | Статьи | Известия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "쿠르기냔, RBC와 두긴에게 민병대용 열화상 장비 값으로 500만 요구",
      "en": "Kurginyan Demands 5 Million from RBC and Dugin for Thermal Imagers for the Militia"
    },
    "url": "https://iz.ru/news/578509",
    "date": "2014-10-27",
    "archive_date": "2024-06-08",
    "summary": "2014년 10월 27일 이즈베스티야 기사로, 정치학자 세르게이 쿠르기냔이 RBC와 알렉산드르 두긴을 상대로 낸 명예훼손 소송을 다룬다. 쿠르기냔은 RBC가 1일 게재한 기사 속 두긴의 발언이 자신의 명예를 훼손했다며 모스크바 사벨롭스키 법원에 500만 루블 배상을 청구했다. 문제가 된 기사는 DNR 외무부 차관 알렉산드르 프로셀코프가 루간스크 인근에서 피살된 사건을 다루며, 두긴의 페이스북 글을 인용해 쿠르기냔을 사건과 연결 지었다. 쿠르기냔은 이를 \"명백한 헛소리\"라고 일축했고, 그는 배상금을 DNR 민병대를 위한 열화상 장비 구입에 쓰겠다고 밝혔다. 두긴은 이 사안에 대한 논평을 거부했고, RBC 역시 논평을 하지 않았다.",
    "tags": [
      "기사",
      "두긴",
      "쿠르기냔",
      "프로셀코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Отыграл как один из лучших, но затем не справился»: в чем заключается феномен Сергея Удальцова - Москвич Mag",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“최고의 선수 중 하나로 뛰었지만 그 뒤에는 감당하지 못했다”: 세르게이 우달초프 현상이란 무엇인가",
      "en": "“He Played as One of the Best, but Then Couldn’t Cope”: What the Sergei Udaltsov Phenomenon Is About"
    },
    "url": "https://moskvichmag.ru/lyudi/otygral-kak-odin-iz-luchshih-no-zatem-ne-spravilsya-v-chem-zaklyuchaetsya-fenomen-sergeya-udaltsova/",
    "date": "2025-03-11",
    "summary": "러시아 매체 「Москвич Mag」가 좌파 정치인 세르게이 우달초프의 정치 행적을 다룬 글이다. 우달초프는 2000년대와 2010년대 모스크바 거리 정치의 주요 인물로, 「좌파 전선」을 이끌었고 2025년 초 기준 1년 넘게 구금 상태에 있다. 글은 그의 가문 배경과 1990년대 「트루도바야 로시야」, 청년 조직 「붉은 청년 선봉대」에서 시작된 정치 이력을 따라간다. 이어서 2012년 시위와 이후의 사법 처리, 공산당과의 관계 변화를 정리하며 거리 정치가 그를 어떻게 바꿨는지 묻는다.",
    "tags": [
      "기사",
      "우달초프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Читать онлайн \"Комсомол имени Летова\" - Кузьмин Василий - RuLit",
    "title_lang": "ru",
    "title_tr": {
      "ko": "바실리 쿠지민 『레토프 명칭 콤소몰』 온라인 읽기",
      "en": "Read Online: “The Letov Komsomol” by Vasily Kuzmin"
    },
    "url": "https://www.rulit.me/books/komsomol-imeni-letova-download-706937.html",
    "date": "",
    "summary": "러시아 청년 정치 활동가 바실리 쿠지민의 회고록 『레토프의 이름을 딴 콤소몰』의 소개 페이지입니다. 2000년대 초반 러시아에서 붉은 깃발 아래 벌어진 거리 정치 활동을 다룹니다. 저자는 '붉은 청년 전위대(AKM)' 활동가로 있던 시절의 경험을 돌아보며 당시 활동을 기록합니다. 책은 오늘날 거리 정치가 사라진 상황을 배경으로, 순진한 낭만주의가 냉소적인 폭력보다 낫다는 저자의 관점을 전합니다.",
    "tags": [
      "책·논문",
      "예고르 레토프",
      "바실리 쿠지민"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто и как делает телеграм-канал «ВЧК-ОГПУ»? - BBC News Русская служба",
    "title_lang": "ru",
    "title_tr": {
      "ko": "텔레그램 채널 ‘ВЧК-ОГПУ’는 누가, 어떻게 만드나?",
      "en": "Who Makes the Telegram Channel “VChK-OGPU,” and How?"
    },
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/articles/cvgpe1n7wpgo.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=From%20%251%24s&aoh=17603579791716&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Farticles%2Fcvgpe1n7wpgo",
    "date": "2025-04-29",
    "summary": "이 글은 BBC 러시아어판이 2025년 4월 29일 전후에 올린 인터뷰로, 익명 텔레그램 채널 「VCHK-OGPU」의 창립자 알렉산드르 시비료프(Швырёв)와 나눈 대화를 담고 있다. 채널은 2025년 4월 7일 삭제되었고, 이후 예비 채널로 글이 올라오고 있다고 전해진다. 인터뷰에서 시비료프는 최근 라트비아에서 겪은 것으로 알려진 이상 증상과 자신에 대한 암살 시도 주장을 언급하지만, 라트비아 보안국은 이를 부인했다. 또한 러시아에서 이른바 '로스발트' 기자로 일하며 받은 압박, 2019년 이후 출국 경위, 그리고 비공개 자료가 기자에게 흘러 들어가는 경로와 '해결사'를 통한 거래 관행에 대해 설명한다. 채널 운영 방식과 자료 출처에 관한 그의 발언은 주장으로서 기록된 것이며, 기사에 나온 여러 사건의 사실 여부는 본문만으로는 확인되지 않는다.",
    "tags": [
      "기사",
      "시비료프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Знаменитые могилы Клещихинского кладбища: как найти могилу Савиновой, Селиванова и участок, где хоронят безродных - 16 августа 2024 | НГС.ру",
    "title_lang": "ru",
    "title_tr": {
      "ko": "클레시하 묘지의 유명한 무덤들: 사비노바와 셀리바노프의 묘, 그리고 무연고자 묘역을 찾는 법",
      "en": "Famous Graves of Kleshchikha Cemetery: How to Find the Graves of Savinova and Selivanov and the Section Where the Unclaimed Are Buried"
    },
    "url": "https://ngs.ru/text/gorod/2024/08/16/73960283/",
    "date": "2024-08-16",
    "summary": "NGS.ru 기자 크세니야 리센코가 노보시비르스크 클레쉬하 공동묘지를 해설사 리디야 코롤료바와 함께 둘러본 기사입니다. 기사는 이 묘지의 엘리트 구역과 배우 예카테리나 사비노바, 음악인 드미트리 셀리바노프, 시인 안드레이 클림뉴크 등 유명인의 묘를 소개합니다. 또한 나무 십자가에서 비석으로 이어지는 러시아 묘지 문화의 변화, 집안 묘역과 납골당, 귀족 묘역의 관습도 설명합니다. 묘지 곳곳의 상징과 장식이 어떤 의미를 가지는지도 함께 다룹니다.",
    "tags": [
      "기사",
      "사비노바",
      "셀리바노프",
      "클림뉴크"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "영어",
    "title": "Nick Land vs. Aleksandr Dugin Debate | 10/6/25 | Paideuma.tv",
    "title_lang": "en",
    "title_tr": {
      "ko": "닉 랜드 대 알렉산드르 두긴 토론 – 2025년 10월 6일",
      "ru": "Дебаты: Ник Ланд против Александра Дугина – 6 октября 2025 года"
    },
    "url": "https://paideuma.tv/en/video/nick-land-vs-aleksandr-dugin-debate-10625",
    "date": "2025-10-06",
    "summary": "",
    "tags": [
      "영상·음악",
      "두긴",
      "닉 랜드"
    ],
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "영어",
    "title": "10 Soviet work hard posters to help you fight procrastination",
    "title_lang": "en",
    "title_tr": {
      "ko": "미루는 버릇을 이기게 해 줄 소련의 근면 포스터 10선",
      "ru": "10 советских плакатов об усердном труде, которые помогут побороть прокрастинацию"
    },
    "url": "https://www.rbth.com/history/329224-soviet-work-hard-posters/amp",
    "date": "2018-10-01",
    "summary": "소련 시기 \"열심히 일하자\"를 외친 포스터 10점을 모아 소개하는 글이다. 주요 문구는 \"열심히 일해서 열심히 번다\", \"일과 공부, 공부와 일\", \"일하지 않는 자는 먹지도 말라\", \"일할 때가 되면 밤에도 밭을 갈아야 할 수도 있다\" 같은 것이다. 포스터들은 노동과 공부, 성취를 강조하며 미루는 습관을 다잡으려는 용도로 소개된다. 글은 월요일을 시작하는 데 동기부여가 필요한 독자를 겨냥해 쓰였다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Russia Equity Market Index, 1995 – 2026 | CEIC Data",
    "title_lang": "en",
    "title_tr": {
      "ko": "러시아 주가지수, 1995~2026",
      "ru": "Индекс российского рынка акций, 1995–2026"
    },
    "url": "https://www.ceicdata.com/en/indicator/russia/equity-market-index",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Украина под Арестовичем. Школа оккультного беспредела",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아레스토비치 치하의 우크라이나: 오컬트 난장판의 학교",
      "en": "Ukraine Under Arestovych: A School of Occult Lawlessness"
    },
    "url": "https://flb.ru/1/4913.html",
    "date": "2023-03-09",
    "summary": "우크라이나 정치인 알렉세이 아레스토비치의 행적과 사상을 비판적으로 다룬 러시아 매체의 글이다. 글은 우크라이나 정치가 신비주의와 오컬트 성향에 물들었다고 주장하며, 그 대표 인물로 아레스토비치를 든다. 그가 운영한 사고 훈련 학교 '아페이론'의 사업 구조, 과거 극우 단체와의 관계, 여러 전기적 의문 등을 문제 삼는다. 다만 글은 러시아 쪽 시각에 치우쳐 있어 인물 평가와 주장은 독자가 따로 검증할 필요가 있다.",
    "tags": [
      "기사",
      "아레스토비치"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "occult"
    ]
  },
  {
    "category": "영어",
    "title": "rogatich Official: Twitter | Linktree",
    "title_lang": "en",
    "title_tr": {
      "ko": "rogatich 공식: 트위터",
      "ru": "rogatich, официальная страница: Твиттер"
    },
    "url": "https://linktr.ee/rogatich",
    "date": "2023-03-08",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "영어",
    "title": "Music | Sierpien Records",
    "title_lang": "en",
    "title_tr": {
      "ko": "음악 – Sierpien Records",
      "ru": "Музыка – Sierpien Records"
    },
    "url": "https://sierpienrecords.bandcamp.com/",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "영어",
    "title": "Russian Sex Slave Saga: The Ballad of Viktor and Olga | Forbes",
    "title_lang": "en",
    "title_tr": {
      "ko": "러시아 성노예 사건: 빅토르와 올가의 발라드",
      "ru": "Сага о русской секс-рабыне: баллада о Викторе и Ольге"
    },
    "url": "https://www.forbes.com/sites/kiriblakeley/2011/07/15/russian-sex-slave-saga-the-ballad-of-viktor-and-olga/",
    "date": "2011-07-15",
    "archive_date": "2026-02-24",
    "summary": "이 글은 포브스의 Kiri Blakeley가 2011년 7월 15일에 쓴 블로그 기사로, 러시아 메슈콥스크의 미용실을 둘러싼 \"성노예 사건\" 소문이 인터넷에서 퍼지는 과정을 짚고 그 사실성을 의심하는 내용입니다. 기사에 따르면 이 이야기는 2009년 4월 러시아 매체 Life.ru에 처음 올라왔고, 2011년 7월 영국 Daily Mail이 다시 보도하면서 확산되었습니다. 글쓴이는 Life.ru가 선정적인 매체라는 점과 원본 기사의 경찰 신고 내용을 확인할 수 없다는 점을 들어 이야기의 진위를 의심합니다. 특히 이번 보도에서 두 사람에게 성(姓)이 새로 붙었지만 2009년 기사에서는 찾을 수 없었고, Daily Mail은 출처에 대한 문의에 답하지 않았다고 지적합니다. 글은 이야기가 사실인지보다 여성의 힘을 말하는 상징처럼 소비되는 현상과, 바이럴 정보와 언론 스캔들을 경계해야 한다는 교훈으로 마무리됩니다.",
    "tags": [
      "기사",
      "블레이클리"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "러시아어",
    "title": "«Мы вечная тупость друг друга». Михаил Елизаров поддерживал «Русскую весну». Но теперь молчит и в новом романе «Юдоль» описывает погружение общества в ад, где никто никого не слышит — Новая газета Европа",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“우리는 서로의 영원한 아둔함이다”: ‘러시아의 봄’을 지지했던 미하일 옐리자로프는 이제 침묵하며, 새 소설 『유돌』에서 아무도 서로를 듣지 않는 지옥으로 빠져드는 사회를 그린다",
      "en": "“We Are Each Other’s Eternal Obtuseness”: Mikhail Elizarov Supported the “Russian Spring.” Now He Is Silent, and His New Novel “Yudol” (Vale) Describes Society’s Descent into a Hell Where No One Hears Anyone"
    },
    "url": "https://novayagazeta.eu/amp/articles/2025/08/10/my-vechnaia-tupost-drug-druga",
    "date": "2025-08-10",
    "summary": "미하일 옐리자로프의 신작 장편 『유달』(Юдоль)에 대한 신문 서평이다. 작가는 2010년대 말부터 러시아의 주요 산문 작가로 꼽혀 왔으며, 2014년에는 돈바스 의용군을 지지했지만 2022년 2월 이후에는 전쟁에 대해 공개적으로 침묵하고 Z 진영과도 거리를 두고 있다. 서평자는 이 작품을 여러 겹으로 짜인 책이라고 평가하며, 마법사들의 모임 장면이 늘어진다는 점을 한계로 짚는다. 소설의 핵심은 사람들이 현실을 어떻게 인식하는지, 그리고 신과 그의 피조물의 관계를 묻는 데 있다. 작품 속 세계는 신도, 의미도, 곁에 있어 줄 사람도 사라진 공허한 세계로 그려진다.",
    "tags": [
      "기사",
      "옐리자로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "7 мест Егора Летова в Омске — Gate 7",
    "title_lang": "ru",
    "title_tr": {
      "ko": "옴스크의 예고르 레토프 명소 일곱 곳",
      "en": "7 Yegor Letov Places in Omsk"
    },
    "url": "https://www.s7.ru/ru/media/blog/mesta-egora-letova/?utm_referrer=https%3A%2F%2Fwww.google.com%2F",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "How the Kremlin thinks: Russia's strategic culture and the war for consciousness — Тексти.org.ua",
    "title_lang": "en",
    "title_tr": {
      "ko": "크렘린은 어떻게 생각하나: 러시아의 전략 문화와 의식을 둘러싼 전쟁",
      "ru": "Как мыслит Кремль: стратегическая культура России и война за сознание"
    },
    "url": "https://texty.org.ua/articles/116975/how-the-kremlin-thinks-russias-strategic-culture-and-the-war-for-consciousness/",
    "date": "2026-03-02",
    "summary": "러시아 전략문화 연구의 흐름을 정리한 우크라이나 매체 Texty.org.ua의 분석 글입니다. 잭 스나이더(1977년 RAND 보고서)에서 시작해 콜린 그레이, 프리츠 에르마트를 거쳐 2010년대 이후의 연구까지, '포위된 요새' 심리와 제국적 사고가 러시아 전략의 바탕이라는 관점을 소개합니다. 글은 2012년 푸틴 복귀 이후 서방의 '현대화' 기대가 무너진 과정을 짚습니다. 경제적 협력이 오히려 권위주의 체제를 강화했다는 카네기 연구자들의 분석과, 러시아 전략이 지리와 역사에 뿌리를 둔 고정된 틀이라는 CNA 보고서의 주장을 다룹니다. 마지막으로 사회학자 코스탄틴 가제의 분석을 인용해, 우크라이나 전쟁이 체제 내부의 정당성을 유지하기 위한 상시적 위기 구조라고 설명합니다.",
    "tags": [
      "기사",
      "잭 스나이더",
      "콜린 그레이",
      "에르마트",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Мой Мескалитовый Трип» / Рассказы / Виктор Пелевин :: сайт творчества",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「나의 메스칼리토 트립」 / 단편 / 빅토르 펠레빈",
      "en": "“My Mescalito Trip” / Stories / Victor Pelevin"
    },
    "url": "https://pelevin.nov.ru/rass/pe-mesc/1.html",
    "date": "",
    "summary": "빅토르 펠레빈이 카를로스 카스타네다의 작품을 두고 쓴 짧은 에세이 「나의 메스칼리토 트립」입니다. 글쓴이는 소련 시절 카스타네다의 책이 '사미즈다트'(비공식 복사본)로 퍼졌던 현상을 되짚으며, 그 책이 다큐멘터리처럼 읽히고 특별한 지위를 얻었던 이유를 분석합니다. 그는 메스칼린 선인장을 직접 구해 먹어 보았지만 뚜렷한 효과는 없었고, 그 무렵 공교롭게도 페레스트로이카가 시작되었다는 일화를 들려줍니다. 끝에서는 카스타네다의 형이상학에 대한 회의에도 불구하고 그의 책이 '영혼'을 지녔기에 여전히 좋아한다고 고백합니다.",
    "tags": [
      "책·논문",
      "펠레빈",
      "카스타네다"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Виктор Пелевин — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "빅토르 펠레빈",
      "en": "Victor Pelevin"
    },
    "url": "https://neolurk.org/wiki/%D0%92%D0%B8%D0%BA%D1%82%D0%BE%D1%80_%D0%9F%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%BD",
    "date": "",
    "archive_date": "2026-03-12",
    "summary": "빅토르 펠레빈은 1962년생으로 알려진 러시아 작가로, 불교 철학과 소비문화·정치를 비꼬는 포스트소비에트 현실을 함께 다룬 작품으로 알려져 있다. 1996년 『차파예프와 공허』 이후 가장 유명한 현대 러시아 작가 중 하나가 되었고, 본인은 공개 석상에 거의 나서지 않는 은둔적 태도로 유명하다. 이 페이지는 그의 생애와 이미지, 온라인 커뮤니티에서의 평판, 작품 유포와 저작권을 둘러싼 일화들을 모은 위키 항목이다. 특히 작품이 인터넷에서 삭제되었다가 복원된 일, 그가 자신의 작품 속에 인터넷 밈과 은어를 넣은 점 등이 함께 소개되어 있다.",
    "tags": [
      "사이트",
      "펠레빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post",
      "net"
    ]
  },
  {
    "category": "영어",
    "title": "Remilia Is 60 Years Behind",
    "title_lang": "en",
    "title_tr": {
      "ko": "레밀리아는 60년 뒤처져 있다",
      "ru": "Remilia отстаёт на 60 лет"
    },
    "url": "https://remilia-60.pages.dev/",
    "date": "",
    "summary": "이 글은 Remilia Corporation 위키의 '사상과 개념' 항목을 원천 자료와 대조해 검토한 분석문이다. 위키가 내세우는 약 스무 개의 철학적 틀(네트워크 영성, 포스트 저작권, KALI/ACC 등)은 실제로 대부분 이전 시대 텍스트를 이름만 바꿔 재구성한 것이라고 주장한다. 예컨대 '네트워크 영성'은 테야르 드 샤르댕의 사상에, '포스트 저작권'은 바르트의 '저자의 죽음'에 기대고 있다고 본다. 필자는 KALI/ACC만이 서양 기술 결정론과 힌두 순환 우주론을 결합한 실질적 종합이지만 아직 충분히 전개되지 않았다고 평가한다. 다만 이 집단이 가상자산 기반의 자생적 예술 공동체를 운영해 온 조직적 성취는 인정할 만하다는 점도 짚고 있다.",
    "tags": [
      "기사",
      "테야르 드 샤르댕",
      "바르트",
      "샬럿 팡",
      "커티스 야빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "영어",
    "title": "Debunking the Milady Maker Allegations - by Milady Truther",
    "title_lang": "en",
    "title_tr": {
      "ko": "밀라디 메이커를 둘러싼 의혹 반박 – 글쓴이 Milady Truther",
      "ru": "Опровержение обвинений в адрес Milady Maker – автор Milady Truther"
    },
    "url": "https://miladytruth.substack.com/p/milady",
    "date": "2022-11-17",
    "summary": "밀라디 메이커(Milady Maker) NFT 프로젝트를 둘러싼 2022년 5월의 비방 글에 대한 반박문이다. 샬럿 팡(Charlotte Fang)과 팀이 과거 'Miya' 프로젝트와 관련해 받은 극우 성향, 혐오, 그루밍, 자살 조장 등의 의혹이 근거 없고 악의적이었다는 입장을 밝힌다. Miya는 공격적 풍자와 퍼포먼스 아트로 이해되었고 공동 집필된 작품이었으며, 커뮤니티에서는 공공연한 비밀이었다고 주장한다. 그룹챗 'Hot Pot'에 대한 그루밍 의혹도 피해자가 한 명도 특정되지 않았고, 거론된 여성들은 모두 성인이며 오히려 의혹을 부인했다고 설명한다. 글쓴이는 의혹을 제기한 측이 경쟁 프로젝트와 금전적 이해관계가 있었다고 지적하며, 의혹이 대부분 철회되었다고 덧붙인다.",
    "tags": [
      "기사",
      "샬럿 팡"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "영어",
    "title": "What Remilia Believes In: A New Net Art Manifesto | Charlotte Fang",
    "title_lang": "en",
    "title_tr": {
      "ko": "레밀리아는 무엇을 믿나: 새로운 넷아트 선언 – 샬럿 팡",
      "ru": "Во что верит Remilia: новый манифест нет-арта – Шарлотта Фанг"
    },
    "url": "https://paragraph.com/@charlemagnefang/what-remilia-believes-in-a-new-net-art-manifesto",
    "date": "2022-04-20",
    "summary": "이 글은 샬럿 팡(Charlotte Fang)이 2022년 4월에 쓴 글로, 익명 넷아트 집단 레밀리아(Remilia)의 신조를 선언문 형식으로 밝힙니다. 레밀리아는 가명으로 활동하는 급진적 넷아트 창작자들의 모임이자 그룹챗 자체가 스튜디오인 일종의 사이버 야쿠자 같은 조직으로 소개되며, 2021년 1월에 공식 출범해 새로운 넷아트의 물결을 알리고 새로운 인터넷을 만드는 것을 목표로 삼습니다. 이들이 내세우는 믿음은 탈저작성, '포스팅이 곧 새로운 예술'이라는 생각, 풍요의 마인드셋, 화이트필(낙관과 사랑을 택하는 태도), 네트워크 영성의 다섯 가지입니다. 예술은 개인이 아니라 네트워크 또는 신에게서 나오므로 저작권과 출처 표기는 작품의 자유로운 확산을 막는 짐이며, 표절도 하나의 실천이라고 주장합니다. 특히 현실 미술계의 희소성과 경쟁 문화를 거부하고, 아름다움과 덕, 진실을 추구하며 선한 카르마를 쌓는 삶을 강조합니다.",
    "tags": [
      "게시물",
      "샬럿 팡"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Президент России - гражданам школьного возраста",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아 대통령이 학령기 시민들에게",
      "en": "From the President of Russia to Citizens of School Age"
    },
    "url": "http://kids.kremlin.ru/russia/timeout/",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Валерия Новодворская: Боже мой, вы хотите спросить, не лесбиянка ли я?!",
    "title_lang": "ru",
    "title_tr": {
      "ko": "발레리야 노보드보르스카야: 세상에, 내가 레즈비언이 아니냐고 묻고 싶은 거죠?!",
      "en": "Valeria Novodvorskaya: My God, You Want to Ask Whether I’m a Lesbian?!"
    },
    "url": "https://ursa-tm.ru/forum/index.php?/topic/497910-valeriya-novodvorskaya-bozhe-moy-vy-hotite-sprosit-ne-lesbiyanka-li-ya/",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "노보드보르스카야"
    ],
    "topics": [
      "polnow",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Новодворская раскрыла журналу Playboy секрет своей девственности | podrobnosti.ua",
    "title_lang": "ru",
    "title_tr": {
      "ko": "노보드보르스카야, 「플레이보이」에 자신의 처녀성에 얽힌 비밀을 밝히다",
      "en": "Novodvorskaya Reveals the Secret of Her Virginity to Playboy"
    },
    "url": "https://podrobnosti.ua/259987-novodvorskaja-raskryla-zhurnalu-playboy-sekret-svoej-devstvennosti.html",
    "date": "2005-11-09",
    "summary": "노보드보르스카야가 플레이보이 11월호와 한 인터뷰를 정리한 기사입니다. 그는 자신의 인기를 달가워하지 않으며, 솔제니친처럼 명성에 빠지면 사람다움을 잃는다고 말합니다. 소련 시절 정신병원 강제 수용과 교도소 경험, 옐친 시절의 정치 상황, 푸틴 체제에 대한 비판적인 생각을 밝힙니다. 또한 솝차크·크세니야 솝차크에 대한 평가, 패션과 올림픽 마스코트에 대한 의견, 자신의 독신 생활에 대해서도 솔직하게 이야기합니다.",
    "tags": [
      "기사",
      "노보드보르스카야",
      "솔제니친",
      "솝차크"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Валерия Новодворская в Советском Союзе двухпартийную систему учредила.: ed_glezin — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "발레리야 노보드보르스카야는 소련에서 어떻게 양당제를 세웠나",
      "en": "How Valeria Novodvorskaya Established a Two-Party System in the Soviet Union"
    },
    "url": "https://ed-glezin.livejournal.com/1004303.html",
    "date": "2018-05-06",
    "archive_date": "2025-01-23",
    "summary": "이 글은 1988년 5월 소련에서 최초의 야당인 민주연합(Демократический Союз)이 세워지던 과정을 당사자들의 회고로 전하는 블로그 게시물입니다. 원래 민주주의와 휴머니즘을 주제로 한 비공개 세미나에서 출발했고, 1988년 5월 7~9일 열린 창당 대회는 당국을 긴장시킬 만큼 큰 사건이었습니다. 발언자들은 당시 참가자가 100명 가까이 됐지만 실제 입당은 50명 정도였고, 집 주변을 KGB 요원과 군 버스가 둘러쌌던 분위기를 전합니다. 글 후반부는 1988년 3월 연이은 집회와 구금, 그리고 발나즈(Валерия Новодворская)가 쓴 창당 강령의 내용, 즉 의회제와 다당제 도입, 사유재산과 시장경제, 발트 3국 점령 인정, 사형제 폐지 등을 소개합니다.",
    "tags": [
      "기사",
      "노보드보르스카야"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Первое азиатское \"Евровидение\" пройдет в ноябре в Бангкоке | dw.com",
    "title_lang": "ru",
    "title_tr": {
      "ko": "첫 아시아판 ‘유로비전’, 11월 방콕에서 열린다",
      "en": "First Asian “Eurovision” to Be Held in Bangkok in November"
    },
    "url": "https://www.dw.com/ru/pervoe-aziatskoe-evrovidenie-projdet-v-noabre-v-bangkoke/a-76601381",
    "date": "2026-03-31",
    "summary": "유럽방송연맹(EBU)이 2026년 11월 14일 방콕에서 첫 아시아 판 '유로비전'을 연다고 발표했다는 기사다. 한국, 태국, 필리핀, 베트남, 말레이시아, 캄보디아, 라오스, 방글라데시, 네팔, 부탄이 참가 신청을 냈으며, 국가별 참가자는 앞으로 몇 달 안에 국내 예선으로 정해진다. 러시아는 참가 국가 목록에 없다. 2022년 우크라이나 침공을 이유로 유로비전에서 배제된 상태다. 이에 대해 러시아의 참가를 요구하는 온라인 청원이 Change.org에 올라왔고, 작성 시점에 8명이 서명했다. 한편 70주년 기념 유로비전 2026은 5월 빈에서 열리며, 35개국이 출전한다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true
  },
  {
    "category": "러시아어",
    "title": "Роман Неумоев: «В мире есть царь»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "로만 네우모예프: “세상에는 차르가 있다”",
      "en": "Roman Neumoev: “There Is a Tsar in the World”"
    },
    "url": "https://zavtra.ru/blogs/2007-03-0771",
    "date": "",
    "summary": "로만 네우모예프 인터뷰로 보입니다. 이 글은 러시아 록 그룹 '생존 지침(Инструкция по выживанию)'의 리더인 그가 프스코프-페체르스키 수도원 근처에 살며 신앙과 음악의 관계를 이야기하는 대담입니다. 그는 록 음악이 젊은이들이 일상에서 벗어나 종교적 탐색을 시작하는 계기가 될 수 있다고 말하며, 록 음악과 교회의 관계를 짚습니다. 또 시베리아 펑크 세대의 동료들과 레토프의 시를 회고하고, 록 대신 차분한 음악을 듣는다고 밝힙니다. 대담 말미에는 관객층과 음악 선택에 대한 생각이 이어집니다.",
    "tags": [
      "기사",
      "네우모예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Неумоев о Летове (выдержка из книги): ru_grob — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "네우모예프가 말하는 레토프 (책 발췌)",
      "en": "Neumoev on Letov (Book Excerpt)"
    },
    "url": "https://ru-grob.livejournal.com/49968.html",
    "date": "2005-03-15",
    "archive_date": "2024-12-22",
    "summary": "이 글은 록 음악가 네우모예프(Неумоев)가 쓴 책의 한 대목을 옮겨 둔 블로그 게시물로, 그가 음악가 예고르 레토프와 나눈 대화와 인상을 다룹니다. 레토프는 자신과 같은 사람들을 '비인간(нелюди)'이라 부르며, 그가 말하는 철학은 실존주의에 가깝습니다. 인간은 주어진 본질이 아니라 스스로 만들어 가는 존재이고, 그래서 아무도 자신을 해칠 수 없으며 모든 책임은 개인에게 있다는 생각입니다. 글쓴이는 이 관점이 신이 없다면 모든 것이 허용된다는 고독과 불안으로 이어진다고 비판하면서, 죽음 앞에서 비로소 자기 존재를 깨닫는다는 하이데거식 해석과 함께 자신이 그 생각에서 벗어난 과정을 돌아봅니다.",
    "tags": [
      "게시물",
      "네우모예프",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "«У меня кишка тонка пройти путь, какой прошел Летов» — автор «Значит, ураган» Максим Семеляк - Москвич Mag",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“나는 레토프가 걸은 길을 걸을 배짱이 없다”: 『그러니, 허리케인』의 저자 막심 세멜랴크",
      "en": "“I Don’t Have the Guts to Walk the Path Letov Walked”: Maxim Semelyak, Author of “So, It’s a Hurricane”"
    },
    "url": "https://moskvichmag.ru/lyudi/u-menya-kishka-tonka-projti-put-kakoj-proshel-letov-avtor-znachit-uragan-maksim-semelyak/",
    "date": "2021-06-21",
    "summary": "러시아 음악 평론가 막심 세멜랴크가 쓴 책 『Значит, ураган(그러니 허리케인이다)』와, 그가 이고리 슐린스키와 나눈 인터뷰를 담은 글입니다. 세멜랴크는 록 평전이라기보다 짧은 에세이 형식으로 '그라잔스카야 오보로나'의 리더 예고르 레토프에 대해 썼고, 레토프가 지금 세대에게도 여전히 강한 감정을 불러일으키는 이유를 이야기합니다. 인터뷰에서는 레토프의 급진성과 진정성, 그의 '러시아 돌파(Русский прорыв)' 같은 민족주의적 움직임과의 관계, 그리고 세멜랴크 자신이 레토프에게 느낀 개인적 공감이 주로 다뤄집니다. 또한 레토프가 살아 있었다면 어떤 삶을 살았을지에 대한 추측도 오갑니다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "막심 세멜랴크",
      "이고리 슐린스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Летов, Липницкий, Сапрыкин и Троицкий обсудят творчество Сергея Курёхина",
    "title_lang": "ru",
    "title_tr": {
      "ko": "레토프, 리프니츠키, 사프리킨, 트로이츠키, 세르게이 쿠료힌의 작품을 논한다",
      "en": "Letov, Lipnitsky, Saprykin and Troitsky to Discuss the Work of Sergey Kuryokhin"
    },
    "url": "http://www.lookatme.ru/flow/posts/music-radar/128471-letov-lipnitskiy-saprykin-i-troitskiy-obsudyat-tvorchestvo-sergeya-kuryohina",
    "date": "2011-07-07",
    "archive_date": "2020-10-25",
    "summary": "레토프, 리프니츠키, 사프리킨, 트로이츠키가 故 세르게이 쿠료힌 탄생·사망 기념 원탁 토론을 연다는 2011년 7월 행사 안내 페이지입니다. 토론은 7월 9일 모스크바의 음반 매장 '돔 쿨투리(Дом Культуры)'에서 열리며, 쿠료힌 사후 15주년을 기념하여 그의 '포프-메하니카(Поп-механика)' 프로젝트와 '러시아 록의 광기 어린 기계학'을 주제로 합니다. 참여자는 색소폰 연주자 세르게이 레토프, 음악 평론가 아르테미 트로이츠키, 밴드 '즈부키 무' 출신 알렉산드르 리프니츠키, 포털 Slon.ru 편집장 유리 사프리킨이며, 알렉산드르 쿠시니르가 사회를 봅니다. 토론에서는 쿠료힌의 알려지지 않은 전기적 사실, 현대 음악과 아방가르드에 미친 영향 등을 다루고, BBC 다큐멘터리 「동지들」 등 관련 영상 일부도 상영됩니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "세르게이 레토프",
      "리프니츠키",
      "사프리킨",
      "트로이츠키"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ельцин-центр — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "옐친 센터",
      "en": "The Yeltsin Center"
    },
    "url": "https://neolurk.org/wiki/%D0%95%D0%BB%D1%8C%D1%86%D0%B8%D0%BD-%D1%86%D0%B5%D0%BD%D1%82%D1%80",
    "date": "",
    "archive_date": "2026-03-21",
    "summary": "예카테린부르크에 있는 '옐친 센터(Ельцин-центр)'를 다룬 Neolurk 위키 문서입니다. 옐친 전 대통령을 기리는 공식 교육 센터로, 2008년 건설이 시작되어 2015년 개관했으며 자유주의 성향의 도시 이미지를 상징하는 장소로 소개됩니다. 이 센터를 두고 민족주의자는 옐친을 러시아 해체자로 보고 외세 통제의 상징으로 여기며, 자유주의자는 민주주의의 표지로 봅니다. 센터는 대통령 행정실이 직접 관리하고 기부금으로 운영되며, 2022년 우크라이나 침공을 비판하는 글이 사이트에 올라왔다가 삭제되었고 2023년에는 외국 대리인 지정을 위한 검사가 있었다고 전합니다. 문서는 전시가 1990년대를 지나치게 미화한다는 비판도 함께 다룹니다.",
    "tags": [
      "사이트",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "net"
    ]
  },
  {
    "category": "한국어",
    "title": "www.dcc.mil.kr",
    "title_lang": "",
    "url": "https://www.dcc.mil.kr/dssckr/151/subview.do",
    "date": "",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Анатолий Чубайс / PhotoXPress",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아나톨리 추바이스",
      "en": "Anatoly Chubais"
    },
    "url": "https://www.photoxpress.ru/news_info.asp?news_id=5377266",
    "date": "",
    "summary": "",
    "tags": [
      "사이트",
      "추바이스"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дискурс — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "담론(디스쿠르스)",
      "en": "Discourse"
    },
    "url": "https://neolurk.org/wiki/%D0%94%D0%B8%D1%81%D0%BA%D1%83%D1%80%D1%81",
    "date": "",
    "archive_date": "2026-07-20",
    "summary": "디스쿠르스(дискурс)는 철학과 언어학에서 여러 뜻으로 쓰이는 개념으로, 처음에는 직관과 대비되는 논리적·순차적 사고를 가리켰고, 포스트모더니즘에서는 텍스트가 담고 있는 모든 맥락을 뜻하게 되었습니다. 말하는 내용뿐 아니라 누가, 누구에게, 어떤 상황에서 말하는지, 참여자의 관점과 사회문화적 배경까지 포함하는 개념이라고 설명합니다. 이 글은 특정 집단이 반복해 쓰는 용어와 말투를 디스쿠르스라고 부르는 용법도 짚으며, 이는 사실상 은어나 슬랭에 가깝다고 비꼽니다. 언어학에서는 텍스트 뒤에 있는 작성자의 세계관과 상황을 분석하는 디스쿠르스 분석의 의미로 쓰인다고 정리합니다. 또한 인터넷 커뮤니티의 용어 사용, 프로그래밍의 비유, 소설 속 설정 등 여러 시각에서의 농담 섞인 해설을 함께 싣고 있습니다.",
    "tags": [
      "사이트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЕРЖ — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "ЕРЖ(‘예브레이스키예 라소비예 지디’의 약자, 유대인을 비하하는 인터넷 은어)",
      "en": "YeRZh (Short for “Yevreyskiye Rasovye Zhidy,” an Antisemitic Internet Slur)"
    },
    "url": "https://neolurk.org/wiki/%D0%95%D0%A0%D0%96",
    "date": "",
    "archive_date": "2026-09-03",
    "summary": "이 페이지는 러시아어 위키 '네오루르크'(Neolurk)에 있는 '에르츠(ЕРЖ)' 항목으로, 인터넷 밈인 '에르(ЕРЖ)'라는 유대인 비하 용어를 설명합니다. 이 용어는 2000년대 초 라이브저널에서 활동한 사용자 미츠골(Mithgol)이 만들어 퍼뜨렸고, 이후 여러 사이트로 확산되었습니다. 본문은 이 용어를 '유대인 인종'이라는 왜곡된 틀로 다루면서, 유대인의 기원과 역사, 민족 정체성에 관한 여러 주장을 우스꽝스럽고 조롱하는 어조로 늘어놓습니다. 다만 이 글 자체가 혐오 표현을 담고 있어 실제 역사나 학술 내용으로 읽기는 어렵고, 해당 용어가 러시아에서 증오 선동 조항과 관련해 문제가 되었다는 맥락도 함께 언급합니다.",
    "tags": [
      "사이트",
      "미츠골"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "영어",
    "title": "Derrida's Elsewhere (1999) - IMDb",
    "title_lang": "en",
    "title_tr": {
      "ko": "데리다의 다른 곳 (1999)",
      "ru": "Деррида: в другом месте (1999)"
    },
    "url": "https://www.imdb.com/title/tt0356496/",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악",
      "데리다"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЧСВ — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "ЧСВ(자기 중요감)",
      "en": "ChSV (Sense of Self-Importance)"
    },
    "url": "https://neolurk.org/wiki/%D0%A7%D0%A1%D0%92",
    "date": "",
    "archive_date": "2026-04-13",
    "summary": "네오루르크(Неолурк)에 실린 'ЧСВ(чувство собственной важности, 자기 중요감)' 항목으로, 루르크모어 문체의 속어 위키 문서입니다. 이 말이 카를로스 카스타네다의 책에서 나와 인터넷 밈이 되었고, 본질적으로는 교만이자 과대한 자기 과시라고 설명합니다. 인터넷과 위키 프로젝트가 퍼지면서 가짜 약력이나 자기 홍보로 자신을 부풀리는 사람이 늘었다고 보며, 부잣집 자식, 여성, 유명인(미하일코프, 트럼프, 티마티 등)의 사례를 들어 풍자적으로 늘어놓습니다. 증상과 진단 항목에서는 나르시시즘, 과시적 행동, 자기 역할과 재능의 과장을 주요 특징으로 꼽고, 말기 증상을 ФГМ이라 부릅니다. 성경과 마르쿠스 아우렐리우스 풍의 인용문을 군데군데 끼워 넣어 교만을 경계하는 훈계조도 곁들이고, 마지막에는 이 말을 단순한 유명세나 공개적 활동과 혼동하지 말라고 구분합니다.",
    "tags": [
      "사이트",
      "카스타네다"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Россия как тестовый полигон — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "시험장으로서의 러시아",
      "en": "Russia as a Testing Ground"
    },
    "url": "https://neolurk.org/wiki/%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F_%D0%BA%D0%B0%D0%BA_%D1%82%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D1%8B%D0%B9_%D0%BF%D0%BE%D0%BB%D0%B8%D0%B3%D0%BE%D0%BD",
    "date": "",
    "archive_date": "2026-06-04",
    "summary": "러시아를 세계 권력이 새로운 봉건주의를 시험하는 실험장으로 보는 음모론을 정리한 위키 항목이다. 코로나19 시기 서방에서 민주주의와 자유가 축소되는 모습이 러시아 후기 푸틴 체제와 닮았다는 관찰에서 출발해, 러시아가 서방과 실제로는 한편이라는 주장으로 이어진다. 본문에는 CIA와 MI-6가 프리고진 제거를 승인했다는 식의 근거 없는 주장과, 중국과 러시아를 두고 역사를 되풀이하는 식의 비유가 담겨 있다. 항목 전체가 검증되지 않은 추측과 조롱조의 어조로 쓰여 있어 사실로 읽기는 어렵다.",
    "tags": [
      "사이트",
      "푸틴",
      "프리고진"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сталин — дворф — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "스탈린은 드워프",
      "en": "Stalin Is a Dwarf"
    },
    "url": "https://neolurk.org/wiki/%D0%A1%D1%82%D0%B0%D0%BB%D0%B8%D0%BD_%E2%80%94_%D0%B4%D0%B2%D0%BE%D1%80%D1%84",
    "date": "",
    "archive_date": "2025-12-04",
    "summary": "네오루르크(Неолурк)의 이 항목은 스탈린이 사실은 드워프, 즉 키 작은 지하 종족이라는 농담 섞인 인터넷 음모론을 다룬 글입니다. 이 설가는 2016년 6월 9일 마르크 라바예프가 소셜 네트워크 VK에 올린 관찰에서 시작되어 여러 인터넷 사이트로 퍼지며 꽤 인기를 얻었다고 설명합니다. 근거로는 스탈린이 키가 작고 얼굴에 수염이 풍성했다는 점, 산악 지대 출신이며 전기 정보가 많지 않다는 점, 가명이 드워프가 자랑스러워하는 '강철'에서 나왔다는 점, 그리고 집권기에 중공업과 야금업이 크게 발전했다는 점을 듭니다. 반론으로는 드워프의 존재 자체가 공식적으로 확인된 바 없고, 가까이서 스탈린을 만난 사람들도 그를 평범한 인간으로 보았으며, 공산주의자 드워프가 있었다는 이야기도 전혀 없다는 점을 제시합니다. 역사가들은 이 이론을 진지하게 다루지 않는다고 밝히고 있어, 전체적으로 패러디 성격의 인터넷 밈 항목입니다.",
    "tags": [
      "사이트",
      "스탈린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Шаманы, ведьмы и колдуны Кремля — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크렘린의 샤먼, 마녀, 주술사들",
      "en": "Shamans, Witches and Sorcerers of the Kremlin"
    },
    "url": "https://neolurk.org/wiki/%D0%A8%D0%B0%D0%BC%D0%B0%D0%BD%D1%8B,_%D0%B2%D0%B5%D0%B4%D1%8C%D0%BC%D1%8B_%D0%B8_%D0%BA%D0%BE%D0%BB%D0%B4%D1%83%D0%BD%D1%8B_%D0%9A%D1%80%D0%B5%D0%BC%D0%BB%D1%8F",
    "date": "",
    "archive_date": "2025-12-05",
    "summary": "크렘린 주변의 샤먼, 마녀, 점성술사에 관한 음모론을 모은 Neolurk 위키 항목입니다. 러시아 최고위층이 각종 초능력자나 점술가의 예언에 따라 정책을 정한다는 주장을 다루며, 니콜라이 2세나 스탈린처럼 미신을 믿었던 과거 지도자들의 사례를 근거로 들어 그럴듯하다는 식으로 설명합니다. 항목은 2019년 한 마녀 단체가 푸틴 대통령의 지지를 위해 의식을 열었다는 일과, 안가르스크에서 샤먼들이 낙타 다섯 마리를 태웠다는 일을 예로 듭니다. 또 옐친 시절 게오르기 로고진 장군이 점성술로 일정과 수술 날짜를 정했다는 이야기도 소개합니다. 다만 이 내용은 위키 특성상 풍자와 과장이 섞여 있으므로 사실로 받아들이기보다 음모론 모음으로 보는 편이 적절합니다.",
    "tags": [
      "사이트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Карлос Кастанеда — Неолурк, народный Lurkmore",
    "title_lang": "ru",
    "title_tr": {
      "ko": "카를로스 카스타네다",
      "en": "Carlos Castaneda"
    },
    "url": "https://neolurk.org/wiki/%D0%9A%D0%B0%D1%80%D0%BB%D0%BE%D1%81_%D0%9A%D0%B0%D1%81%D1%82%D0%B0%D0%BD%D0%B5%D0%B4%D0%B0",
    "date": "",
    "archive_date": "2026-02-17",
    "summary": "카를로스 카스타네다는 1960년대부터 돈 환 마투스라는 멕시코 인디오 주술사에게 배웠다는 내용으로 여러 권의 책을 낸 작가다. 이 페이지는 그를 다루는 위키형 항목으로, 그의 출생과 사망 정보가 여러 가지로 적혀 있고 책 내용과 저자의 행적이 서로 모순된다는 점을 농담조로 짚는다. 주요 책들은 '돈 환의 가르침'부터 '활동하는 무한의 측면'까지 이어지며, 초기에는 환각 식물 체험기처럼 읽혔고 후기에는 꿈 수련과 전사의 길을 다뤘다. 핵심 가르침은 개인의 이야기를 지우고 자기중요감을 버려 '불타는 내면'에 이르는 것으로 소개되어 있다.",
    "tags": [
      "사이트",
      "카스타네다"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Левада-Центр : Электоральные президентские рейтинги в апреле 2026 года (по данным открытого вопроса)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "레바다 센터: 2026년 4월 대통령 후보 지지율 (개방형 질문 기준)",
      "en": "Levada Center: Presidential Electoral Ratings in April 2026 (Based on an Open-Ended Question)"
    },
    "url": "https://www.levada.ru/2026/05/05/elektoralnye-prezidentskie-rejtingi-v-aprele-2026-goda-po-dannym-otkrytogo-voprosa/",
    "date": "2026-05-05",
    "summary": "레바다 센터가 2026년 4월 조사를 바탕으로 발표한 대통령 선거 지지율 보고서로, 후보 이름을 따로 제시하지 않고 응답자가 직접 말하게 한 개방형 질문 결과를 다룹니다. 다음 일요일에 대선이 열린다면 응답자의 49%가 푸틴에게 투표하겠다고 답했고, 주가노프와 미슈스틴은 각각 약 1%였습니다. 다반코프, 라브로프, 벨로우소프, 슬루츠키, 미로노프, 메드베데프, 본다렌코, 그루디닌은 모두 1% 미만이었습니다. 푸틴의 지지율은 대선 직전인 2024년 2월에 68%로 가장 높았습니다. 푸틴 지지는 55세 이상(57%), 텔레비전(57%)과 MAX 메신저 채널(59%)을 정보원으로 쓰는 층, 나라가 옳은 방향으로 간다고 보는 층(68%)에서 높았습니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "(Не)управляемый — фанфик по фэндому «Oxxxymiron», «Слава КПСС» | Книга Фанфиков",
    "title_lang": "ru",
    "title_tr": {
      "ko": "통제 (불)가능 – ‘Oxxxymiron’, ‘슬라바 KPSS’ 팬덤 팬픽",
      "en": "(Un)controllable – Fan Fiction in the “Oxxxymiron” and “Slava KPSS” Fandoms"
    },
    "url": "https://ficbook.net/readfic/019bfd8e-13d4-7c79-ac43-c4949ff0ca9f#part_content",
    "date": "",
    "summary": "이 글은 러시아 래퍼 옥시미론(Oxxxymiron)과 슬라바 KPSS를 등장인물로 한 팬픽션으로, 10개 파트, 약 13,000단어 분량입니다. 줄거리는 옛 라이벌이었던 두 사람이 우연히 다시 만나는 데서 시작합니다. 술과 약물이 오가는 바에서 시작된 만남이 두 사람의 관계를 뒤흔들고, 이야기는 그 감정의 변화를 따라갑니다. 소개글에는 \"슬라바가 바에 갔다가 미론의 입맞춤에 빠져든다\"는 내용이 적혀 있습니다.",
    "tags": [
      "게시물",
      "옥시미론",
      "슬라바 KPSS"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Максим Суханов/Слава Кпсс - Виктор Пелевин. «Kgbt+ (Кгбт+)». Часть 3 №948610711 | Скачать mp3 бесплатно, слушать онлайн музыку - SkySound7.com",
    "title_lang": "ru",
    "title_tr": {
      "ko": "막심 수하노프/슬라바 KPSS – 빅토르 펠레빈 『KGBT+』 3부 – mp3 무료 다운로드, 온라인 듣기",
      "en": "Maxim Sukhanov/Slava KPSS – Victor Pelevin, “KGBT+,” Part 3 – Free MP3 Download, Listen Online"
    },
    "url": "https://xn------5cdbbanc8cvajigdsr0axdfha7a4c.skysound7.com/t/111561535860163946863-%D0%BC%D0%B0%D0%BA%D1%81%D0%B8%D0%BC-%D1%81%D1%83%D1%85%D0%B0%D0%BD%D0%BE%D0%B2-%D1%81%D0%BB%D0%B0%D0%B2%D0%B0-%D0%BA%D0%BF%D1%81%D1%81-%D0%B2%D0%B8%D0%BA%D1%82%D0%BE%D1%80-%D0%BF%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%BD-kgbt-%D0%BA%D0%B3%D0%B1%D1%82-%D1%87%D0%B0%D1%81%D1%82%D1%8C-3/",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악",
      "펠레빈",
      "슬라바 KPSS",
      "막심 수하노프"
    ],
    "dead": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "KGBT+ (КГБТ+) (с разделением на главы) - Виктор Олегович Пелевин » Читать книги онлайн полностью бесплатно и без регистрации",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『KGBT+』 (장별 구분) – 빅토르 올레고비치 펠레빈",
      "en": "“KGBT+” (Divided into Chapters) – Victor Olegovich Pelevin"
    },
    "url": "https://kniga-online.com/books/proza/russkaja-klassicheskaja-proza/304706-kgbt-kgbt-s-razdeleniem-na-glavy-viktor-olegovich.html",
    "date": "",
    "summary": "이 페이지는 빅토르 펠레빈의 장편 『KGBT+』(КГБТ+)를 온라인으로 읽을 수 있게 한 전자도서관 페이지다. 본문 소개에 따르면 책은 '바보 같은 소설'이라 할 만한 풍자적 자기계발서 형식으로, 가상의 아티스트 '브이빅치크(KGBT+)'가 쓴 성공 지침을 다룬다. 이어서 실린 '띠 집' 대목은 주인공이 일본 사원 가문에서 자라 선불교 수행을 거쳐 회의적 시선을 키워 가는 과정을 회상하는 내용이다. 주인공은 '무(無)' 공안을 두고 전통과 형식주의를 비판하며, 그 과정에서 자신이 인형 제작에 재능이 있었다는 이야기도 전한다.",
    "tags": [
      "책·논문",
      "펠레빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Виктор Пелевин - Диалектика Переходного Периода Из Ниоткуда В Никуда » Читать книги онлайн полностью бесплатно и без регистрации",
    "title_lang": "ru",
    "title_tr": {
      "ko": "빅토르 펠레빈 『과도기의 변증법: 무에서 무로』",
      "en": "Victor Pelevin, “The Dialectics of a Transition Period from Nowhere to Nowhere”"
    },
    "url": "https://kniga-online.com/books/proza/sovremennaja-proza/124758-viktor-pelevin-dialektika-perehodnogo-perioda-iz.html",
    "date": "",
    "summary": "본문은 빅토르 펠레빈의 소설 『과도기의 변증법: 무에서 무로』를 온라인에서 읽을 수 있다고 소개하는 도서 사이트 페이지입니다. 다만 실제 소설 내용은 담겨 있지 않고, 제목, 출판 정보(ISBN·연도 미기재), 등록일, 조회수, 연령 제한 안내, 그리고 \"권리자 요청으로 본문이 차단되었다\"는 문구만 보입니다. 따라서 이 페이지는 작품의 줄거리나 주제를 알려 주지 않으며, 무단 게재된 전자책 열람 사이트로 보는 것이 맞습니다. 아카이브에 남긴다면 작품 정보를 확인하는 목적으로만 참고하고, 본문 내용을 요약할 수 있는 자료는 아닙니다.",
    "tags": [
      "책·논문",
      "펠레빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Охота на покемонов из будущего / Главная тема / Независимая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "미래에서 온 포켓몬 사냥",
      "en": "Hunting Pokémon from the Future"
    },
    "url": "https://www.ng.ru/subject/2022-10-12/9_1147_book.html",
    "date": "2022-10-12",
    "summary": "펠레빈의 신작 소설 『KGBT+』를 다룬 『독립신문』(NG) 서평입니다. 글쓴이는 이 책을 KGB와 LGBT를 겹쳐 놓은 제목부터 현실 비판적 풍자로 읽고, 작가가 매년 같은 메시지인 \"정신 차려라\"를 되풀이한다고 봅니다. 작품은 『TRANSHUMANISM INC.』의 세계를 잇는 미래 디스토피아로, 뇌를 '병'에 옮겨 영생하는 엘리트와 그 밑에서 일하는 생체 로봇 사회를 그립니다. 서평은 이 책이 창작과 처세에 관한 날카로운 잠언을 담고 있으며, 펠레빈은 여전히 러시아 최고의 현대 산문 작가 중 하나라고 평가합니다.",
    "tags": [
      "기사",
      "펠레빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "그외",
    "title": "1080_30_29.77_Mar122025_1824x1026.mp4 - Google Drive",
    "title_lang": "",
    "url": "https://drive.google.com/file/d/1-1t77pAhJ_0-BdKBKGF4CwvwJN_BOZd_/view?%20usp=drivesdk",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "George Soros’s Negative Interactions with the Jewish World | Begin-Sadat Center for Strategic Studies",
    "title_lang": "en",
    "title_tr": {
      "ko": "조지 소로스와 유대인 세계의 부정적 관계",
      "ru": "Негативные отношения Джорджа Сороса с еврейским миром"
    },
    "url": "https://besacenter.org/george-soros-jewish-world/",
    "date": "2020-10-26",
    "summary": "이 글은 이스라엘 베긴-사다트 전략연구센터(BESA)의 연구원 만프레드 게르스텐펠트가 2020년 10월 26일에 발표한 보고서 형식의 글입니다. 글은 유대계 억만장자 조지 소로스의 활동 중 유대인과 이스라엘에 해를 끼친 발언과 행동, 그리고 소로스 본인을 겨냥한 반유대주의적 공격을 나누어 살핍니다. 소로스가 2003년 뉴욕 유대계 기금 모임에서 유럽의 반유대주의 부활을 부시 행정부와 샤론 정부의 정책 탓으로 돌렸던 발언, 그리고 이에 대한 ADL 등 유대계 단체의 강한 비판이 주요 내용입니다. 또한 소로스 재단의 여러 나라 내정 개입, 1992년 영국 파운드화 투기, 브렉시트 반대 활동 등에 대한 비판과, 헝가리 오르반 총리 등이 그를 유대인이라는 이유로 악마화하는 현상도 다룹니다.",
    "tags": [
      "기사",
      "소로스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "О Жене Дебрянской | Евгений ГОЛОВИН",
    "title_lang": "ru",
    "title_tr": {
      "ko": "제냐 데브랸스카야에 대하여",
      "en": "About Zhenya Debryanskaya"
    },
    "url": "https://golovinfond.ru/content/o-zhene-debryanskoy",
    "date": "2011-12-21",
    "summary": "이 글은 예브게니 골로빈이 2011년 12월 21일에 쓴 산문으로, 여성 '제냐 데브랸스카야'라는 인물을 관찰하며 쓴 짧은 에세이입니다. 글쓴이는 모스크바 트베르스카야 거리의 낡은 건물에 모인 젊은 지식인들 사이에서 그녀를 처음 보고, 그녀가 실제로 자유로운지 아니면 주변 분위기에 맞춘 태도인지 고민합니다. 여성 심리에 관한 책은 많지만 남성 심리에 관한 글은 드물다는 생각도 함께 풀어 놓습니다. 글 끝부분에서는 그녀와 자신의 생활 방식이 아주 다르다는 점을 짚으며, 랭보와 베를렌의 관계를 다룬 영화를 보다가 떠올린 랭보의 구절로 마무리합니다.",
    "tags": [
      "기사",
      "데브랸스카야",
      "골로빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "queer",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "ГрОб-Хроники | Летовский семинар — Егор Летов и политическое, или об идеологических миксерах",
    "title_lang": "ru",
    "title_tr": {
      "ko": "레토프 세미나 – 예고르 레토프와 정치적인 것, 혹은 이념의 믹서에 대하여",
      "en": "The Letov Seminar – Yegor Letov and the Political, or On Ideological Mixers"
    },
    "url": "https://grob-hroniki.org/article/2014/art_2014-xx-xxd.html",
    "date": "",
    "summary": "이 글은 펑크 밴드 '그라즈단스카야 오보로나'의 리더 예고르 레토프의 작품과 정치의 관계를 다룬 2014년 세미나 발표문입니다. 필자는 레토프를 특정 이념의 틀에 가두는 대신, 카를 슈미트(적과 친구의 구분), 자크 랑시에르(치안과 정치), 그리고 상징적 투쟁이라는 세 관점에서 그의 세계를 읽습니다. 레토프의 군사적 이미지와 '승리로서의 패배'라는 정서가 이 관점들로 어떻게 설명되는지 검토합니다. 또한 레토프가 참여했던 민족볼셰비키당(NBP)의 자기희생적 성격과 1990년대 사회 분위기를 연결해, 그의 활동이 물리적 폭력보다 상징적 실천에 가까웠다고 봅니다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "카를 슈미트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Философия воды Евгения Головина | Евгений ГОЛОВИН",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예브게니 골로빈의 물의 철학",
      "en": "Yevgeny Golovin’s Philosophy of Water"
    },
    "url": "https://golovinfond.ru/content/about/filosofiya-vody-evgeniya-golovina",
    "date": "2014-08-26",
    "summary": "이 글은 러시아 철학자 예브게니 골로빈(Евгений Головин)의 사상을 다룬 글로, 그의 저작과 강의를 바탕으로 한 철학적 해석입니다. 골로빈은 신플라톤주의를 자신의 내면적 좌표계로 삼았고, 세계를 상위의 이데아가 물질에 깃드는 질서로 보았습니다. 글쓴이는 그가 남긴 글이 체계적인 학설이라기보다 단편적이고 도발적인 형태라는 점을 짚으며, 이를 선종의 공안이나 플로티노스의 가르침을 정리한 포르피리오스에 견줍니다. 핵심은 현대 세계가 원리에서 벗어난 '거짓된 세계'이며, 제멋대로 날뛰는 원소들을 질서 짓고 집단에 묻힌 사람을 깨워 독립된 개인으로 세우는 일이 그의 철학의 과제라는 것입니다.",
    "tags": [
      "기사",
      "골로빈"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пересмешник, придумавший новую русскую литературу. Каким был Дмитрий Александрович Пригов - Сноб",
    "title_lang": "ru",
    "title_tr": {
      "ko": "새로운 러시아 문학을 고안한 흉내쟁이: 드미트리 알렉산드로비치 프리고프는 어떤 사람이었나",
      "en": "The Mockingbird Who Invented a New Russian Literature: What Dmitri Alexandrovich Prigov Was Like"
    },
    "url": "https://snob.ru/amp/3094940/",
    "date": "2024-07-17",
    "summary": "이 글은 스노브(Snob)에 실린 드미트리 프리고프(Дмитрий Пригов) 특집 인터뷰로, 시인 세르게이 레토프와 발레리 슈빈스키가 그의 삶과 문학을 이야기합니다. 레토프는 프리고프와 25년 가까이 함께 무대에 섰던 경험을 바탕으로, 그가 주변 사람들을 세심하게 대하고 자기 작품과 세상을 짐짓 조롱하듯 대했다고 회상합니다. 두 사람은 프리고프가 오베리우(ОБЭРИУ)의 부조리한 시학을 이어받으면서도, 이를 소비에트 공식 문화와 이데올로기를 비트는 개념주의 방식으로 발전시켰다고 설명합니다. 또 그의 아이러니 뒤에는 고독과 시간에 대한 공포가 있으며, 오늘날 그의 작품이 예전만큼 읽히기 어려운 이유와 러시아 시에 남긴 영향도 함께 논합니다.",
    "tags": [
      "기사",
      "프리고프",
      "세르게이 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов близок к Правой Вере, но до Богосаможертвоприношения пока не дотянул 1: skurlatov — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "에두아르트 리모노프는 ‘올바른 신앙’에 가깝지만 아직 ‘신의 자기희생’에는 이르지 못했다 1",
      "en": "Eduard Limonov Is Close to the Right Faith but Has Not Yet Reached Divine Self-Sacrifice 1"
    },
    "url": "https://skurlatov.livejournal.com/1973377.html",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프"
    ],
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Обломки детства, или как Копрофил сбросил пижаму – Telegraph",
    "title_lang": "ru",
    "title_tr": {
      "ko": "유년의 파편들, 혹은 코프로필은 어떻게 파자마를 벗어 던졌나",
      "en": "Shards of Childhood, or How Koprofil Threw Off the Pajamas"
    },
    "url": "https://telegra.ph/Oblomki-detstva-ili-kak-Koprofil-sbrosil-pizhamu-05-22",
    "date": "2024-05-22",
    "summary": "이 글은 러시아 펑크 밴드 Pyjama Party가 '얀타르니 코프로필'이라는 이름으로 바꾸고 마지막 공연을 준비하던 시기를 회고한 개인 블로그 글입니다. 2009년 무렵 멤버들이 학업과 생활 변화로 흩어지면서 밴드가 위기를 맞았고, 해체를 앞두고 소비에트 펑크의 선구자 안드레이 파노프 추모 공연을 기획했다는 경위가 적혀 있습니다. 공연 이름은 원로 펑크 밴드 '추도-유도'의 디마 쿠로퍄트니코프가 새 이름을 요구하면서 정해졌다고 합니다. 글은 공연 준비와 당일 무대의 분위기, 다른 출연 밴드들의 모습을 생생하게 묘사하며 끝맺습니다.",
    "tags": [
      "게시물"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Эти забавные люди», или как нас запретили на радио – Telegraph",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘이 우스운 사람들’, 혹은 우리가 라디오에서 금지된 사연",
      "en": "“These Funny People,” or How We Were Banned from the Radio"
    },
    "url": "https://telegra.ph/EHti-zabavnye-lyudi-ili-kak-nas-zapretili-na-radio-05-20",
    "date": "2024-05-20",
    "summary": "2009년 무렵, 학창 시절 밴드 Pyjama Party로 처음 진짜 스튜디오에서 녹음했던 일을 회상하는 글이다. 모스크바대 저널리즘학부 부설 라디오의 '젊은 재능' 프로그램에 초대받아, 연습실 Wild Sound에서 5곡을 녹음해 갔고 이 EP에 「이 우스운 사람들」이라는 이름을 붙였다. 연습실의 한 고참에게 조롱당하고 베이스가 고장 나 허둥대는 소동 끝에 녹음을 마쳤으며, 수록곡 「나는 글을 읽을 줄 모른다」의 가사도 소개한다. 인터뷰 방송은 호평을 받았지만, 응원하러 온 전 보컬 타마라와 친구가 술에 취해 대학 건물 바닥에 토하는 바람에 학교 측이 방송을 취소하고 녹음까지 지워 버린다. 이렇게 방송이 무산되면서 저자가 말하는 '러시아 언더그라운드의 부활'도 또 한 번 미뤄졌다는 유머러스한 결말로 끝난다.",
    "tags": [
      "게시물"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Башлачёвский Текст в жизни и творчестве Янки Дягилевой – тема научной статьи по языкознанию и литературоведению читайте бесплатно текст научно-исследовательской работы в электронной библиотеке КиберЛенинка",
    "title_lang": "ru",
    "title_tr": {
      "ko": "얀카 댜길레바의 삶과 작품 속 ‘바실라초프 텍스트’",
      "en": "The “Bashlachev Text” in the Life and Work of Yanka Dyagileva"
    },
    "url": "https://cyberleninka.ru/article/n/bashlachyovskiy-tekst-v-zhizni-i-tvorchestve-yanki-dyagilevoy",
    "date": "",
    "summary": "",
    "tags": [
      "책·논문",
      "얀카 댜길레바",
      "바실라초프"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин против Путина. Бывший будущий президент | Александр Дугин | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『푸틴 대 푸틴. 전직 미래 대통령』 – 알렉산드르 두긴",
      "en": "“Putin vs. Putin: The Former Future President” – Alexander Dugin"
    },
    "url": "https://loveread.ec/read_book.php?id=44158",
    "date": "",
    "summary": "이 글은 러시아 철학자 알렉산드르 두긴이 푸틴 집권 초기인 2000년대 초반의 푸틴을 평가한 글을 모은 책의 한 부분이다. 두긴은 2001년 인터뷰에서 푸틴을 \"현재 시기의 이상적인 통치자\"로 부르며 전폭적인 지지를 밝혔던 자신의 입장을 되짚는다. 글은 당시 푸틴을 두고 자유주의자들은 소련 국가보안위원회(KGB) 출신이라며 반대했고, 민족주의 진영은 그를 옐친 시대의 인물로 보며 신중하게 평가했다는 여러 목소리를 소개한다. 두긴은 푸틴이 서방 편향의 흐름에 맞서 유라시아주의적 방향으로 나아갈 수 있는 인물이라고 보았고, 그의 정체를 '열린 미지수'라고 규정한다.",
    "tags": [
      "책·논문",
      "두긴",
      "푸틴",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЛавДжони | Videos & Movies on Vimeo",
    "title_lang": "ru",
    "title_tr": {
      "ko": "라브조니(ЛавДжони)",
      "en": "LavDzhoni"
    },
    "url": "https://vimeo.com/185243289?turnstile=1.qS2sZR7ikUjGVa4IbLpRXmAzBA9WmldBRfG6WZ1FWaDlRwFZ8wp3ISYgrAMYUFRziLSmyohZOzMZV3P15s8C0lL4hjJT6Plmmt5xCW_uu8-bFeOlcGrlHiA4Aa9ai-nOQ_gMQG07qfewRGoFVP04AxNQj8uwE9jhf0kuxswX1N0giIXbZytrcdH9QLjRcrcmoezFQWLqMe2UNjbRihCiOIxeREeVXCvL263dA0QY2Q1ygNJXtS4crwwEEEIPWvxlqJURBMPfgcgpa22dw-YpYGSUGLNjFdBSRZkBJeS3ZWn7qcjWh7tJEJg1AqdGs0VopAMkLvFwt-8XqKE5dAGCb0Dgwoa2xlUvxXjovaUxsxyQ07iTGcPleEIqbDdZztOmxQkGaCl5R5Qf6hgyLG2uAvQnKKJEuvxQkWqP0skfbyNiIMLcuXQdxNL4jCzg_BvtPhJDiiKLYANUQROGIVOWkIl-RSA1opN7qCk5LoMTsePivQ2Hx_UVIyuBL-WWz7gawGuYJTfSrsHNUayXh-Svy8CzHycvKn9XO3HrJ8GRIZjgAKpw5YEF-1Sef3I1hwyyYN2I36PhziHkQSXtBhOCYa8uuJP__4KzHXVC3QthEXpJPNk9pcrq7eTLWv2YG4dx.4BNIVFQ7JFo1ShNT2-sXQg.b3e6677247f8e93c46c819734e7f39947a57bfba9f9ed7c3c5c250d59294beb8",
    "date": "2025-02-17",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "영어",
    "title": "2007 Munich speech of Vladimir Putin - Wikipedia",
    "title_lang": "en",
    "title_tr": {
      "ko": "블라디미르 푸틴의 2007년 뮌헨 연설",
      "ru": "Мюнхенская речь Владимира Путина 2007 года"
    },
    "url": "https://en.wikipedia.org/wiki/2007_Munich_speech_of_Vladimir_Putin",
    "date": "2017-03-04",
    "archive_date": "2026-12-13",
    "summary": "2007년 2월 10일 뮌헨 안보회의에서 푸틴 러시아 대통령이 한 연설에 관한 위키백과 문서입니다. 연설의 핵심은 미국 중심의 단극 세계질서 비판, NATO의 동쪽 확장 반대, 미국의 유럽 미사일 방어 계획 비판이었습니다. 푸틴은 러시아가 서방의 하위 파트너 역할을 받아들이지 않겠다는 입장을 분명히 했고, 이 연설은 이후 러시아 외교의 방향 전환을 알린 계기로 평가됩니다. 문서는 연설의 배경, 연설 내용, 이후 이어진 질의응답 세션까지 정리하고 있습니다.",
    "tags": [
      "사이트",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "В Европарламенте предложили запретить российскую песню «Сигма бой» — RTVI",
    "title_lang": "ru",
    "title_tr": {
      "ko": "유럽의회에서 러시아 노래 「시그마 보이」를 금지하자는 제안이 나왔다",
      "en": "Ban on Russian Song “Sigma Boy” Proposed in the European Parliament"
    },
    "url": "https://www.rtvi.com/news/v-evroparlamente-predlozhili-zapretit-rossijskuyu-pesnyu-sigma-boj/",
    "date": "2025-01-26",
    "summary": "러시아 매체 RTVI의 기사로, 독일 유럽의회 의원 넬라 릴이 러시아 여학생 블로거 베지(Betsy)와 마리야 J.(Мария Янковская)가 부르는 노래 「시그마 보이(Сигма бой)」의 금지를 제안한 내용을 다룹니다. 릴은 이 곡이 \"가부장적이고 친러시아적인 세계관\"을 선전한다고 주장하며, 러시아가 청소년을 상대로 소셜미디어를 통해 자국의 생각을 퍼뜨리는 사례로 봅니다. 기사에 따르면 이 곡은 2024년 10월에 나왔고 유튜브에서 6천만 회 넘게 재생되었으며, 2025년 1월 중순 빌보드 핫 댄스/팝 차트 10위 안에 들었습니다. 곡을 만든 사람은 베지의 아버지인 작곡가·프로듀서 미하일 체르티셰프입니다. 그는 차트 진입으로 더 많은 사람이 곡을 듣게 될 것이라고 말했습니다.",
    "tags": [
      "기사",
      "릴",
      "벳시",
      "체르티셰프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Господин Гексоген | Александр Проханов | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『헥소겐 씨』 – 알렉산드르 프로하노프",
      "en": "“Mr. Hexogen” – Alexander Prokhanov"
    },
    "url": "https://loveread.ec/read_book.php?id=24197",
    "date": "",
    "summary": "이 페이지는 알렉산드르 프로하노프의 장편소설 『Господин Гексоген』(『헥소겐 씨』)의 첫 부분입니다. 은퇴한 정보기관 장성 빅토르 벨로셀체프가 가을 아침 모스크바에서 옛 동료 아프리카 이름 '수아힐리' 장군의 사망 소식을 듣고 장례식 준비를 하는 장면으로 시작합니다. 이어서 그는 나비 수집가인 검찰총장 '프로쿠로르'에게서도 전화를 받으며, 아프리카 시절의 기억과 이 사건들이 모두 연결되어 있다는 느낌에 사로잡힙니다. 소설은 1990년대 말 권력 부패와 체제 붕괴 이후의 정치적 분위기를 배경으로 하는 것으로 보입니다.",
    "tags": [
      "책·논문",
      "프로하노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Сорокин – биография и список книг | LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르 소로킨 – 약력과 저서 목록",
      "en": "Vladimir Sorokin – Biography and List of Books"
    },
    "url": "https://loveread.ec/biography-author.php?author=Vladimir-Sorokin",
    "date": "",
    "summary": "블라디미르 소로킨(1955년생)은 러시아의 작가이자 극작가, 시나리오 작가로, 러시아 문학의 개념주의와 소츠아트를 대표하는 인물입니다. 소련 시기에는 자체 출판물(사미즈다트)로 작품을 발표했고, 1985년 파리에서 단편 여섯 편이 실리며 본격적인 활동을 시작했습니다. 『줄』, 『마리나의 서른 번째 사랑』, 『푸른 비계』, 『얼음』, 『메텔리』 등 장편과 여러 희곡, 단편, 시나리오로 알려져 있습니다. 작품은 수십 개 언어로 번역되었고, 2001년 '민중 부커상', 2011년 '대(大)도서상' 2위 등 여러 상을 받았습니다.",
    "tags": [
      "책·논문",
      "소로킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Острый Угол | Collections | Patreon",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「오스트리 우골」(예각) – 컬렉션",
      "en": "“Ostry Ugol” (Acute Angle) – Collections"
    },
    "url": "https://www.patreon.com/cw/Ugol/collections",
    "date": "2023-04-07",
    "summary": "러시아 정치인을 조사해 영상으로 만드는 유튜버 «Острый Угол»의 패트리온 페이지입니다.",
    "tags": [
      "사이트"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ваучерная приватизация в России — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아의 바우처 민영화",
      "en": "Voucher Privatization in Russia"
    },
    "url": "https://ru.wikipedia.org/wiki/%D0%92%D0%B0%D1%83%D1%87%D0%B5%D1%80%D0%BD%D0%B0%D1%8F_%D0%BF%D1%80%D0%B8%D0%B2%D0%B0%D1%82%D0%B8%D0%B7%D0%B0%D1%86%D0%B8%D1%8F_%D0%B2_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8",
    "date": "2014-06-13",
    "archive_date": "2026-11-22",
    "summary": "러시아 위키백과의 「바우처 민영화」 항목은 1992~1994년 러시아에서 국영 기업을 주민에게 나눠 준 바우처(민영화 수표)로 넘긴 과정을 다룹니다. 이 제도는 1991년 입법과 대통령령을 바탕으로 도입되었고, 바우처는 개인에게 액면가 1만 루블로 발행되었으나 실제 가치는 기업과 지역에 따라 크게 달랐습니다. 문서는 이 과정이 타협의 산물이었고, 바우처 대부분이 헐값에 매입되어 적은 수의 집단에 부가 집중되었으며, 붉은 공장장으로 불리던 기존 경영진에게 유리했다고 설명합니다. 또한 폴란드 등 동유럽 사례와 영국 대처 정부 시기의 민영화와 비교하며, 비판자들은 이 제도를 불공정하다고 보는 반면 추진자인 추바이스는 당시 법치가 없어 선택지가 '마피아식 공산주의'와 '마피아식 자본주의' 사이뿐이었다고 주장했다고 전합니다.",
    "tags": [
      "사이트",
      "추바이스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Голубое сало – автор Владимир Сорокин | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『푸른 비계』 – 블라디미르 소로킨",
      "en": "“Blue Lard” – Vladimir Sorokin"
    },
    "url": "https://loveread.ec/book-comments.php?book=81263",
    "date": "2019-07-21",
    "summary": "블라디미르 소로킨의 장편소설 『푸른 비계(Голубое сало)』를 소개하는 도서 페이지다. 작품은 위대한 작가들의 복제 인간이 고통스러운 글쓰기 과정에 시달리고, 스탈린과 흐루쇼프가 연인으로 등장하는 등 20세기 역사가 뒤집힌 세계를 그린다. 높은 것과 낮은 것, 환상과 현실, 과거와 미래가 뒤섞이는 카니발적 구성이 특징이며, 이 작품으로 소로킨은 포스트모더니즘 작가로서의 위상을 굳혔다고 설명된다. 다만 모든 권위를 조롱하는 가운데에서도 문학 자체의 신성한 지위는 유지되며, 주인공은 문화 속에서 변하지만 문학적 신화로서의 역할은 그대로 남는다. 페이지에는 출판 정보(AST 출판사, 2017년, ISBN 978-5-17-104568-5, 512쪽)와 무료 온라인 열람 안내도 함께 적혀 있다.",
    "tags": [
      "책·논문",
      "소로킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Russia's Best Twitter Parody Accounts — The Moscow Times",
    "title_lang": "en",
    "title_tr": {
      "ko": "러시아 최고의 트위터 패러디 계정들",
      "ru": "Лучшие российские пародийные аккаунты в «Твиттере»"
    },
    "url": "https://www.themoscowtimes.com/2015/05/07/russias-best-twitter-parody-accounts-a46397",
    "date": "2015-05-07",
    "archive_date": "2025-12-16",
    "summary": "모스크바 타임스가 2015년 5월 7일에 실은 기사로, 러시아의 대표적인 트위터 패러디 계정 다섯 곳을 소개합니다. 푸틴 정부 인사와 기관을 풍자하는 이 계정들은 합쳐서 150만 명이 넘는 팔로워를 모았습니다. 기사는 로스네프트 수장 이고리 세친을 패러디한 계정이 러시아 내에서 차단된 사건을 계기로 시작합니다. 소개되는 계정은 크렘린의 공식 발언을 비틀어 쓰는 @KermlinRussia, 외무부를 풍자하는 @Fake_MIDRF, 푸틴의 대변인 드미트리 페스코프의 콧수염을 빌린 계정, 세친 본인을 흉내 낸 것처럼 보이는 계정, 그리고 크렘린 고문 블라디슬라프 수르코프를 가장한 @SurkovRussia입니다. 기사는 세친 계정 차단의 공식 이유인 개인정보 보호법 위반이 설득력이 없다는 메두자의 지적도 전합니다. 또한 수르코프 계정은 작성자가 누구인지에 대한 추측이 많았고, 수르코프 본인은 자신은 소셜미디어를 하지 않으며 그 트윗은 자기 것이 아니라고 부인했다고 적습니다.",
    "tags": [
      "기사",
      "푸틴",
      "세친",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кириенко — 60. Чем известен кремлевский куратор внутренней политики — RTVI",
    "title_lang": "ru",
    "title_tr": {
      "ko": "키리옌코 60세: 크렘린의 국내 정치 책임자는 무엇으로 알려져 있나",
      "en": "Kiriyenko Turns 60: What the Kremlin’s Domestic Policy Overseer Is Known For"
    },
    "url": "https://www.rtvi.com/news/kirienko-60-chem-izvesten-kremlevskij-kurator-vnutrennej-politiki/",
    "date": "2022-07-26",
    "summary": "세르게이 키리옌코 러시아 대통령실 제1부실장의 60세 생일을 맞아 쓴 RTVI의 인물 소개 기사이다. 1962년 수호미에서 태어나 고리키 지역 정치와 기업 활동을 거쳐 1998년 최연소 총리가 된 과정을 정리한다. 1998년 디폴트를 선언하며 쫓겨난 일, 2000년대 볼가 연방관구 전권대표와 국영 원자력공사 로사톰 수장을 지낸 일도 다룬다. 2016년 이후 내정 블록 관리와 2022년 돈바스 지역 관계 담당을 맡은 내용까지 이어진다.",
    "tags": [
      "기사",
      "키리옌코",
      "넴초프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "OK",
    "title_lang": "",
    "url": "https://ok.ru/video/2171181666770",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "prilepin, записи по тегу Сурков — Живой Журнал — ЖЖ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "prilepin, 태그 ‘수르코프’의 글",
      "en": "prilepin, Posts Tagged “Surkov”"
    },
    "url": "https://prilepin.livejournal.com/tag/%D0%A1%D1%83%D1%80%D0%BA%D0%BE%D0%B2/",
    "date": "",
    "archive_date": "2023-05-11",
    "summary": "이 페이지는 프릴레핀의 라이브저널 블로그에서 '수르코프' 태그가 붙은 게시물 모음이다. 본문에 실린 글은 수르코프가 정치 일정에 다시 등장한 일을 다룬다. 글쓴이는 그 복귀 자체는 긍정적으로 보지만, 그가 통합러시아당을 견인하는 역할을 맡는 것은 설득력이 없다고 평가한다. 통합러시아당이 실제 지지율 27%가 아니라 60%를 목표로 삼고 있다는 점을 비판한다. 글쓴이는 이 60% 목표가 오히려 러시아에서 마이단이 자랄 수 있는 토대가 된다고 경고하며, 소련 공산당과 우크라이나 지역당에 빗대어 그 결과를 예측한다.",
    "tags": [
      "게시물",
      "수르코프",
      "프릴레핀"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Черная обезьяна | Захар Прилепин | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『검은 원숭이』 – 자하르 프릴레핀",
      "en": "“The Black Monkey” – Zakhar Prilepin"
    },
    "url": "https://loveread.ec/read_book.php?id=11952",
    "date": "",
    "summary": "이 글은 러시아 작가 자하르 프릴레핀의 소설 「검은 원숭이」의 앞부분이다. 화자는 어린 시절 여러 차례 길을 잃었던 기억을 떠올리며 존재와 언어의 의미가 흔들리는 감각을 그린다. 이후 그는 신문사에서 일하는 자신에게 걸려 온 호출을 받고, 옛 문학 모임 동료였던 슬라티체프와 함께 국가기관 건물로 향한다. 살벌하면서도 기묘하게 우스운 관료 세계의 분위기가 짙게 드리운 장면들이 이어진다.",
    "tags": [
      "책·논문",
      "프릴레핀"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "«У них есть программа»: почему Невзлин устраивал охоту на оппозицию — РТ на русском | RT на русском",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“그들에게는 프로그램이 있다”: 네브즐린은 왜 야권을 사냥했나",
      "en": "“They Have a Program”: Why Nevzlin Went Hunting for the Opposition"
    },
    "url": "https://russiatoday.ru/world/video/1405678-pocemu-nevzlin-ustraival-oxotu-na-oppoziciyu",
    "date": "2024-12-06",
    "summary": "이 페이지는 러시아 매체 RT(러시아 투데이)가 사업가 안드레이 마투스와 가진 인터뷰 영상 소개글입니다. 마투스는 레오니트 네브즐린이 정치적 목적을 가장해 반대 세력을 공격하고, 그 목표가 결국 미하일 호도르콥스키를 야당의 유일한 지도자로 세우는 데 있었다고 주장합니다. 또한 네브즐린이 언론인 보리스 코르체프니코프, 동양학자 예브게니 사타놉스키, 사회운동가 비탈리 보로딘 등 세 명을 공격할 계획이었다고 말합니다. 다만 이는 마투스 한 사람의 주장이며, 해당 글에는 그 주장을 뒷받침하는 자료는 나와 있지 않습니다.",
    "tags": [
      "영상·음악",
      "네브즐린",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Протестное движение в России (2011—2013) — Википедия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아의 시위 운동 (2011~2013)",
      "en": "Protest Movement in Russia (2011–2013)"
    },
    "url": "https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%BE%D1%82%D0%B5%D1%81%D1%82%D0%BD%D0%BE%D0%B5_%D0%B4%D0%B2%D0%B8%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5_%D0%B2_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8_(2011%E2%80%942013)#%D0%9C%D0%B0%D0%B9_2012_%D0%B3%D0%BE%D0%B4%D0%B0",
    "date": "2011-12-05",
    "archive_date": "2026-12-18",
    "summary": "2011년 12월 러시아 국가두마 선거 이후 시작된 대규모 항의 시위, 이른바 '볼로트나야 혁명' 또는 '눈의 혁명'을 다룬 위키백과 문서입니다. 선거 부정 주장에 맞서 '공정한 선거'와 '자유로운 러시아'가 주요 구호였고, 흰 리본이 상징이 되었습니다. 2011년 12월 4일 이후 모스크바 볼로트나야 광장 등에서 수만 명이 모였고, 2012년 3월 대선에서 푸틴이 1차 투표로 승리한 뒤에도 시위가 이어졌습니다. 문서는 2000~2010년 푸틴 지지율과 경제 상황, 시위 경과와 경찰 대응, 참가 규모 추정치 등을 정리하고 있습니다.",
    "tags": [
      "사이트",
      "푸틴",
      "나발니"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лимонов против Путина | Эдуард Лимонов | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『리모노프 대 푸틴』 – 에두아르트 리모노프",
      "en": "“Limonov vs. Putin” – Eduard Limonov"
    },
    "url": "https://loveread.ec/read_book.php?id=36667",
    "date": "",
    "summary": "이 글은 망명 작가 에두아르트 리모노프가 쓴 『리모노프 대 푸틴』의 서문과 1부 첫 대목입니다. 서문에서 저자는 푸틴 대통령이 그 자리에 어울리지 않는다는 주장을 밝히며, 책을 세 부분으로 나눠 구성하겠다고 설명합니다. 1부에서는 푸틴이 1952년 레닌그라드에서 태어나 KGB 복무와 상트페테르부르크 시청 근무를 거쳐 2000년 3월 26일 대통령이 되기까지의 생애를 다룹니다. 부모의 출신과 가난한 생활, 아버지의 임종 일화 등이 함께 소개되며, 저자는 독자가 이런 배경을 바탕으로 푸틴을 직접 판단하기를 바란다고 씁니다. 다만 저자 본인의 정치적 입장이 강하게 담긴 글이므로 주장의 근거는 따로 확인해 볼 필요가 있습니다.",
    "tags": [
      "책·논문",
      "리모노프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Опросы на Царьград | Телеканал Царьград",
    "title_lang": "ru",
    "title_tr": {
      "ko": "차르그라드 설문 조사",
      "en": "Polls on Tsargrad"
    },
    "url": "https://tsargrad.tv/polls/147",
    "date": "",
    "summary": "친정부 성향 방송 차르그라드가 2020년 '올해의 러시아 혐오자(루소포브)'를 뽑는 투표를 올린 페이지입니다.",
    "tags": [
      "사이트"
    ],
    "topics": [
      "polnow",
      "world"
    ]
  },
  {
    "category": "영어",
    "title": "Archive \"Zakan\" - Dov Kontorer - Eurasia",
    "title_lang": "en",
    "title_tr": {
      "ko": "자칸(Zakan) 아카이브 – 도프 콘토레르 – 유라시아",
      "ru": "Архив «Zakan» – Дов Конторер – Евразия"
    },
    "url": "https://z_archive.tripod.com/kontorer/eurasia.html",
    "date": "",
    "archive_date": "2021-08-13",
    "summary": "이 글은 도프 콘토레르가 이스라엘 독자를 대상으로 쓴 에세이로, 러시아 정치운동 '유라시아'와 유라시아주의를 비판적으로 다룹니다. 필자는 이 운동이 사회 위기와 제국 이후의 이념적 공백 속에서 주변부 교리에서 국가 이데올로기로 빠르게 올라설 수 있다고 보며, 유대인과 이스라엘이 이 이론에서 눈에 띄는 자리를 차지한다는 점도 이 글을 쓰는 이유로 듭니다. 핵심 주장은 두긴 등 유라시아주의 이념가들의 사상이 나치 서사와 이슬람주의에 가까우며, 이 교리가 이슬람과 튜턴적 요소의 종합 실험으로서 유대인에게 합법적 자리를 허락하지 않는다는 것입니다. 운동의 뿌리는 1960~70년대 소련 엘리트와 반체제 지식인 사이에서 나치 유산을 찾던 모임들, 특히 예브게니 골로빈의 '검은 SS 기사단' 서클과 이슬람주의 이념가 게이다르 제말과의 교류에 있다고 짚습니다. 이어 두긴이 '러시아=오르다(몽골 제국)'라는 도식으로 러시아 역사를 다시 읽고, 체첸 급진 인사들과 손잡았으며, 1989년 이후 센터와 단체를 세워 나간 과정을 추적합니다.",
    "tags": [
      "게시물",
      "두긴",
      "골로빈"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Нацболов продали Невзлину | Номад | 28.02.2006",
    "title_lang": "ru",
    "title_tr": {
      "ko": "민족볼셰비키들, 네브즐린에게 팔리다",
      "en": "National Bolsheviks Sold to Nevzlin"
    },
    "url": "https://nomadkz.su/?a=3-200602280008",
    "date": "2006-02-28",
    "summary": "2006년 2월 28일 노마드(Номад)에 실린 이 글은 Дни.Ру의 옐레나 칼라시니코바 기사를 옮긴 것으로, 리모노프가 민족볼셰비키당(NBP) 조직을 도피 올리가르히 네브즐린에게 팔아넘겼다고 주장하는 논쟁적 글입니다. 2월 23일 통합시민전선 집회에서 유라시아청년연합 측이 \"NBP가 카스파로프에게 팔렸다\"고 비난한 것이 발단이며, 필자는 카스파로프에게는 그럴 자금이 없어 중개인에 불과하고 실제 구매자는 이스라엘에 숨어 있는 전 유코스 공동소유주 네브즐린이라고 주장합니다. 필자는 NBP가 리모노프의 개인 아트 프로젝트로 출발해 유명 브랜드가 되었지만, 최근 1년 사이 고리키 자동차 공장 습격 같은 상업적 행동만 남고 자금난에 빠졌다고 진단합니다. 그래서 리모노프가 개별 행동을 파는 대신 조직 전체를 통째로 팔았고, 네브즐린은 2008년을 앞두고 집회와 시위를 일으킬 \"총알받이\"를 얻는다는 것이 글의 논리입니다. 두긴이 \"오렌지 자금에 조직이 썩었다\"며 NBP를 비난한 발언이 인용되며, 군 징집사무소 시위는 사전 시연이었다고 풀이합니다. 주장은 모두 필자 개인의 해석이며 뚜렷한 증거는 제시되지 않습니다.",
    "tags": [
      "기사",
      "리모노프",
      "네브즐린",
      "카스파로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Би-би-си | Россия | Невзлин даст деньги оппозиции в России",
    "title_lang": "ru",
    "title_tr": {
      "ko": "네브즐린, 러시아 야권에 자금 지원하기로",
      "en": "Nevzlin to Give Money to the Opposition in Russia"
    },
    "url": "http://news.bbc.co.uk/hi/russian/russia/newsid_6969000/6969674.stm",
    "date": "2007-08-30",
    "summary": "스위스 은행에 묶여 있던 유코스 관련 자산 가운데 상당 부분이 레오니트 네브즐린 소유로 풀렸고, 그는 이 돈 일부를 러시아 민주화 운동과 인권 단체 지원에 쓰겠다고 밝혔다. 2004년 러시아 측 요청으로 약 50억 달러가 동결되었으나 스위스 연방법원이 대부분의 해제를 명령했다고 한다. 러시아 검찰은 네브즐린을 경제 범죄와 청부살인 조직 혐의로 이스라엘에서 송환하려 하고 있으며, 유코스 전 보안국장 알렉세이 피추긴이 살인 등으로 종신형을 받은 뒤 그를 배후로 보고 궐석 재판을 준비하고 있다. 네브즐린은 이것이 정치적 탄압이라고 주장하며, 인권 활동가들이 활동을 이어갈 수 있도록 지원할 뜻을 밝혔다. 「다른 러시아」 연합의 에두아르트 리모노프는 아직 자금 제안을 받지 않았지만, 받는다면 응하겠다고 말했다.",
    "tags": [
      "기사",
      "네브즐린",
      "리모노프",
      "피추긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Второй заказ Невзлина",
    "title_lang": "ru",
    "title_tr": {
      "ko": "네브즐린의 두 번째 청부",
      "en": "Nevzlin’s Second Contract"
    },
    "url": "https://prigovor.ru/article/vtoroj-zakaz-nevzlina",
    "date": "",
    "summary": "이 글은 러시아 매체 프리고보르(Prigovor)에 실린 기사로, 민족볼셰비키당 지도자 에두아르트 리모노프와 그 당의 분열을 다룹니다. 당 이념가였던 두긴이 2000년 떠난 뒤 리모노프가 청년 과격 행동에 힘을 쏟았고, 최근 '레프이 포보로트' 그룹이 갈라지고 지방에서는 '리모노프 없는 민족볼셰비키당' 운동이 생겼다는 내용입니다. 기사는 이 분열의 책임을 외부 인물에게 돌리는 리모노프의 주장을 소개하며, 그 인물로 유코스 자금을 관리했다고 알려진 레오니트 네브즐린과 그가 지목한 인권 단체 '소프로티블레니예'의 올가 코스티나를 거론합니다. 글쓴이는 이 주장을 근거 없는 것으로 보고, 네브즐린이 리모노프 당을 자금으로 지원하며 코스티나를 공격하고 있다고 주장합니다.",
    "tags": [
      "기사",
      "리모노프",
      "네브즐린",
      "두긴",
      "코스티나"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Lib.ru/Остросюжетная: Ольбик Александр. Борис Ельцин открывает Америку",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉산드르 올비크 『보리스 옐친, 아메리카를 발견하다』",
      "en": "Alexander Olbik, “Boris Yeltsin Discovers America”"
    },
    "url": "https://det.lib.ru/o/olbik/bnewamerikedoc.shtml",
    "date": "",
    "summary": "이 글은 옐친의 첫 번째 보좌관 레프 수하노프의 회고록 『세 해 동안의 보리스 옐친』의 초고를 바탕으로 한 연재 발췌입니다. 1989년 7월 무렵, 옐친이 소련 최고회의 건설위원회 위원장 자격으로 미국 방문을 준비하는 과정과 그 배경을 다룹니다. 당시 방문은 노보시비르스크 과학자 알페렌코가 만든 사회발명기금과 미국 에설런 연구소의 교류 프로그램을 통해 추진된 비공식 여행이었습니다. 글은 미국 대사 매트록과의 면담, 부시 대통령과의 만남이 어려웠던 사정, 그리고 비행기 안에서 벌어진 에피소드 등을 비교적 가볍게 전합니다.",
    "tags": [
      "책·논문",
      "옐친",
      "레프 수하노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "영어",
    "title": "Ukraine's Cultural Diplomacy Month 2025/Participants - Meta-Wiki",
    "title_lang": "en",
    "title_tr": {
      "ko": "2025 우크라이나 문화외교의 달/참가자",
      "ru": "Месяц культурной дипломатии Украины 2025/Участники"
    },
    "url": "https://meta.wikimedia.org/wiki/Ukraine%27s_Cultural_Diplomacy_Month_2025/Participants",
    "date": "2026-03-31",
    "archive_date": "2026-11-04",
    "summary": "이 페이지는 위키미디어 메타위키에 있는 \"우크라이나 문화 외교의 달 2025\" 공모전의 참가자 명단과 점수 기록이다. 참가자는 여러 언어판 위키백과에서 글을 새로 쓰거나 번역·보강한 뒤, 추가한 바이트 수와 개선 정도에 따라 점수를 자가 집계해 등록한다. 점수는 1,000바이트당 1점, 실질적 개선 2점, 기획진이 제안한 문서 10점, 좋은 글 등급 25점 등으로 계산되며, 새 문서는 최소 3,500바이트여야 한다. 우크라이나 건축, 영화, 음악, 문학 등 주제의 문서가 많이 올라와 있고, 저작권과 품질 기준을 어기면 감점되거나 참가가 제한될 수 있다고 적혀 있다.",
    "tags": [
      "사이트"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Свои миры: как начала разрушаться вертикаль власти",
    "title_lang": "ru",
    "title_tr": {
      "ko": "저마다의 세계: 수직적 권력은 어떻게 무너지기 시작했나",
      "en": "Worlds of Their Own: How the Power Vertical Began to Crumble"
    },
    "url": "https://carnegieendowment.org/ru/posts/2017/01/the-beginning-of-the-end-of-russias-power-vertical",
    "date": "2017-01-18",
    "summary": "러시아 권력 수직 구조가 흔들리는 조짐을 분석한 카네기 재단 칼럼으로, 2017년 1월 안드레이 페르체프가 썼습니다. 대통령 선거를 앞두고 엘리트들이 하나로 뭉치기보다 자기가 맡은 기관과 자원을 자기 영역으로 떼어 내기 시작했다는 것이 핵심 주장입니다. 글은 국가두마(하원)가 볼로딘의 사실상 사유 영역처럼 바뀐 사례, 모스크바 주지사 보로비요프가 행정구역을 통합해 권한을 집중시킨 사례를 듭니다. 또 로스네프트의 세친, 로스테흐의 체메조프, 여러 지역 수장들이 자원과 권한을 독점하려는 움직임을 보여 준다고 씁니다. 글쓴이는 이런 봉건적 영지화가 체제의 장래에 대한 불안을 보여 주며, 권력 이양이 순탄하지 않을 것이라고 진단합니다.",
    "tags": [
      "기사",
      "볼로딘",
      "보로비요프",
      "세친",
      "체메조프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Политолог | Александр Проханов | Читать онлайн на LoveRead.ec",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『정치학자』 – 알렉산드르 프로하노프",
      "en": "“The Political Scientist” – Alexander Prokhanov"
    },
    "url": "https://loveread.ec/read_book.php?id=24205",
    "date": "",
    "summary": "이 글은 러시아 작가 알렉산드르 프로하노프의 소설 『정치학자(Политолог)』의 첫 부분을 옮긴 페이지입니다. 주인공 미하일 스트리자일로는 모스크바 메이데이 시위에 섞여 들어가, 다가오는 국가두마 선거를 앞둔 러시아 공산당의 '승리 전략'을 설계하는 정치기술자입니다. 그는 시위대를 관찰하며 '붉은 에너지'를 어떻게 선거 동력으로 바꿀지 궁리하고, 공산당 지도부 디이쉴로프와 젊은 경제학자 그리브코프에 대한 홍보 방안도 구상합니다. 시위 속 노장군, 깃발을 든 가난한 남자 같은 인물들과 주인공의 위장된 연기, 그리고 시위대에게 느끼는 은밀한 혐오가 교차하며 정치 조작의 냉소적인 면모가 드러납니다.",
    "tags": [
      "책·논문",
      "프로하노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Проханов | Дзен",
    "title_lang": "ru",
    "title_tr": {
      "ko": "프로하노프",
      "en": "Prokhanov"
    },
    "url": "https://dzen.ru/zavtra?sso_failed=blocked&uuid=f5827a94-2349-465e-bf69-992cdc8ef657",
    "date": "",
    "summary": "",
    "tags": [
      "사이트",
      "프로하노프"
    ],
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Околоноля. Театр п/р Олега Табакова. Пресса о спектакле. Рецензии",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「오콜로놀랴」(제로 언저리). 올레크 타바코프 극장. 공연 언론 보도와 평론",
      "en": "“Okolonolya” (Near Zero). Oleg Tabakov Theater. Press on the Production. Reviews"
    },
    "url": "http://www.smotr.ru/2010/2010_tab_0.htm",
    "date": "",
    "summary": "이 글은 연극 평론 모음 페이지로, 나탄 두보비츠키의 소설 『올콜로노랴』를 키릴 세레브렌니코프가 연출한 타바코프 극단의 무대를 다룬 여러 신문·잡지 리뷰를 엮어 놓은 것이다. 소설이 정치 권력의 그림자를 담은 블랙 코미디 스타일이라면, 무대는 그 유쾌함 뒤에 있는 삶의 황폐함과 절망을 짙게 드러낸다는 평가가 중심을 이룬다. 평론들은 주인공 예고르 사모호도프의 몰락과 무대 장치, 배우들의 연기를 구체적으로 짚으며, 소설의 작가로 지목되어 온 권력자 블라디슬라프 수르코프와 무대 사이의 연결고리를 함께 논한다. 본문이 여러 편의 리뷰 목록과 앞부분에 그쳐 있어, 각 평론의 세부 결론까지는 확인하기 어렵다.",
    "tags": [
      "기사",
      "수르코프",
      "세레브렌니코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Байки кремлевского диггера // Оглавление - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『크렘린 지하 탐험가의 이야기』 // 목차",
      "en": "“Tales of a Kremlin Digger” // Table of Contents"
    },
    "url": "https://web.archive.org/web/20240225130435/https://www.compromat.ru/page_14246.htm",
    "date": "",
    "summary": "이 페이지는 옐레나 트레구보바가 2003년에 펴낸 책 『크렘린 지하 탐험가의 이야기(Байки кремлевского диггера)』의 목차와 장별 요약을 보여 줍니다. 저자는 1990년대 후반 크렘린 취재 경험을 바탕으로, 젊은 시절의 자신이 권력 내부에 들어가는 과정과 옐친 가족·측근들의 행태를 회고합니다. 목차에는 블라디미르 푸틴, 옐친, 유마셰프, 볼로신, 베레좁스키 등 당시 권력 핵심 인물과의 만남, 1998년 금융위기(디폴트), 언론 집단 간 '연방 전쟁', 푸틴 지지율 상승 과정 같은 주제가 담겨 있습니다. 다만 이 목차 요약은 저자의 주관적 회고이며, 일부 일화는 사실 확인이 어렵다는 점을 감안해 읽을 필요가 있습니다.",
    "tags": [
      "기사",
      "푸틴",
      "옐친",
      "트레구보바",
      "유마셰프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вход через тело: в \"Менатеп\" Сурков пришел в качестве охранника Михаила Ходорковского // Больше чем поэт - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘몸’을 지키며 들어가다: 수르코프는 미하일 호도르콥스키의 경호원으로 ‘메나테프’에 들어왔다 // 시인 그 이상",
      "en": "Entry Through the Body: Surkov Came to Menatep as Mikhail Khodorkovsky’s Bodyguard // More Than a Poet"
    },
    "url": "https://web.archive.org/web/20231005020058/https://www.compromat.ru/page_14470.htm",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키"
    ],
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Яблоко\". Публикации. \"Лимоновец\" Лимонов и \"яблочник\" Иваненко отвечают \"мичуринцу\" Суркову",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘레몬파’ 리모노프와 ‘사과파(야블로코)’ 이바넨코, ‘과수 육종가’ 수르코프에게 답하다",
      "en": "“Lemon Man” Limonov and “Apple Man” Ivanenko (Yabloko) Respond to “Fruit Breeder” Surkov"
    },
    "url": "https://www.yabloko.ru/Publ/2004/2004_10/041005_svob_ivan.htm",
    "date": "",
    "summary": "2004년 10월 '코무좀스카야 프라브다' 라디오·TV 대담 기록으로, 크렘린 행정실 부실장 블라디슬라프 수르코프가 야당을 비판한 인터뷰에 대해 에두아르트 리모노프(민족볼셰비키당)와 세르게이 이바넨코(야블로코당)가 답하는 내용이다. 수르코프는 좌우 급진주의자들이 나라를 포위된 상태로 만들고 있다고 비난했고, 진행자는 그 발언을 청취자와 함께 따져 본다. 리모노프는 정부가 자신들의 거리 행동과 보건부 점거 등에 반응한 것이라고 보고, 좌우 야당이 의회 밖에서 힘을 모으고 있다고 말한다. 이바넨코는 야블로코의 거리 시위를 설명하며, 이 같은 반응을 권력 수직체계의 약점으로 해석한다.",
    "tags": [
      "기사",
      "수르코프",
      "리모노프",
      "이바넨코"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "limonov",
      "art_post"
    ]
  },
  {
    "category": "영어",
    "title": "Who was Mister Putin? An Interview with Boris Nemtsov | openDemocracy",
    "title_lang": "en",
    "title_tr": {
      "ko": "미스터 푸틴은 누구였나? 보리스 넴초프 인터뷰",
      "ru": "Кем был мистер Путин? Интервью с Борисом Немцовым"
    },
    "url": "https://www.opendemocracy.net/en/odr/who-was-mister-putin-interview-with-boris-nemtsov/",
    "date": "2011-02-02",
    "summary": "2011년 2월 openDemocracy에 실린, 무민 샤키로프(Mumin Shakirov)와 보리스 넴초프(Boris Nemtsov)의 인터뷰입니다. 넴초프는 2010년 말 정부 불허 집회인 '전략 31' 시위에서 구금되어 15일 구류를 선고받았던 일을 돌아보며, 구금 경위와 당시 감금 환경을 이야기합니다. 그는 이 구금과 이후 제기된 날조된 사건이 수르코프의 정치적 결정이었다고 주장합니다. 또 야당 내부의 분열을 노린 크렘린의 공작과 자신을 향한 허위 성추행 회유 시도도 언급합니다. 인터뷰는 푸틴 체제의 몰락 가능성과 메드베데프와의 권력 구도, 집권 여당 안팎의 이탈 조짐을 두고 넴초프가 내놓은 전망을 담고 있습니다.",
    "tags": [
      "기사",
      "넴초프",
      "수르코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Егор Летов был самым настоящем певцом СВО. Он ведь сблизился с нами не случайно - Лента новостей Мариуполя",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예고르 레토프는 특별군사작전(СВО)의 가장 진정한 가수였다. 그가 우리와 가까워진 것은 우연이 아니다",
      "en": "Yegor Letov Was the Truest Singer of the “Special Military Operation.” It Was No Accident That He Grew Close to Us"
    },
    "url": "https://mariupol-news.ru/society/2023/08/28/55059.html",
    "date": "2023-08-28",
    "summary": "마리우폴 뉴스 사이트에 2023년 8월 28일 올라온 짧은 게시글로, 두긴이 쓴 것으로 보이는 글이다. 글쓴이는 록 가수 예고르 레토프를 러시아의 '특별군사작전'을 노래한 가수라고 부르며, 그의 정신이 성스러운 루시의 신비로운 사이키델리아에 깊이 뿌리내린 토착주의자의 것이었다고 주장한다. 전선에서 레토프의 노래를 더 많이 틀어야 하며, 「소총」뿐 아니라 「소비에트 조국」, 「붉은 웃음」 같은 곡들도 포함돼야 한다고 말한다. 지금 방송에서 나오는 노래는 쓰레기라며 레토프를 틀자고 촉구한다. 딸이 어릴 때 레토프를 듣고 가사를 외웠다는 개인적인 일화를 덧붙이면서, 문제는 아이들이 아니라 부모 세대의 취향과 문화에 있다고 말한다. 마지막으로 마리우폴에 예고르 레토프 거리를 만들자고 제안하고, 이어 하르키우와 리비우에도 만들자고 한다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Грани.Ру: Офицеры и офицерики | Политика / Россия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "장교들과 장교 나부랭이들",
      "en": "Officers and Petty Little Officers"
    },
    "url": "https://web.archive.org/web/20230826025706/https://graniru.org/Politics/Russia/m.90737.html",
    "date": "2005-06-15",
    "summary": "2005년 6월에 올라온 에두아르트 리모노프의 칼럼으로, 푸틴과 그의 측근들을 \"장교들과 장교 나부랭이들\"이라 부르며 노골적으로 조롱하고 비난하는 글입니다. 검찰총장과 국방장관, 수르코프, 쿠드린 등 정권 인사들의 외모와 인상을 하나씩 거칠게 묘사한 뒤, 푸틴이 쿠르스크호 침몰, 두브롭카 극장 인질극, 베슬란 학교 사건, 호도르콥스키 탄압 등을 직접 지시했다고 확신한다고 주장합니다. 집권 5년 동안 이 집단이 거짓과 폭력으로 사회 전체를 적으로 돌렸다고 진단하며, 빈자와 부자, 청년, 무슬림, 언론인, 자유주의자까지 모두가 이 정권을 두려워하거나 불신한다고 말합니다. 그래서 국민바셰비키든 자유주의자든 체첸인이든 서로의 차이를 넘어 함께 \"악한 아버지\" 같은 이 권력에 맞서 봉기할 수 있다고 호소하며, 의회공화제를 요구하는 것으로 끝맺습니다.",
    "tags": [
      "기사",
      "리모노프",
      "푸틴",
      "수르코프",
      "쿠드린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вл.С.Соловьев. ТРИ СИЛЫ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르 솔로비요프 「세 가지 힘」",
      "en": "Vl. S. Solovyov, “Three Forces”"
    },
    "url": "https://www.vehi.net/soloviev/trisily.html",
    "date": "2004-03-03",
    "summary": "이 글은 19세기 러시아 철학자 블라디미르 솔로비요프가 1890년대에 쓴 「세 가지 힘」으로, 『이정표』 총서에 실린 원문입니다. 글은 인류 역사를 움직이는 세 가지 근본 힘을 나눕니다. 첫째는 모든 것을 하나의 최고 원리에 종속시키려는 힘이고, 둘째는 개인의 자유와 분산을 밀고 나가 결국 전체를 해체하는 힘입니다. 셋째는 이 둘에 내용을 주고 조화시키는 힘이며, 솔로비요프는 이 셋째 힘이 있어야 역사가 단순한 기계적 충돌이 아니게 된다고 봅니다. 그는 이 틀로 이슬람 동방은 첫째 힘의 지배 아래 있어 1200년 동안 발전하지 못했고, 서구는 둘째 힘이 두드러져 개인으로의 해체에 이르렀다고 분석합니다.",
    "tags": [
      "책·논문",
      "솔로비요프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Бздло, говназия, сцуль. Какими словами россиянам (по мнению РКН) не следует называть Путина | Медиазона",
    "title_lang": "ru",
    "title_tr": {
      "ko": "욕설 ‘브즈들로’, ‘고브나지야’, ‘스출’: 러시아인이 (러시아 통신감독청이 보기에) 푸틴을 불러서는 안 되는 말들",
      "en": "“Bzdlo,” “Govnaziya,” “Stsul”: The Insults Russians (According to Roskomnadzor) Should Not Call Putin"
    },
    "url": "https://zona.media/article/2023/02/10/bzdlo",
    "date": "2023-02-10",
    "summary": "이 글은 2023년 2월 10일 러시아 독립 매체 메디아조나가 쓴 기사로, 러시아 연방통신감독청(로스콤나드조르)이 푸틴에 대한 모욕 표현을 찾으려고 소셜미디어를 체계적으로 감시하고 있다는 내용을 다룹니다. 이 사실은 벨라루스 해커 그룹 '사이버파르티잔'이 입수한 기관 내부 문서에서 드러났고, 메디아조나는 그중 '핵심어-모욕'이라는 4쪽짜리 단어 목록을 전문 공개했습니다. 문서에 따르면 직원들은 적어도 1년 전부터 목록을 만들어 왔고, 2021년 11월 자료에는 소셜미디어에서 수집한 푸틴 모욕 사례 100건이 정리되어 있었습니다. 작성자는 목록의 단어가 푸틴의 이름이나 사진과 함께 쓰였을 때만 위반으로 본다고 밝혔는데, 목록에는 욕설과 비속어뿐 아니라 '부패', '제재', '차르', 'KGB', '궁전', '대머리' 같은 평범하거나 정치적인 단어도 섞여 있습니다. 글 끝에는 러시아 내 구독이 차단된 메디아조나가 해외 카드로 1,500건의 구독을 되살리기 위한 후원을 호소하는 문구가 붙어 있습니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "ГрОб-Хроники | Новый взгляд № 10 (161) — Егор Летов: Работа в чёрном",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「노비 브즈글랴트」 10호(161) – 예고르 레토프: 검은 작업(니그레도)",
      "en": "Novy Vzglyad No. 10 (161) – Yegor Letov: The Black Work (Nigredo)"
    },
    "url": "https://grob-hroniki.org/article/1994/art_1994-xx-xxa.html",
    "date": "",
    "summary": "이 글은 1994년 «뉴 룩(Новый взгляд)»에 두긴이 작성한 예고르 레토프와 그룹 '시민방위'를 해석하는 비평 에세이 「검은 작업」이다. 필자는 이 밴드가 젊은 세대에게서 압도적인 인기를 얻는 현상을 역설로 보고, 레토프의 음악과 시가 영화·문학·정치사상·불교·마술 교리를 끌어들인 깊은 지적 메시지라고 주장한다. 핵심 논지는 레토프에게 자유가 점진적 '해방'이 아니라 극단적 부자유와 죽음의 체험을 통해 얻어지는 것이라는 점이며, 그의 죽음 미학을 영지주의적 세계 인식과 러시아 정신 전통에 잇고 「프릭-스콕」을 연금술의 '검은 작업', 곧 저승 하강의 입문 체험으로 읽는다. 정치적 변신(반소련에서 민족볼셰비즘으로)도 일관된 반체제 입장의 결과로 설명하며, 이념 구분을 넘어 체제에 맞서는 혁명적 전선이 형성되고 있고 시민방위가 그 상징이라고 본다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Stolen identity: how Nikolai Gogol usurped Mykola Hohol",
    "title_lang": "en",
    "title_tr": {
      "ko": "도둑맞은 정체성: 니콜라이 고골은 어떻게 미콜라 호홀의 자리를 빼앗았나",
      "ru": "Украденная идентичность: как Николай Гоголь узурпировал место Мыколы Гоголя"
    },
    "url": "https://www.prospectmagazine.co.uk/culture/60477/stolen-identity-how-nikolai-gogol-usurped-mykola-hohol",
    "date": "2023-02-20",
    "summary": "이 글은 러시아 작가 고골(니콜라이 고골)의 본래 우크라이나 이름인 미콜라 호홀에 주목하며, 러시아가 그의 우크라이나적 정체성을 어떻게 지워 왔는지 살핀 에세이다. 고골은 우크라이나에서 태어나 우크라이나 민속과 바로크 전통을 깊이 공부했지만, 제국 안에서 성공하기 위해 러시아어로만 글을 쓰고 이름도 러시아식으로 바꿨다. 글쓴이는 셰브첸코가 택했던 우크라이나어 저항의 길과 고골이 택한 러시아 문단 편입의 길을 대비시키며, 당시 우크라이나 작가들이 놓였던 선택지를 설명한다. 글은 소비에트 비평과 러시아 민족주의가 고골을 두 형제 민족의 우정이라는 틀에 가두거나 아예 우크라이나 흔적을 지워 온 방식을 비판한다. 또 2022년 러시아군의 침공 이후 고골의 초상을 점령지 극장에 거는 등 문화를 전쟁 선전에 이용하는 현실을 짚는다.",
    "tags": [
      "기사",
      "고골",
      "셰브첸코"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world",
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Survivors say Russia is waging a war of sexual violence in occupied areas of Ukraine. Men are often the victims | CNN",
    "title_lang": "en",
    "title_tr": {
      "ko": "생존자들 “러시아가 우크라이나 점령지에서 성폭력 전쟁을 벌이고 있다”…피해자는 남성인 경우도 많아",
      "ru": "Пережившие насилие говорят, что Россия ведёт войну сексуального насилия на оккупированных территориях Украины. Жертвами часто становятся мужчины"
    },
    "url": "https://www.cnn.com/2024/05/30/europe/russia-sexual-violence-occupied-ukraine-intl-cmd/index.html",
    "date": "2024-05-30",
    "archive_date": "2026-05-27",
    "summary": "CNN이 2024년 5월 30일에 게재한 기사로, 러시아가 점령지 우크라이나에서 성폭력을 체계적으로 사용하고 있다는 실태를 다룹니다. 특히 남성 피해자가 늘고 있다는 점을 짚으며, 전기 고문, 강제 나체, 강간 협박 등 구금 중 겪은 피해 증언을 소개합니다. 기사는 우크라이나 검찰과 인권 단체, 유엔 보고서의 수치를 인용해 사건 규모를 설명하고, 이것이 개별 일탈이 아니라 조직적 정책으로 보인다고 분석합니다. 또한 피해 사실이 잘 드러나지 않는 이유, 러시아 보안기관과 준군사 경찰의 관여 의혹, 기소된 러시아 측 인물들의 사례를 함께 다룹니다.",
    "tags": [
      "기사"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "영어",
    "title": "BBC - Adam Curtis Blog: THE YEARS OF STAGNATION AND THE POODLES OF POWER",
    "title_lang": "en",
    "title_tr": {
      "ko": "애덤 커티스 블로그: 정체의 시대와 권력의 푸들들",
      "ru": "Блог Адама Кёртиса: годы застоя и пудели власти"
    },
    "url": "https://www.bbc.co.uk/blogs/adamcurtis/2012/01/the_years_of_stagnation_and_th.html",
    "date": "2009-01-27",
    "summary": "소련 말기 정체기(1970~80년대)의 정치적 무관심과 체제 부패를 다룬 애덤 커티스의 BBC 블로그 글입니다. 글은 계획경제의 실패로 관리자와 관료가 체제를 약탈하게 된 과정, 아프가니스탄 침공이 젊은 세대에게 남긴 환멸을 짚습니다. 이어서 가수 딘 리드의 몰락과 뉴욕 펑크의 영향을 받은 소련 청년 문화의 등장을 다룹니다. 오늘날의 정치적 교착과 비교하는 시선이 글 전체에 깔려 있습니다.",
    "tags": [
      "게시물",
      "애덤 커티스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто такие Shortparis: большая история группы - Афиша Daily",
    "title_lang": "ru",
    "title_tr": {
      "ko": "쇼트파리스는 누구인가: 그룹의 긴 역사",
      "en": "Who Are Shortparis: The Big Story of the Band"
    },
    "url": "https://daily.afisha.ru/music/25449-nam-by-pogorevat-vmeste-kak-shortparis-pytalis-izbegat-politiki-no-ne-smogli/",
    "date": "2026-02-20",
    "summary": "이 글은 러시아 록 그룹 Shortparis의 역사를 정리한 기사로, 노보쿠즈네츠크에서 출발해 상트페테르부르크 언더그라운드 신에서 자리 잡기까지의 과정을 다룹니다. 초기에는 영어·프랑스어 가사의 얼터너티브, 인디록을 거쳐, 2015년 무렵 러시아어 가사로 전환하며 개인적 성찰을 담기 시작했다고 설명합니다. 퍼포먼스와 아방가르드적 실험, 개입주의적 행보도 주요하게 다뤄지며, 2018년 곡 「страшно」(무서워)의 뮤직비디오로 대중적 인지도가 크게 높아진 경위를 짚습니다. 글은 이 곡이 정치적 시위에서 쓰이는 현상을 두고 밴드 측이 특정 정치 입장이 아닌 시대의 감정을 담은 사회적 클립이라고 해명하는 대목도 소개합니다.",
    "tags": [
      "기사",
      "코먀긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_post"
    ]
  },
  {
    "category": "영어",
    "title": "The Second Russia // BECAUSE OF THIS ARTICLE EDUARD LIMONOV WAS SENTENCED TO JAIL BY RUSSIAN COURT IN 2001",
    "title_lang": "en",
    "title_tr": {
      "ko": "제2의 러시아 // 이 글 때문에 에두아르트 리모노프는 2001년 러시아 법원에서 징역형을 선고받았다",
      "ru": "Вторая Россия // Из-за этой статьи Эдуард Лимонов был приговорён российским судом к тюремному заключению в 2001 году"
    },
    "url": "https://web.archive.org/web/20170614144248/http://grenadef1.tumblr.com/post/155480895519/the-second-russia",
    "date": "2017-01-06",
    "summary": "이 글은 1990년대 말 러시아 민족주의 단체 '러시아 민족 통일'(RNE)과 '민족볼셰비키당'(NBP) 쪽에서 나온 것으로 보이는 정치 선언문 성격의 텍스트입니다. 본문은 RNE의 지도자 바르카쇼프가 정치적으로 무력해졌다고 평가하고, 우크라이나 민족주의 단체 UNA-UNSO와 비교합니다. 이어서 NBP가 합법적 정치활동만으로는 권력을 잡을 수 없다고 보고, 독립국가연합 내 러시아인 인구가 많은 공화국에 '제2의 러시아'를 세워 그곳에서 게릴라전을 벌이자는 전략을 제시합니다. 이 글은 폭력적 무장투쟁과 국경 밖 군사행동을 옹호하는 내용이므로, 과거 판결의 근거가 된 자료라는 점을 감안해 참고용으로만 보관하는 것이 좋습니다.",
    "tags": [
      "기사",
      "리모노프",
      "바르카쇼프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://web.archive.org/web/20120501233441/http://www.gr-oborona.ru/pub/anarhi/1056981513.html",
    "title_lang": "",
    "url": "https://web.archive.org/web/20120501233441/http://www.gr-oborona.ru/pub/anarhi/1056981513.html",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Нападение — лучшая «Оборона» | Я не верю в анархию | Гражданская Оборона и Егор Летов - официальный сайт группы",
    "title_lang": "ru",
    "title_tr": {
      "ko": "공격이 최선의 ‘방어(오보로나)’다 – 나는 아나키를 믿지 않는다",
      "en": "Attack Is the Best “Defense” (Oborona) – I Don’t Believe in Anarchy"
    },
    "url": "http://www.gr-oborona.ru/pub/anarhi/1056981513.html",
    "date": "",
    "summary": "1990년 무렵 러시아 펑크 밴드 '그라찬스키 오보로나(Гражданская Оборона)'의 리더 예고르 레토프와 주고받은 인터뷰 기록이다. 레토프는 밴드 결성 과정, 1985년 KGB 수사와 강제 입원, 그리고 \"인터뷰 이후 나온 앨범\" 등 자신이 겪은 탄압과 음반 작업 이력을 회고한다. 레닌그라드 록클럽과의 관계, 서방 음반사와의 접촉, 록을 음악이 아니라 일종의 종교적 운동으로 본다는 생각도 함께 말한다. 상업화된 록 현실과 서구 시장에 대한 비판이 중심 주제로 읽힌다.",
    "tags": [
      "기사",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ничто за последнее время так не вредило Путину, как «дело Серебренникова». Мнение Юлии Латыниной — Новая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "최근 ‘세레브렌니코프 사건’만큼 푸틴에게 해를 끼친 것은 없었다: 율리야 라티니나의 견해",
      "en": "Nothing Lately Has Hurt Putin as Much as the “Serebrennikov Case”: Yulia Latynina’s Opinion"
    },
    "url": "https://novayagazeta.ru/articles/2017/08/22/73553-nichto-za-poslednie-neskolko-mesyatsev-tak-ne-vredilo-putinu-kak-delo-serebrennikova",
    "date": "2017-08-22",
    "summary": "이 글은 저널리스트 율리야 라티니나가 2017년 8월 22일 『노바야 가제타』에 쓴 칼럼으로, 연출가 키릴 세레브렌니코프 체포 사건이 푸틴 대통령에게 최근 몇 달 사이 어떤 사건보다 큰 타격을 주었다고 주장합니다. 글쓴이는 세레브렌니코프 연출가에 대한 2017년 5월 압수수색, 「세븐 스튜디오」 자금 횡령 혐의, 극장 프로젝트 「누레예프」의 취소 등 사건 경과를 차례로 짚습니다. 또한 혐의가 실제 자금 유용보다 「한여름 밤의 꿈」 공연이 실제로 없었다는 식의 비상식적인 주장에 맞춰져 있다고 비판하며, 이것이 정권의 정당성을 떠받치던 문화 엘리트의 신뢰를 무너뜨렸다고 분석합니다.",
    "tags": [
      "기사",
      "푸틴",
      "세레브렌니코프",
      "라티니나"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коктейль Молотова по методу Кроули, или Кем был Сергей Курехин — Нож",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크롤리식 화염병, 혹은 세르게이 쿠료힌은 누구였나",
      "en": "A Molotov Cocktail by Crowley’s Method, or Who Was Sergey Kuryokhin"
    },
    "url": "https://knife.media/2-kurekhin-2/",
    "date": "2018-06-16",
    "summary": "세르게이 쿠료힌(Курехин)은 피아니스트, 작곡가, 퍼포머이자 레닌그라드 예술계의 상징적 인물로, 그의 대표작 '팝 메카닉(Поп-механика)'을 중심으로 그의 삶과 작업을 조명한 글입니다. 글은 1990년 리버풀과 1995년 헬싱키에서 열린 공연 장면을 생생히 묘사하며, 음악과 연극, 서커스와 해프닝이 뒤섞인 그의 무대가 얼마나 제약 없는 실험이었는지 보여 줍니다. 또한 '레닌은 버섯'이라는 방송 농담처럼, 도발과 허구를 일상의 태도로 삼았던 그의 장난스러운 지식인 면모와 방대한 독서, 음악 편력도 함께 다룹니다. 마지막으로 아방가르드와 포스트모더니즘이 뒤섞인 그의 정체성을 짚으며, 그를 해석하기 어려운 '예술적 소용돌이'로 그려 냅니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "크롤리"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Улыбайтесь. Вас снимает скрытая камера.: yashin — LiveJournal",
    "title_lang": "ru",
    "title_tr": {
      "ko": "웃으세요. 몰래카메라가 당신을 찍고 있습니다",
      "en": "Smile. You’re on Hidden Camera"
    },
    "url": "https://yashin.livejournal.com/894296.html",
    "date": "2010-03-23",
    "archive_date": "2026-09-02",
    "summary": "이 글은 야신(Yashin)이라는 필명의 블로거가 2010년 3월 23일 라이브저널에 올린 게시물로, 정치인과 언론인들을 겨냥한 몰래카메라 공작을 폭로하는 내용입니다. 저자는 기자 미하일 피시만이 성적인 상황에서 몰래 촬영된 사건을 계기로, 자신도 2008년 여름 두 여성 모델에게 함정에 빠질 뻔한 경험을 털어놓습니다. 두 여성이 자신을 집으로 유인해 성적 도구와 약물을 이용한 상황을 만들었고, 저자는 이를 눈치채고 자리를 떠났다고 주장합니다. 글 전체는 권력기관이 반대 세력을 흠집 내기 위해 이런 공작을 쓴다는 경고로 마무리됩니다.",
    "tags": [
      "게시물",
      "야신"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "Куда делся хаос? Распаковка стабильности | Актуальные комментарии",
    "title_lang": "ru",
    "title_tr": {
      "ko": "혼돈은 어디로 갔나? 안정을 풀어 보다",
      "en": "Where Did the Chaos Go? Unpacking Stability"
    },
    "url": "https://actualcomment.ru/kuda-delsya-khaos-raspakovka-stabilnosti-2111201336.html",
    "date": "",
    "summary": "수르코프(Vladislav Surkov)가 쓴 정치 칼럼으로, 열역학 제2법칙(엔트로피 증가)을 빌려 국가 권력과 사회적 혼돈의 관계를 풀어 본 글입니다. 글쓴이는 강한 국가가 한동안 사회의 혼란을 막을 수 있지만, 억눌린 혼란은 침묵과 '병행 사회' 같은 형태로 쌓이며 결국 다른 곳으로 옮겨지거나 폭발한다고 주장합니다. 이어서 혼돈을 외부로 수출하는 제국적 방식, 미국과 중국, 유럽연합의 역할, 그리고 세력권 재분할 가능성을 짚고 있습니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурковщина",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프시나(Сурковщина)",
      "en": "Surkovshchina"
    },
    "url": "https://svpressa.ru/politic/article/179691/",
    "date": "2017-08-22",
    "summary": "이 글은 러시아 매체 SVPressa에 실린 칼럼으로, 블라디슬라프 수르코프(Владислав Сурков)라는 정치 기술자에 대한 필자의 비판적 평가를 담고 있습니다. 필자는 수르코프가 국내 정치 전선에서 실패했고, 2004년 이후 청년 조직 정책으로 민족볼셰비키당(민족볼셰비키당) 등 강경 세력을 탄압하면서 그들을 오히려 자유주의자들과의 연대로 내몰았다고 주장합니다. 필자는 2016년 베를린에서 수르코프가 푸틴 옆에 앉은 장면을 근거로 그가 다시 중요한 인물이 되었다고 보고, 민스크 협정을 그의 작품으로 여기면서 이를 크림 병합과 대비되는 '용기 없는' 타협의 상징으로 평가합니다. 또한 수르코프와 라브로프 같은 인물이 서방과의 관계에서 지나치게 유화적이어서 시대에 뒤떨어졌고, 지금은 국가들이 서로 위협하고 압박하는 시기라고 주장합니다. 다만 이 글은 필자 개인의 의견이며, 글에 담긴 여러 사실 주장과 평가는 검증되지 않은 주관적 해석임을 감안해 읽을 필요가 있습니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "라브로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Летов: «Курёхин мне очень напоминал брата» — ВСП.RU",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 레토프: “쿠료힌은 내 동생을 많이 떠올리게 했다”",
      "en": "Sergey Letov: “Kuryokhin Reminded Me Very Much of My Brother”"
    },
    "url": "https://www.vsp.ru/2015/02/24/sergej-letov-kuryohin-mne-ochen-napominal-brata/",
    "date": "2015-02-24",
    "archive_date": "2025-10-15",
    "summary": "사그라미 대신 이 페이지는 러시아 음악가 세르게이 레토프와의 인터뷰입니다. 그는 자유 즉흥 재즈 색소폰 연주자이며, 동생 예고르 레토프와 함께 활동했던 시베리아 펑크 문화를 회상합니다. 인터뷰에서는 시베리아 펑크를 모방이 아닌 지적이고 시적인 흐름으로 설명하고, 동생의 정치 활동과 말년의 변화도 함께 이야기합니다. 또한 세르게이 쿠료힌과의 만남과 레닌그라드 록클럽이 '통제된 자유' 속에서 '뽑 메하니카' 같은 실험을 낳은 배경을 짚습니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "세르게이 레토프",
      "예고르 레토프"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Дугин: Знаете, я не люблю юность",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉산드르 두긴: 있잖아요, 나는 젊음을 좋아하지 않습니다",
      "en": "Alexander Dugin: You Know, I Don’t Like Youth"
    },
    "url": "http://www.moya-semya.ru/index.php?option=com_content&view=article&id=20308:2023-09-11-13-37-20&catid=94:2011-06-23-06-47-08&Itemid=172",
    "date": "2023-09-11",
    "summary": "모스크바 가정 잡지 「나의 가정」에 실린 알렉산드르 두긴 인터뷰로, 첫 질문 \"유라시아주의란 무엇인가\"에서 시작해 사상과 가족사를 오갑니다. 두긴은 유라시아주의를 100년 전 백계 이민자들이 만든 세계관으로 소개하며, 러시아를 서구의 일부가 아니라 비잔틴과 몽골 전통을 잇는 독자적 문명으로 규정합니다. 신유라시아주의는 그 비판을 앵글로색슨 세계로 옮겼다고 하고, 지금의 우크라이나 전쟁(특별군사작전)을 서구 문명과의 충돌이자 유라시아 전투 형제애가 드러나는 자리로 해석합니다. 음악가 쿠료힌과 예고르 레토프에 대해서는 제자가 아니라 친구였다고 선을 긋고, 레토프는 피로 쓴 시를 남긴 \"저주받은 시인\", 쿠료힌은 더 이성적이고 아이러니한 실험가로 평가합니다. 자신은 청춘을 싫어해 빨리 어른이 되려고 했고, 소련 시절 잠시 청소부로 일하며 외국어와 철학을 공부했다고 말합니다. KGB 장군이던 아버지와 의사였던 어머니는 그의 관심사를 이해하지 못했고, 열여덟 살에 만난 정신적 부모가 더 큰 영향을 주었다고 합니다. 후반부에서는 아들 아르투르와의 관계를 이야기하고, 지난해 살해된 딸 다리야 두기나의 일기 출간과 그녀의 신념, 희생의 의미를 다룹니다.",
    "tags": [
      "기사",
      "두긴",
      "쿠료힌",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "«ОБЩЕСТВО “ПАМЯТЬ”» ЕГОРА ЛЕТОВА: ИНТЕНЦИЯ И РЕЦЕПЦИЯ – тема научной статьи по языкознанию и литературоведению читайте бесплатно текст научно-исследовательской работы в электронной библиотеке КиберЛенинка",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예고르 레토프의 「‘파먀티’ 협회」: 의도와 수용",
      "en": "Yegor Letov’s “The ‘Pamyat’ Society”: Intention and Reception"
    },
    "url": "https://cyberleninka.ru/article/n/obschestvo-pamyat-egora-letova-intentsiya-i-retseptsiya",
    "date": "2022-03-04",
    "archive_date": "2025-04-04",
    "summary": "이 글은 러시아 학술지 『RSUH 학보』(2022년 3호)에 실린 논문으로, 예고르 레토프(Егор Летов)의 노래 「사회 '기억'(Общество «Память»)」을 다룹니다. 논문은 이 노래가 극우 민족주의 단체 '기억' 전선의 반유대주의를 직접 드러낸 선언문이라는 대중적 수용과, 저자가 의도한 역할시(ролевая лирика) 곧 아이러니한 텍스트라는 해석을 대비합니다. 저자는 고어투 어휘, 역설적 상투구(형용모순), 성·격 불일치 같은 텍스트 구조를 분석하여 노래 전체가 아이러니한 부조리로 읽힌다고 주장합니다. 또한 이 노래를 둘러싼 라디오 방송 금지 사례와 레토프 본인의 발언을 함께 살펴보며, 작가의 의도가 텍스트 안에서 어느 정도 읽히는지를 묻고 있습니다.",
    "tags": [
      "책·논문",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "За что Артемий Троицкий не любил Егора Летова? | Русский рок - музыкальные новости, рецензии, группы",
    "title_lang": "ru",
    "title_tr": {
      "ko": "아르테미 트로이츠키는 왜 예고르 레토프를 좋아하지 않았나?",
      "en": "Why Didn’t Artemy Troitsky Like Yegor Letov?"
    },
    "url": "https://reproduktor.net/2021/08/za-chto-artemij-troickij-ne-lyubil-egora-letova/",
    "date": "2021-07-14",
    "summary": "러시아 록 웹진 reproduktor.net에 실린 2021년 7월 기사로, 레전드 록 그룹 '그라잔스카야 오보로나'의 리더 예고르 레토프와 음악 평론가 아르테미 트로이츠키 사이의 갈등을 다룹니다. 트로이츠키는 유튜브 인터뷰에서 1987년 레토프를 처음 만났을 때 그가 알렉산드르 바실라초프를 폄하하는 말을 해서 호감을 잃었다고 회상했습니다. 1990년 바실라초프 추모 공연에서 레토프는 트로이츠키를 직접 거론하며 날 선 발언을 했고, 트로이츠키는 이후 레토프를 가까이 두지 않았습니다. 기사는 트로이츠키가 레토프와 얀카 댜길레바의 죽음을 연결하며 그를 비판하고, 그라잔스카야 오보로나의 음반을 두루 들었지만 독창성이 없다고 평가했다고 전합니다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "트로이츠키",
      "바실라초프",
      "얀카 댜길레바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ксения Собчак рассказала, что сидела на коленках у Зеленского - Газета.СПб | Газета.СПб - новости Санкт-Петербурга - Газета.спб.ру",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크세니야 솝차크, 젤렌스키의 무릎에 앉은 적이 있다고 밝혀",
      "en": "Ksenia Sobchak Says She Once Sat on Zelensky’s Lap"
    },
    "url": "https://gazeta.spb.ru/2112365-kseniya-sobchak-rasskazala-chto-sidela-na-kolenkah-u-zelenskogo/",
    "date": "2019-04-28",
    "summary": "크세니야 솝차크는 대선 후보이자 논란의 여지가 많은 방송인이며 현재는 유튜브 블로거로 활동하고 있다. 이 글은 그가 과거 STS 채널의 한 프로젝트에서 당시 당선된 우크라이나 대통령 블라디미르 젤렌스키와 함께 출연했다고 자랑한 내용을 다룬다. 솝차크는 인스타그램에 젤렌스키 무릎 위에 앉은 영상을 올리며 \"이제 정말 대통령 무릎에 앉아 봤다고 말할 수 있다\"고 적었고, 우크라이나의 \"새로운 젊은 대통령\"을 축하했다. 기사는 젤렌스키가 한 주 전 치러진 선거에서 70% 이상을 얻어 포로셴코를 이겼다는 점도 함께 전한다.",
    "tags": [
      "기사",
      "젤렌스키",
      "솝차크"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Рождение Севера | Актуальные комментарии",
    "title_lang": "ru",
    "title_tr": {
      "ko": "북방의 탄생",
      "en": "The Birth of the North"
    },
    "url": "https://actualcomment.ru/rozhdenie-severa-2309262036.html",
    "date": "",
    "summary": "수르코프가 「악투알니예 코멘타리이」에 기고한 정치 에세이로, 2023년 9월 말에 실린 글이다. 바스쿠 다 가마 시대에 포르투갈이 실재하지 않는 사제왕 요한의 왕국을 동맹으로 기대했던 일화를 들어, 모든 지정학적 구상에는 환상 같은 허구의 말이 하나씩 섞여 있다고 주장한다. 그는 이런 착각이 오히려 행동을 이끌고 나중에 진실을 드러내는 동력이라고 보며, 오늘날 워싱턴과 베를린의 전략가들도 우크라이나를 그런 환상의 왕국으로 착각했다고 말한다. 환상을 걷어 낸 끝에 러시아·미국·유럽이 하나의 사회문화 공간을 이루는 '위대한 북방'이 올 것이라는 것이 핵심 전망이며, 이는 서방과 동방이 모두 북방으로 녹아드는 문명 종합의 결과로 그려진다. 세 문명이 팍스 로마나의 이미지와 일리아스·복음서라는 공통의 뿌리를 가졌다는 점을 근거로 들면서, 2000년대 초 푸틴이 NATO 가입을 제안했다가 거절당한 일을 놓친 기회로 언급하고, 이 통합은 아주 먼 미래의 일이라고 덧붙인다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ресурс Удава :: Смотри·слушай :: Музыка на Удаве :: Лев Рыжков - Сергей Летов: Братец Игорь (часть I)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "레프 리시코프 – 세르게이 레토프: 내 동생 이고리 (1부)",
      "en": "Lev Ryzhkov – Sergey Letov: Brother Igor (Part I)"
    },
    "url": "https://udaff.com/view_listen/music/129722/",
    "date": "2015-12-03",
    "archive_date": "2025-07-11",
    "summary": "세르게이 레토프가 형 이고리 레토프(그라잔스카야 오보론아 프런트맨)의 어린 시절을 회상한 2015년 대담의 첫 부분입니다. 세미팔라틴스크에서 태어난 그는 어머니가 임신 중 대기 핵실험의 영향을 받았을 것이라며, 자신과 형이 잦은 질병에 시달렸던 일을 떠올립니다. 이고리는 어린 시절 병치레가 많아 학교 수업을 거의 받지 못했고, 옴스크 시절 집안에서 특별 대우를 받으며 자랐다고 합니다. 이후 형이 음악을 시작하고 세르게이와 함께 모스크바에서 연주를 준비하던 과정도 함께 소개됩니다.",
    "tags": [
      "기사",
      "세르게이 레토프",
      "예고르 레토프"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Летов: «Могу ли я еще раз переступить через себя? Могу» | sad wave",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 레토프: “내가 다시 한번 나 자신을 넘어설 수 있을까? 그럴 수 있다”",
      "en": "Sergey Letov: “Can I Step Over Myself Once Again? I Can”"
    },
    "url": "https://sadwave.com/2014/12/sergey-letov/",
    "date": "2014-12",
    "summary": "2014년 12월 sad wave에 실린 인터뷰로, 재즈·아방가르드 색소포니스트 세르게이 레토프가 자전적인 책 『부처 후보』를 낸 계기로 아카이브 편집자와 나눈 대담이다. 그는 책 제목이 기자들이 지어낸 말이며, 어린 시절 불교도에게 납치됐다는 이야기 때문에 붙은 것이라고 설명한다. 책은 2000년대 초 인터넷에 쓴 에세이를 모아 고치고 보탠 것으로, 1980년대 레닌그라드 문화계와 쿠료힌 이야기, 「DK」 활동을 담았다. 그는 언더그라운드를 공식 문화에 맞선 공동체로 정의하고, 책과 대학 강의를 러시아 록 역사에서 「DK」나 시베리아 포스트펑크가 지워진 것을 바로잡는 '이름 바로잡기' 작업이라고 말한다. 동생 예고르 레토프와는 대중적 인기를 대하는 태도가 달랐다고 한다. 자신은 소수의 존중하는 청중을 위해 연주해 왔고, 동생은 폭넓은 인정과 청중과의 거리, 치밀한 자기 마케팅을 중시했다고 회고한다. 다만 최근 10년 사이에는 동생의 영향으로 더 폭넓은 청중을 향해 덜 급진적인 음악을 하게 됐다고 밝힌다.",
    "tags": [
      "기사",
      "예고르 레토프",
      "쿠료힌",
      "세르게이 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кирилл Серебренников поставил спектакль по роману \"Околоноля\" - Новости на Вести.ru | vesti.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "키릴 세레브렌니코프, 소설 「오콜로놀랴」(제로 언저리)를 무대에 올리다",
      "en": "Kirill Serebrennikov Stages a Play Based on the Novel “Okolonolya” (Near Zero)"
    },
    "url": "https://www.vesti.ru/article/2129973",
    "date": "2011-01-18",
    "summary": "MKhAT 소극장에서 세레브렌니코프가 연출한 연극 「오콜로놀랴」(Околоноля)의 초연을 다룬 러시아 뉴스 기사입니다. 원작은 나탄 두보비츠키의 동명 소설로, 출판 기획자 예고르 사모호도프가 죽지도 살지도 않은 재능들을 사들여 권력자와 범죄자에게 파는 이야기입니다. 작품은 피와 돈, 탐욕과 비열함을 그리며 등장인물 대부분이 냉소적이고 부정적으로 묘사됩니다. 연출은 무대에 폭력 영상을 넣어 강한 충격을 주었고, 그 때문에 16세 미만 관객의 입장을 제한했습니다. 공연은 약 네 시간 동안 이어지며, 배우와 연출가는 이 작품이 사회의 긴장과 현실에 대한 날카로운 시선을 담고 있다고 말합니다.",
    "tags": [
      "기사",
      "세레브렌니코프",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин признал заслуги геев в своем окружении и радужный флаг",
    "title_lang": "ru",
    "title_tr": {
      "ko": "푸틴, 측근 가운데 게이들의 공로와 무지개 깃발을 인정",
      "en": "Putin Acknowledges the Merits of Gays in His Circle and the Rainbow Flag"
    },
    "url": "https://www.reuters.com/article/world/--idUSMSE98301W/",
    "date": "",
    "summary": "로이터 러시아어 기사로, 제목은 '푸틴이 측근 가운데 동성애자들의 공로와 무지개 깃발을 인정했다'는 뜻입니다. 요약은 제목만 보고 적었습니다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "topics": [
      "polnow",
      "queer"
    ]
  },
  {
    "category": "그외",
    "title": "观点｜冯玉军：战争延宕下的俄罗斯时局",
    "title_lang": "zh",
    "title_tr": {
      "ko": "시각｜펑위쥔: 전쟁 장기화 속 러시아의 정세",
      "en": "Viewpoint | Feng Yujun: Russia’s Situation Amid a Protracted War",
      "ru": "Мнение | Фэн Юйцзюнь: положение в России на фоне затянувшейся войны"
    },
    "url": "https://fddi.fudan.edu.cn/12/ea/c21257a660202/page.htm",
    "date": "2024-01-10",
    "summary": "복단대학교 국제문제연구원 부원장 펑위쥔 교수가 2024년 1월 발표한 글로, 2022년 2월 이후 계속되고 있는 러시아-우크라이나 전쟁이 러시아의 경제, 국내 정치, 국제 관계에 미친 영향을 정리한다. 서방의 제재로 러시아는 유럽 시장과의 연결이 크게 줄었고, 석유 수출은 아시아 시장과 우회 수출로 일부 회복되었다. 그럼에도 러시아 내부의 정치적 긴장과 장기 성장 전망은 낙관하기 어렵다는 분석이 제시된다. 국제적으로 러시아는 유엔과 유럽에서 고립되는 한편, 글로벌 사우스 국가들과의 관계를 넓히며 외교적 돌파구를 찾고 있다. 글은 이 과정에서 중러 관계가 무역 증가와 고위급 교류를 통해 유지되고 있다고 설명한다.",
    "tags": [
      "기사",
      "펑위쥔"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков потребовал от \"Единой России\" обеспечить доминирование партии на 15 лет: Россия: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프, ‘통합러시아’에 앞으로 15년간 당의 우위를 확보하라고 요구",
      "en": "Surkov Demands That United Russia Secure the Party’s Dominance for 15 Years"
    },
    "url": "https://lenta.ru/news/2006/02/27/dominate/",
    "date": "2006-02-27",
    "summary": "러시아 신문 Lenta.ru가 2006년 2월 27일에 보도한 글로, 대통령 행정실 부실장 블라디슬라프 수르코프가 공개 연설에서 \"통합러시아\"를 중심으로 한 정당 우위 체제를 처음 공개적으로 인정했다는 내용입니다. 수르코프는 통합러시아가 2007년 총선에서 이기는 데 그치지 않고, 최소 10~15년 동안 정당의 우위를 유지하도록 해야 한다고 말했습니다. 이를 위해 이념 무장과 지역별 선전 조직 운영, 필요할 때의 야당 연합 등을 제안했고, 전문가들은 이것이 국가 주도 경제와 단일 정당이 결합된 '아시아식 자본주의' 모델이라고 해석했습니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владислав Сурков: \"Мы не просто за демократию.... / COBA",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디슬라프 수르코프: “우리는 단지 민주주의에 찬성하는 것이 아니라…”",
      "en": "Vladislav Surkov: “We Are Not Simply for Democracy…”"
    },
    "url": "https://www.sova-center.ru/democracy/news/ideology/regime/2005/07/d5189/",
    "date": "2005-07",
    "summary": "2005년 7월 라디오 '자유' 사이트에 공개된 대담 녹취로, 대통령 행정실 부실장 블라디슬라프 수르코프가 2005년 5월 기업인 단체 '기업 러시아'의 전체회의에서 한 연설 내용을 담고 있다. 연설의 핵심은 '주권 민주주의' 구상으로, 국가 주권을 지키기 위해 테러 대응과 전략 산업에 대한 국내 자본의 통제가 필요하다고 주장한다. 수르코프는 또 기업인들이 '통합러시아당'에 가입해 새로운 정치 계층을 만들어야 한다고 촉구하며, 인권단체를 강하게 비판하는 발언도 했다. 이 연설 내용을 두고 기업 러시아 측은 녹취록이 실제 발언과 다르다고 반박했으며, 라디오 '자유'의 기자는 문서의 진위를 믿는다고 밝혔다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Безлюдная демократия и другие политические чудеса 2121 года | Актуальные комментарии",
    "title_lang": "ru",
    "title_tr": {
      "ko": "2121년의 무인 민주주의와 그 밖의 정치적 기적들",
      "en": "Unmanned Democracy and Other Political Wonders of the Year 2121"
    },
    "url": "https://actualcomment.ru/bezlyudnaya-demokratiya-i-drugie-politicheskie-chudesa-2121-goda-2110111125.html",
    "date": "",
    "summary": "수르코프가 2021년 10월 「악투알니예 코멘타리」에 쓴 칼럼으로, 2121년의 국가 형태를 가상으로 그려 보는 미래 전망 에세이입니다. 역사 못지않게 미래도 불확실한 환각일 뿐이라는 전제에서 출발해, 앞으로 백 년은 사이버 공간을 나눠 갖는 'i-제국주의'의 시대가 될 것이고 그 과정에서 미국의 유산을 둘러싼 전쟁이 벌어질 것이라고 내다봅니다. 핵심 주장은 대의제의 위기가 알고리즘과 인공지능에 의한 '무인 민주주의'로 이어진다는 것입니다. 의회와 정치 계층은 쪼그라들고 선거, 입법, 사법 같은 기능이 기계에 위임되며, 알고리즘의 소유주인 IT 거대 기업과 정보기관만 남는다고 봅니다. 그 위에서 생겨날 파생 모델로 사이버 자원을 쥔 소국형 초강대국, 소비 억제에 대한 반발로 생기는 환경 독재, 애국심이 사라진 탈민족 공동체, 영토 없는 가상 공화국을 꼽습니다. 결론에서는 이 예측이 터무니없기 때문에 오히려 실현될 것이라는 역설로 글을 맺습니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Околоруля | Политика | Московские новости",
    "title_lang": "ru",
    "title_tr": {
      "ko": "운전대 언저리(Околоруля)",
      "en": "Near the Wheel (Okolorulya)"
    },
    "url": "https://www.mn.ru/politics/86794",
    "date": "",
    "archive_date": "2022-10-14",
    "summary": "이 글은 모스크바 뉴스(Московские новости)의 정치 면 기사로, 블라디슬라프 수르코프의 이력과 영향력을 정리한 인물 소개 글이다. 글은 그가 1999년부터 2011년까지 대통령 행정실 제1부실장으로 내정을 맡았으며, 집권당 '통합러시아'의 창설과 '주권 민주주의' 개념의 보급에 관여한 인물로 평가한다. 또한 청년 단체 '나슈이'의 결성, '정의로운 러시아'와 '우익의 대의' 등 체제 내 대안 정당을 만드는 데 관여했다는 의혹과 함께, 2011년 프로호로프의 '우익의 대의' 지도권 박탈 사건, 볼로트나야 광장 시위에 대한 그의 발언 등이 소개된다. 끝으로 글 전반에서 그의 시집과 소설 '오콜로놀랴'에 대한 저작권 논란도 다룬다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "메드베데프"
    ],
    "dead": true,
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Черный кардинал»: в кого превратился хипстер и балагур Владислав Сурков | Forbes.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘검은 추기경’: 힙스터이자 익살꾼 블라디슬라프 수르코프는 무엇으로 변했나",
      "en": "“Black Cardinal”: What Has the Hipster and Joker Vladislav Surkov Turned Into"
    },
    "url": "https://www.forbes.ru/sobytiya/vlast/78076-chernyi-kardinal-v-kogo-prevratilsya-hipster-i-balagur-vladislav-surkov",
    "date": "2011-12-27",
    "archive_date": "2025-05-05",
    "summary": "이 글은 Forbes.ru가 게재한 책 『Операция «Единая Россия»』의 한 장으로, 정치 기술자 블라디슬라프 수르코프의 이력을 다룹니다. 글은 그가 '검은 추기경'이라 불린 과정을 따라가며, 시인이자 히피 성향이던 청년이 어떻게 보안요원, 광고·PR 담당을 거쳐 정치 권력의 핵심 인물로 올라섰는지 그립니다. 특히 미하일 호도르콥스키 밑에서 일하며 광고와 로비를 맡은 경력, 그리고 이후 대통령 행정실에 들어가 '통합 러시아' 창당과 의회 장악에 관여한 과정이 중심입니다. 글은 그의 출신과 가족 배경, 그리고 그가 정치에 쥔 영향력을 세부적으로 보여 줍니다.",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키",
      "옐친",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Павел Ходорковский: Сурков и Волошин подставили моего отца. ВИДЕО",
    "title_lang": "ru",
    "title_tr": {
      "ko": "파벨 호도르콥스키: “수르코프와 볼로신이 내 아버지를 함정에 빠뜨렸다” (영상)",
      "en": "Pavel Khodorkovsky: “Surkov and Voloshin Set Up My Father” (Video)"
    },
    "url": "https://web.archive.org/web/20121229121938/http://www.rb.ru/article/pavel-hodorkovskiy-surkov-i-voloshin-podstavili-moego-ottsa-video/6907307.html",
    "date": "2012-03-29",
    "archive_date": "2024-08-15",
    "summary": "호도르콥스키의 아들 파벨 호도르콥스키가 「도시디(Dozhd)」 인터뷰에서 아버지의 석방과 정치적 전망을 이야기한 내용을 다룬 RB.ru 기사입니다. 파벨은 수르코프와 볼로신이 크렘린 내부 권력 다툼 속에서 아버지와 유코스를 함정에 빠뜨렸다고 주장하며, 푸틴이 그들이 제공한 잘못된 정보에 따라 결정을 내렸다고 말합니다. 그는 아버지가 2016년 이전에 석방되어 야당의 도덕적 지도자가 될 수 있다고 보며, 이는 새로운 정당과 정책 플랫폼이 등장하는 것을 전제로 합니다. 정치학자들은 호도르콥스키가 야당의 지도자가 될 수 있지만 집권은 어렵다고 보고 있으며, 석방 가능성에 대해서도 엇갈린 평가와 전망이 제시되고 있습니다.",
    "tags": [
      "기사",
      "호도르콥스키",
      "수르코프",
      "볼로신",
      "푸틴",
      "파벨 호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Павел Ходорковский: «Сурков, я думаю, серьезно подставил моего отца» | Телеканал Дождь",
    "title_lang": "ru",
    "title_tr": {
      "ko": "파벨 호도르콥스키: “수르코프가 아버지를 심각한 함정에 빠뜨렸다고 생각한다”",
      "en": "Pavel Khodorkovsky: “I Think Surkov Seriously Set My Father Up”"
    },
    "url": "https://tvrain.tv/teleshow/sobchak_zhivem/pavel_khodorkovskiy_surkov_ya_dumayu_serezno_podstavil_moego_ottsa-210824/",
    "date": "2012-03-28",
    "summary": "파벨 호도르콥스키가 2012년 3월 28일 TV Rain(도시디) 솝차크 프로그램에 나와 아버지 미하일 호도르콥스키의 체포와 재판 배경을 설명한 대담입니다. 그는 수르코프와 볼로신이 아버지를 \"함정에 빠뜨렸다\"고 주장하며, 두 사람이 크렘린 내부 권력 다툼 속에서 아버지를 이용했다는 견해를 밝힙니다. 핵심 근거로는 1990년대 옐친 측 인사와 푸틴 측 인사 사이의 권력 다툼, 국가두마 의원 로비에 관한 명단이 푸틴에게 \"호도르콥스키가 두마를 사들이고 있다\"는 말과 함께 전달됐다는 추측 등이 제시됩니다. 다만 그는 이것이 확인된 사실이 아니라 간접적으로 들은 이야기와 추측에 기반한 것이라고 분명히 선을 긋고 있습니다.",
    "tags": [
      "기사",
      "수르코프",
      "볼로신",
      "호도르콥스키",
      "파벨 호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курёхин: Я хочу укусить за ногу Анатолия Собчака...» | Евгений Додолев // MoulinRougeMagazine | Дзен | Дзен | Статьи",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠료힌: “아나톨리 솝차크의 다리를 물고 싶다…” – 예브게니 도돌레프",
      "en": "Sergey Kuryokhin: “I Want to Bite Anatoly Sobchak on the Leg…” – Yevgeny Dodolev"
    },
    "url": "https://dzen.ru/a/Zm2khlIHT0a34lTN",
    "date": "2026-07-18",
    "summary": "",
    "tags": [
      "게시물",
      "쿠료힌"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Никита Каледин. Александр Дугин или подполье выходит наружу | Православный миссионерский апологетический центр «Ставрос»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "니키타 칼레딘. 알렉산드르 두긴, 혹은 지하가 밖으로 나온다",
      "en": "Nikita Kaledin. Alexander Dugin, or the Underground Comes Out"
    },
    "url": "https://stavroskrest.ru/content/nikita-kaledin-aleksandr-dugin-ili-podpole-vyhodit-naruzhu",
    "date": "2013-10-13",
    "summary": "이 글은 기독교 변증 단체 '스타브로스'가 2013년 10월 13일에 올린 글로, 극우 사상가 알렉산드르 두긴의 이력을 파헤치는 연재의 첫 번째 부분입니다. 저자 니키타 칼레딘은 두긴이 군 정보기관 장교의 아들로 태어나 1970년대 모스크바 남부의 비밀 신비주의 모임에 빠져든 과정을 추적합니다. 글은 모임을 이끈 신비주의자 예브게니 골로빈과 그가 세운 나치풍의 비밀 조직 '흑색 SS 기사단' 활동, 그리고 두긴이 이후 '기억' 단체와 민족주의 정당 등에서 정치 활동을 벌인 과정을 묘사합니다. 다만 글에는 익명의 증언과 소문, 출처가 불분명한 일화가 많이 담겨 있어, 사실 여부는 독립적으로 확인할 필요가 있습니다.",
    "tags": [
      "기사",
      "두긴",
      "골로빈",
      "마믈레예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "418 МАСОК СУБЪЕКТА",
    "title_lang": "ru",
    "title_tr": {
      "ko": "주체의 418개 가면",
      "en": "418 Masks of the Subject"
    },
    "url": "https://web.archive.org/web/20010321005428/http://arctogaia.com:80/public/templars/kurekhin.htm",
    "date": "",
    "summary": "두긴이 2000년대 초 러시아 공연 예술가 세르게이 쿠료힌(Курехин)에 대해 쓴 평론 「418개의 주체의 가면」의 전자판 본문입니다. 두긴은 쿠료힌의 \"포프-메하니카\" 공연을 여러 예술 장르를 한데 묶는 종합적 시도로 읽고, 그것을 포스트모더니즘 안에서 전통 세계를 되살리려는 '보수혁명'의 흐름으로 해석합니다. 글은 이어서 근대 예술 장르가 기독교 이후 사회에서 형성되었고, 러시아의 '스코모로흐'(скоморохи, 떠돌이 광대) 전통이 음악·무용·연극·서커스의 뿌리였다고 주장합니다. 또 쿠료힌의 동물 등장, 웃음, 환각 버섯 같은 요소에 신비주의적 의미를 부여합니다. 다만 본문이 앞부분에서 끊겨 있어, 글에 나오는 쿠료힌 공연의 구체적 사례는 충분히 담겨 있지 않습니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "The New Times: «Черная касса» Кремля",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크렘린의 ‘비자금 금고’",
      "en": "The Kremlin’s “Slush Fund”"
    },
    "url": "https://newtimes.ru/articles/detail/6628/",
    "date": "2009-09-29",
    "summary": "2007년 총선을 앞두고 크렘린 행정실이 정당 선거자금을 통제했다는 내용을 다룬 The New Times의 2009년 기사입니다. 익명의 전직 관료, 정당 지도부, 은행가 등 여러 취재원의 증언을 바탕으로, 대기업들이 행정실에 현금으로 '상납'하는 이른바 '검은 금고'가 존재했고, 이 자금이 대외경제은행(VEB) 등 국영은행을 통해 관리됐다고 주장합니다. 또한 정당별로 자금이 지급되거나 끊긴 사례, 통일러시아 외 여러 정당이 행정실을 통해 자금을 받았다는 정황을 소개합니다. 다만 기사 속 대부분의 내용은 익명 소식통의 진술에 기대고 있어 독립적으로 검증된 사실로 보기는 어렵습니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Политтехнолог всея Руси",
    "title_lang": "ru",
    "title_tr": {
      "ko": "전(全) 루시의 정치기술자",
      "en": "Political Technologist of All Rus"
    },
    "url": "https://web.archive.org/web/20110307214831/http://newtimes.ru/articles/detail/35589",
    "date": "2011-03-07",
    "summary": "블라디슬라프 수르코프의 젊은 시절과 성장 과정을 다룬 2011년 3월 시사 주간지 *The New Times* 기사다. 고향 스코핀에서 그를 가르친 교사, 동급생, 친지, 그리고 그와 함께 일했던 인물들의 증언을 모아, 그가 어떻게 권력의 중심에 섰는지 추적한다. 기사는 수르코프가 유명한 정치기술자이자 크렘린의 '숨은 설계자'라는 점을 짚으며, 그의 이력(멘아텝, 알파은행, 대통령실)과 '주권 민주주의' 같은 개념을 소개한다. 또 부친의 출신을 둘러싼 설과 어린 시절, 학창 시절의 성격과 취향을 상세히 묘사해 그의 인물상을 입체적으로 그려낸다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "영어",
    "title": "Echoes from the Kremlin",
    "title_lang": "en",
    "title_tr": {
      "ko": "크렘린에서 온 메아리",
      "ru": "Отголоски из Кремля"
    },
    "url": "https://web.archive.org/web/20110711143553/http://russiawatchers.ru/translation/echoes-from-the-kremlin_surkov_s_memoirs_in_post_putin_russia_by_zakhar_prilepin/",
    "date": "",
    "summary": "이 글은 2019년 가상의 시점에서 쓰인 허구적 회고록 형식의 글로, 러시아 정치 평론지 『Kommersant Vlast'』 기획의 일부로 소개된 작품이다. 포스트 푸틴 시대를 가정해, 크렘린의 '회색 추기경'으로 불린 블라디슬라프 수르코프가 권력에서 밀려난 뒤 지난 시절을 돌아보는 내용이다. 작가는 자하르 프릴레핀이다. 글은 권력 기관의 실체를 신비화하는 크렘린학에 대한 비판적 시선을 담고 있다. 회고 속 화자는 자신이 정치를 조종했다고 주장하면서도 자신의 역할을 과장하고 자기연민과 고독을 드러낸다. 옛 측근들에 대한 조롱과 권력의 허무함이 함께 그려진다. 원문은 러시아 정치와 권력 구조에 대한 풍자적 픽션으로 읽을 수 있으며, 실제 인물의 발언이나 사실 기록으로 받아들이기는 어렵다.",
    "tags": [
      "기사",
      "수르코프",
      "프릴레핀"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Юрий Сапрыкин | Лекция 3 | Между «Сегодня» и «Завтра» | Открытый Университет",
    "title_lang": "ru",
    "title_tr": {
      "ko": "유리 사프리킨 – 3강 – ‘세고드냐’(오늘)와 ‘자프트라’(내일) 사이",
      "en": "Yuri Saprykin – Lecture 3 – Between “Segodnya” (Today) and “Zavtra” (Tomorrow)"
    },
    "url": "https://openuni.io/course/1/lesson/3/",
    "date": "2015-11-26",
    "summary": "1993년 창간된 일간지 『세고드냐』를 시작으로, 1990년대 러시아 언론이 어떻게 변했는지 살펴보는 강연 텍스트다. 신문과 방송이 귀했던 소련 말기부터, 블라디미르 구신스키 등 신흥 자본이 언론을 사업으로 키우고 여러 실험적 잡지와 토크쇼가 등장한 과정을 다룬다. 그러나 1996년 대선 등 정치적 위기 때 언론이 권력이나 특정 정치인의 선전 도구가 되는 모습도 함께 보여 준다. 이후 푸틴 집권기에 대형 방송사가 국가 통제 아래 들어가고, 2010년대에는 인터넷 매체까지 압박을 받아 독립 언론의 공간이 줄어든 상황을 정리한다.",
    "tags": [
      "기사",
      "구신스키",
      "사프리킨",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Дугин | ВКонтакте",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉산드르 두긴",
      "en": "Alexander Dugin"
    },
    "url": "https://vk.com/wall18631635_15326",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ],
    "topics": [
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Чем сейчас занимается экс-глава администрации президента Волошин? :: Вести Подмосковья",
    "title_lang": "ru",
    "title_tr": {
      "ko": "볼로신 전 대통령 행정실장은 지금 무엇을 하고 있나?",
      "en": "What Is Former Presidential Chief of Staff Voloshin Doing Now?"
    },
    "url": "https://vmo24.ru/news/chem_seychas_zanimaetsya_eks-glava_administracii_prezidenta_voloshin",
    "date": "2023-07-12",
    "summary": "알렉산드르 볼로신은 1999년 3월부터 1년 넘게 러시아 대통령 행정실장을 지낸 인물로, 옐친과 푸틴 두 대통령을 모두 보좌한 유일한 행정실장이었다고 이 글은 소개한다. 글은 그의 이력을 훑는다. 모스크바 교통대를 나와 기술자로 출발했고, 1990년대 초 베레좁스키와 가까워져 여러 기업을 맡았다. 1997년 말 국가 공직에 들어가 옐친 행정실 부실장을 거쳐 1999년 행정실장에 올랐으며, 프리마코프 총리와의 대립과 검찰총장 스쿠라토프 사퇴 과정에서 역할을 했다고 적는다. 2003년 가을 사임한 뒤에는 기업계로 돌아가 RAO UES, 노릴스크 니켈, 칼리 생산업체 우랄칼리 등의 이사회 의장을 맡았고, 얀덱스 이사회와 여러 벤처·핀테크 투자에도 관여했다고 전한다. 글 끝부분은 2021년 이후 부동산 개발사 에탈론 이사회 합류와 2024년 얀덱스 경영진 복귀 소식을 덧붙인다.",
    "tags": [
      "기사",
      "볼로신",
      "옐친",
      "푸틴",
      "베레좁스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин без Суркова",
    "title_lang": "ru",
    "title_tr": {
      "ko": "수르코프 없는 푸틴",
      "en": "Putin Without Surkov"
    },
    "url": "https://www.svoboda.org/amp/30400036.html",
    "date": "2020-01-27",
    "summary": "푸틴의 측근이자 크렘린의 '푸티니즘' 이념가였던 블라디슬라프 수르코프의 사임 발표가 러시아와 우크라이나의 앞날에 어떤 영향을 줄지 다룬 라디오 자유유럽(Svoboda) 좌담 기록입니다. 정치학자 레오니트 라지홉스키, 드미트리 오레시킨, 우크라이나 주재 기자 비탈리 포르트니코프가 참여해 수르코프의 역할, 2011~2012년 반정부 시위와 '오렌지 혁명'이 실패한 이유, 돈바스 문제와 서방과의 관계 변화 가능성을 논합니다. 참여자들은 수르코프가 '관리되는 민주주의'와 돈바스 분리 주도에 깊이 관여했다고 평가하면서도, 그의 역할이 체제의 여러 구성원이 함께 만든 결과라고 봅니다. 또 대화 중 나온 여러 평가는 진행자와 출연자의 주관적 견해임을 감안해 읽을 필요가 있습니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "라지홉스키",
      "오레시킨"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Кровавый интеллектуал\". Споры об уходе Суркова и о его наследии | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“피에 젖은 지식인”: 수르코프의 퇴진과 유산을 둘러싼 논쟁",
      "en": "“Bloody Intellectual”: Debates over Surkov’s Departure and His Legacy"
    },
    "url": "https://www.svoboda.org/a/30397989.html",
    "date": "2020-01-27",
    "summary": "2020년 1월 25일, 정치 기술자로 알려진 블라디슬라프 수르코프가 대통령 행정실 직위에서 물러났다는 소식이 전해진 직후 러시아 안팎에서 벌어진 논쟁을 모은 기사다. 수르코프의 측근인 정치학자 알렉세이 체스나코프는 \"우크라이나 방향의 정책 변화\"를 이유로 들었고, 수르코프는 한 달간 명상에 들겠다고 밝혔다. 기사는 이 사퇴를 두고 러시아 언론과 평론가들이 우크라이나 정책이 바뀌는 신호인지, 드미트리 코자크의 임명과 어떤 관계가 있는지 서로 다르게 해석하는 모습을 소개한다. 그 밖에 압하지야 정치 위기와 수르코프의 과거 역할에 대한 평가, 우크라이나 대통령 젤렌스키의 생일에 쏟아진 반응도 함께 담고 있다.",
    "tags": [
      "기사",
      "수르코프",
      "체스나코프",
      "젤렌스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин возвращается… | Русская народная линия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "볼로신이 돌아온다…",
      "en": "Voloshin Is Coming Back…"
    },
    "url": "https://ruskline.ru/news_rl/2019/12/16/voloshin_vozvrawaetsya",
    "date": "2019-12-17",
    "summary": "볼로신이 다시 정치 무대로 돌아온다는 내용의 친정부 성향 매체 논평입니다. 2019년 12월 메드베데프 총리령으로 정부 산하 전문가위원회 상임 기구인 간부회의 조정관에 알렉산드르 볼로신이 임명된 소식을 다룹니다. 글은 이 인사를 \"갑작스럽고 수상한\" 것으로 보고, 볼로신이 1999년부터 2003년까지 대통령 행정실장으로 일했던 경력과 그 뒤의 행적을 짚습니다. 또한 2019년 여름 가을 모스크바 시위와 소브야닌 쪽의 패배를 연결해, 이번 인사가 자유주의적 권력 이양 시나리오가 현실화되고 있다는 신호라고 주장합니다.",
    "tags": [
      "기사",
      "볼로신"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Хуторской путинизм — это главный соблазн Украины». Интервью Алексея Арестовича о политическом тупике второго года войны и поиске новой стратегии для его страны — Новая газета Европа",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“시골식 푸틴주의, 이것이 우크라이나의 가장 큰 유혹이다”: 전쟁 2년째의 정치적 교착과 새 전략 모색에 관한 알렉세이 아레스토비치 인터뷰",
      "en": "“Farmstead Putinism Is Ukraine’s Main Temptation”: Oleksiy Arestovych on the Political Impasse of the War’s Second Year and the Search for a New Strategy for His Country"
    },
    "url": "https://novayagazeta.eu/amp/articles/2023/10/22/khutorskoi-putinizm-eto-glavnyi-soblazn-ukrainy",
    "date": "2023-10-22",
    "summary": "이 글은 알렉세이 아레스토비치가 율리야 라티니나와 나눈 대담으로, 전쟁이 2년째에 접어든 시점의 정치적 교착 상태와 우크라이나의 새로운 전략을 다룬다. 아레스토비치는 현재 전선에서는 전략적 방어와 소규모 공세를 병행하며 러시아군 병력을 소모시키는 것이 현실적이라고 주장한다. 또 대량으로 확보할 수 있는 저렴한 무기와 동원의 지속성이 중요하며, 서방의 고가 무기에만 기대는 방식은 한계가 있다고 본다. 아울러 미국 내 러시아계 사업가들과의 대화를 예로 들며 러시아 문화와 러시아인 전체를 적대시하는 우크라이나 내 수사에 대해 비판적인 입장을 밝힌다.",
    "tags": [
      "기사",
      "아레스토비치",
      "라티니나"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Слава в Украине. Взломанная переписка Суркова. Часть II — The Insider",
    "title_lang": "ru",
    "title_tr": {
      "ko": "우크라이나의 슬라바: 해킹된 수르코프의 서신. 2부",
      "en": "Slava in Ukraine: Surkov’s Hacked Correspondence. Part II"
    },
    "url": "https://theins.ru/politika/34558",
    "date": "2016-10-27",
    "summary": "이 글은 The Insider가 우크라이나 해커들이 공개한 블라디슬라프 수르코프의 해킹 서신을 분석한 두 번째 편이다. 2013년 말부터 크림 병합이 이미 준비되고 있었다는 정황을 서신 내용으로 짚고, 케르치 다리 비용 계산과 우크라이나 언론 장악을 위한 매체·기고자 명단 등을 소개한다. 또한 수르코프와 오간 언론인, 올리가르히, 문화계 인사들의 서신과, 수르코프 주변 인물들이 연루된 것으로 알려진 고급 성매매 관련 도청 기록을 다룬다. 다만 이 기록의 진위와 수르코프의 연루 여부는 본문에서도 확정되지 않은 채 정황 중심으로 서술된다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Моя жена — Россия, и мне стыдно быть куколдом»: как правые придумали альтернативу Шаману и устроили фестиваль в Петербурге - Ostorozhno Media",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“내 아내는 러시아, 내가 쿠콜드라는 것이 부끄럽다”: 우파는 어떻게 샤만의 대안을 만들고 상트페테르부르크에서 페스티벌을 열었나",
      "en": "“My Wife Is Russia, and I’m Ashamed to Be a Cuckold”: How the Right Came Up with an Alternative to Shaman and Held a Festival in St. Petersburg"
    },
    "url": "https://ostorozhno.media/proryv/",
    "date": "2024-07-23",
    "summary": "이 글은 우크라이나 전쟁(SVO)을 지지하는 극우 성향의 '러시아 민족주의 록·랩 페스티벌'을 취재한 기사다. 2024년 7월 상트페테르부르크에서 열린 '루스키 프로리프 2.0'을 다루며, 이를 연 사람들은 알렉산드르 두긴이 이끄는 유라시아청년연합 소속이다. 행사는 1994년 나치즘과 공산주의를 결합한 극우 민족볼셰비키당과 연결된 록 운동 '루스키 프로리프'를 되살리려는 시도로 소개된다. 무대에서는 랩, 슬램 시, 선동적인 노래가 이어졌고 나치를 연상시키는 구호와 가사가 나왔다. 기사는 참가자들이 전쟁 지원을 위한 기부금을 모았다는 점을 함께 전한다. 또한 이 행사가 국가의 공식 홍보를 받는 애국 콘서트들과는 다른, 주류 밖의 극우 문화라는 점을 보여 준다.",
    "tags": [
      "기사",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "war",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Путин. Россия: национальный вопрос / Политика / Независимая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디미르 푸틴. 러시아: 민족 문제",
      "en": "Vladimir Putin. Russia: The National Question"
    },
    "url": "https://www.ng.ru/politics/2012-01-23/1_national.html",
    "date": "2012-01-23",
    "summary": "이 글은 2012년 1월 『독립신문(Независимая газета)』에 실린 블라디미르 푸틴의 기고문으로, 러시아의 민족 문제를 다룬다. 글쓴이는 유럽의 다문화주의가 실패했다고 보고, 러시아는 여러 민족이 함께 사는 역사적 국가이며 러시아 문화를 중심으로 한 \"단일한 문화 코드\"로 묶여 있다고 주장한다. 또한 소련 붕괴 과정의 주권 선언과 분리주의가 나라를 위기로 몰았다고 비판한다. 마지막으로 러시아 민족을 국가를 함께 세우는 중심으로 규정하고, 교육을 통해 공통의 가치와 지식을 길러야 한다고 강조한다.",
    "tags": [
      "기사",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Интервью:: - Борис Ефимович Немцов. Интервью Литпрому.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "보리스 예피모비치 넴초프. 리트프롬 인터뷰",
      "en": "Boris Yefimovich Nemtsov. An Interview with Litprom"
    },
    "url": "https://web.archive.org/web/20160305093833/http://litprom.ru/thread62567.html",
    "date": "",
    "summary": "이 글은 문학·역사 포털 리트프롬(Литпром)의 편집장 예브게니 모리제프가 보리스 넴초프와 나눈 인터뷰를 정리한 기록으로, 2015년 3월에 게재되었다. 넴초프는 주지사 시절 MiG-29 훈련기를 인도에 판매하려고 직접 시험 비행에 나선 일화를 먼저 들려주며, 이 거래로 소콜 공장과 많은 노동자가 어려운 시기를 넘겼다고 말한다. 핵심 주제는 1998년에 이루어진 우주정거장 미르의 통제 폐기로, 그는 1997년 무렵 미르가 수명을 다해 지구로 떨어지고 있었고 러시아 항공우주청장 콥테프도 통제된 하강만이 유일한 방법이라고 했다고 주장한다. 모리제프는 궤도만 올리면 살릴 수 있었고 폐기 자금이 횡령되었을 수도 있다고 반박하지만, 넴초프는 디폴트 직전의 재정난 속에서 수억 달러가 드는 수명 연장은 불가능했으며 우주비행사 바투린도 정거장이 낡아 작업이 어렵다고 전했다고 답한다. 그는 횡령 의혹을 완전히 부정하지는 않으나, 정거장이 아무도 해치지 않고 바다에 떨어진 결과를 근거로 통제 하강이 이루어졌다고 본다.",
    "tags": [
      "기사",
      "넴초프",
      "콥테프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Поглощая тексты, нужно не забывать о диете» — интервью Владислава Суркова | snob.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“텍스트를 집어삼킬 때도 식이 조절을 잊지 말아야 한다”: 블라디슬라프 수르코프 인터뷰",
      "en": "“When Devouring Texts, One Must Not Forget About Diet”: An Interview with Vladislav Surkov"
    },
    "url": "https://snob.ru/culture/kogda-to-ia-byl-sumasshedshim-interviu-vladislava-surkova/",
    "date": "2024-07-15",
    "summary": "이 글은 스닙(Snob)에 실린 블라디슬라프 수르코프와의 인터뷰로, 시 쓰기의 시작과 문학적 뿌리, 그리고 그의 세계관을 다룹니다. 수르코프는 어린 시절 처음 쓴 시와 고등학교 때 쓴 '검은 기수들'을 돌아보며, 사회적 위계 바깥에 서고자 했던 자신의 정체성을 이야기합니다. 그는 독서량이 많지 않다고 밝히면서 카프카와 가스 등 몇몇 작가에 대한 생각을 펼치고, 자유와 체제, 그리고 '사람은 체제 안에서 살아가되 그 안에 완전히 흡수되지는 않을 수 있다'는 관점을 제시합니다. 또한 '폴루오스트로바'라는 음악 프로젝트와 소설 『크렘린의 마법사』에 대한 평가도 짧게 언급되어 있습니다.",
    "tags": [
      "기사",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Я не хочу воевать, я хочу переговоров» Интервью Леонида Невзлина — Meduza",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“나는 싸우고 싶지 않다, 협상을 원한다”: 레오니트 네브즐린 인터뷰",
      "en": "“I Don’t Want to Fight, I Want Negotiations”: An Interview with Leonid Nevzlin"
    },
    "url": "https://meduza.io/feature/2015/09/04/ya-ne-hochu-voevat-ya-hochu-peregovorov#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17266770171316&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fmeduza.io%2Ffeature%2F2015%2F09%2F04%2Fya-ne-hochu-voevat-ya-hochu-peregovorov",
    "date": "2015-09-04",
    "summary": "2015년 메두자(Meduza)에 실린 레오니트 네브즐린(Леонид Невзлин) 인터뷰입니다. 인터뷰는 2014년 헤이그 중재법원이 유코스 주주들에게 500억 달러 배상을 명령하고 유럽인권재판소가 별도의 배상을 인정한 뒤 러시아가 지급을 거부하던 상황을 다룹니다. 네브즐린은 러시아가 이 판결을 이행하지 않을 경우 유럽 사법 체계와의 관계가 어떻게 될지, 그리고 이 문제와 얽힌 피체린 사건을 짚습니다. 그는 전쟁보다 협상을 원한다고 밝히고, 호도르콥스키와 함께 준비했던 교육 및 시민사회 계획을 회고합니다. 이 대담에는 그가 RGGU 총장직을 맡으려 했던 이유, 국제 체포영장 해제 문제, 유코스 파트너들의 공익 활동 구상도 포함되어 있습니다.",
    "tags": [
      "기사",
      "네브즐린",
      "호도르콥스키",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как чистят биографии чиновникам в интернете • Проект.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "인터넷에서 관료들의 이력은 어떻게 세탁되나",
      "en": "How Officials’ Biographies Are Scrubbed Online"
    },
    "url": "https://www.proekt.media/guide/piar-rossiyskikh-chinovnikov/",
    "date": "2024-10-15",
    "archive_date": "2026-12-17",
    "summary": "러시아 독립 매체 '프로예크트'가 러시아 고위 관료들이 인터넷에서 자신들의 과거 기사와 흔적을 지우는 방식을 조사한 탐사 기사입니다. 기사는 2000년대 중반 보도된 뱌체슬라프 볼로딘 하원의장에 관한 성적 지향 관련 기사들이 웹 아카이브와 검색 결과에서 체계적으로 삭제된 사례를 다룹니다. 또한 환경감독청장 스베틀라나 라디오노바가 고가 전세기 이용과 막대한 부동산 보유를 폭로한 나발니 영상 이후, 대리인 명의로 소송을 내 관련 정보의 게재를 막은 경위를 상세히 밝힙니다.",
    "tags": [
      "기사",
      "볼로딘",
      "수르코프",
      "라디오노바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коржаков: Путин меня боялся всегда. Когда стал президентом, даже за руку не здоровался, как будто меня не узнал | Гордон | Gordon",
    "title_lang": "ru",
    "title_tr": {
      "ko": "코르자코프: 푸틴은 늘 나를 두려워했다. 대통령이 되고 나서는 나를 못 알아본 것처럼 악수조차 하지 않았다",
      "en": "Korzhakov: Putin Was Always Afraid of Me. When He Became President, He Wouldn’t Even Shake My Hand, as if He Didn’t Recognize Me"
    },
    "url": "https://gordonua.com/news/politics/korzhakov-putin-menya-boyalsya-vsegda-kogda-stal-prezidentom-dazhe-za-ruku-ne-zdorovalsya-kak-budto-menya-ne-uznal-364786.html#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17288874060962&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fgordonua.com%2Famp%2Fnews%2Fpolitics%2Fkorzhakov-putin-menya-boyalsya-vsegda-kogda-stal-prezidentom-dazhe-za-ruku-ne-zdorovalsya-kak-budto-menya-ne-uznal-364786.html%23amp_tf%3D%25EC%25B6%259C%25EC%25B2%2598%253A%2520%25251%2524s%26aoh%3D17288874060962%26referrer%3Dhttps%253A%252F%252Fwww.google.com",
    "date": "2018-09-20",
    "summary": "옐친 대통령 시절 경호국장을 지낸 알렉산드르 코르자코프가 우크라이나 매체 '고르돈'의 알레시야 바치만과 나눈 인터뷰를 정리한 글입니다. 코르자코프는 푸틴이 자신을 늘 두려워했다고 말하며, 대통령이 된 뒤에는 악수조차 하지 않고 자신을 못 알아보는 것처럼 행동했다고 주장합니다. 인터뷰 진행자가 푸틴에게 코르자코프가 적인지 배신자인지 묻자, 그는 자신이 적에 가깝다고 답합니다. 글은 또 푸틴이 옛 상트페테르부르크 시장 아나톨리 솝차크를 언급할 때 성을 부르지 않으려 하고, 야당 인사 알렉세이 나발니의 이름도 입에 올리지 않는다는 점을 짚습니다.",
    "tags": [
      "기사",
      "푸틴",
      "코르자코프",
      "솝차크",
      "나발니",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коржаков: Золотов пришел ко мне слесарем, гайки крутил. Тогда он тянул на олигофрена, сейчас уже на имбецила | Гордон | Gordon",
    "title_lang": "ru",
    "title_tr": {
      "ko": "코르자코프: 졸로토프는 수리공으로 내게 와서 너트나 조였다. 그때는 저능아 수준이었는데 지금은 이미 백치 수준이다",
      "en": "Korzhakov: Zolotov Came to Me as a Mechanic, Tightening Nuts. Back Then He Passed for a Moron; Now He’s Already Down to an Imbecile"
    },
    "url": "https://gordonua.com/publications/korzhakov-zolotov-prishel-ko-mne-slesarem-gajki-krutil-togda-on-tyanul-na-oligofrena-sejchas-uzhe-na-imbecila-349212.html",
    "date": "2018-09-19",
    "summary": "이 글은 우크라이나 인터넷 매체 'Gordon'이 2018년 9월 19일 공개한 인터뷰로, 옐친 대통령 경호실장을 지낸 알렉산드르 코르자코프가 진행자 알레시아 바츠만과 나눈 대담이다. 코르자코프는 2000년 대선 준비 과정과 옐친 측근들의 역할, 그리고 자신이 말하는 \"푸틴 집권 19년\"의 문제점을 비판적으로 이야기한다. 그는 자신의 책 『악마 2.0』에서 러시아 권력의 막후를 다뤘다고 밝히며, 솝차크 전 상트페테르부르크 시장의 죽음을 둘러싼 책임 문제도 주장한다. 또한 측근 빅토르 졸로토프를 강하게 비난하는 등 대담 전반에 걸쳐 권력 엘리트에 대한 날 선 평가가 담겨 있다.",
    "tags": [
      "기사",
      "코르자코프",
      "옐친",
      "푸틴",
      "졸로토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Пять инфарктов! Куда ты идешь-то?\": Александр Коржаков о Ельцине, выборах 1996 года и президентском \"предательстве\" — RTVI",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“심근경색이 다섯 번이야! 어딜 나가려고?”: 알렉산드르 코르자코프가 말하는 옐친, 1996년 대선, 대통령의 ‘배신’",
      "en": "“Five Heart Attacks! Where Do You Think You’re Going?”: Alexander Korzhakov on Yeltsin, the 1996 Election and Presidential “Betrayal”"
    },
    "url": "https://rtvi.com/news/pyat-infarktov-kuda-ty-idesh-to-aleksandr-korzhakov-o-elczine-vyborah-1996-goda-i-prezidentskom-predatelstve/",
    "date": "2022-12-28",
    "summary": "러시아 RTVI 매체의 「레젠다」 프로그램에서 옐친 대통령의 전 경호실장 알렉산드르 코르자코프가 한 인터뷰입니다. 코르자코프는 옐친의 자살 충동 성향과 1993년 최고회의 의장 하스불라토프, 부통령 루츠코이 제거를 논의했다는 발언 등 내부 일화를 전합니다. 1996년 대선 때 옐친의 출마 거부, 후계자 물색, 그리고 선거 자금 유용 혐의로 자신이 해임된 과정을 \"배신\"이라는 틀로 풀어 설명합니다. 또한 2013년 런던에서 숨진 베레좁스키의 죽음에 대해 자살이라는 입장을 밝히며 관련 추측을 반박합니다.",
    "tags": [
      "기사",
      "코르자코프",
      "옐친",
      "베레좁스키",
      "하스불라토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Охранник Ельцина рассказал об объемах выпиваемого президентом спиртного: Политика: Россия: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "옐친의 경호원, 대통령이 마신 술의 양을 밝히다",
      "en": "Yeltsin’s Bodyguard Reveals How Much Alcohol the President Drank"
    },
    "url": "https://lenta.ru/news/2022/12/28/skolko/",
    "date": "2022-12-28",
    "summary": "1990년대 러시아 대통령 보리스 옐친의 경호실장을 지낸 알렉산드르 코르자코프가 옐친의 음주 습관을 털어놓은 인터뷰를 정리한 글이다. 코르자코프는 옐친이 주말 가족 모임이나 지인들과의 술자리에서 많은 양의 술을 마셨다고 말한다. 일요일에는 술자리가 이어졌고, 다음 날에도 상당한 양을 마셨다고 한다. 그는 옐친과 둘이서 안주 없이 코냑 한 병을 비우기도 했으며, 일부 모임에서는 한 사람이 하루에 3리터에 가까운 술을 마신 적도 있다고 전한다. 옐친이 대통령이 된 뒤에는 음주 빈도가 더 늘었고, 오전 11시쯤 업무가 끝나는 날도 많았다고 한다.",
    "tags": [
      "기사",
      "코르자코프",
      "옐친"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "СМИ обнародовали запись разговора Суркова и Медведчука: об обмене пленными и Крыме | 24 Канал",
    "title_lang": "ru",
    "title_tr": {
      "ko": "언론, 수르코프와 메드베드추크의 대화 녹음 공개: 포로 교환과 크림에 관하여",
      "en": "Media Publish Recording of a Conversation Between Surkov and Medvedchuk: On the Prisoner Exchange and Crimea"
    },
    "url": "https://24tv.ua/ru/zapis-razgovora-surkova-medvedchuka-o-chem-govorili-krym-novosti_n1552886",
    "date": "2021-02-25",
    "archive_date": "2025-08-10",
    "summary": "2021년 2월 우크라이나 매체 Censor.NET에 공개된, 수르코프와 메드베드추크의 통화 녹음을 다룬 24 Kanal 기사입니다. 두 사람은 우크라이나 점령 크림반도로의 전력 공급 입찰과 전쟁 포로 교환 문제를 주로 이야기합니다. 메드베드추크는 러시아 기업 인테르 RAO와 그 계열사가 입찰을 따낼 것이라고 말하며, 계약을 맺기 위해 대통령과도 상의했다고 전합니다. 포로 교환에 대해서는 포로로샤첸코 대통령이 메드베드추크에게 임무를 맡겼다고 설명하고, 수치 차이가 크다는 문제도 언급합니다. 대화 말미에는 수르코프가 포로셴코에게 자신이 좋은 사람이라고 전해 달라고 부탁하는 장면도 나옵니다.",
    "tags": [
      "기사",
      "수르코프",
      "메드베드추크"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "war"
    ]
  },
  {
    "category": "러시아어",
    "title": "Киберхунта передаёт привет Суркову",
    "title_lang": "ru",
    "title_tr": {
      "ko": "키베르훈타가 수르코프에게 인사를 전한다",
      "en": "CyberHunta Sends Its Regards to Surkov"
    },
    "url": "https://archive.md/2016.11.03-135112/http://cyberhunta.com/news/kiberhunta-peredaet-privet-surkovu/",
    "date": "",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ],
    "topics": [
      "surkov",
      "net"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Плохой ученик Лимонова». История Захара Прилепина — от службы в ОМОН и членства в НБП до одного из главных пропагандистов войны — Новая газета Европа",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“리모노프의 나쁜 제자”: 자하르 프릴레핀 이야기 – 특수경찰(ОМОН) 복무와 민족볼셰비키당 활동에서 전쟁의 대표 선전가가 되기까지",
      "en": "“Limonov’s Bad Pupil”: The Story of Zakhar Prilepin, from Service in the OMON and Membership in the NBP to One of the War’s Leading Propagandists"
    },
    "url": "https://novayagazeta.eu/articles/2023/05/06/plokhoi-uchenik-limonova",
    "date": "2023-05-06",
    "summary": "이 글은 노바야 가제타 유럽이 2023년 5월 6일에 게재한 기사로, 작가 자하르 프릴레핀의 이력을 다룹니다. 기사는 그가 OMON(특수경찰) 복무와 민족볼셰비키당(NBP) 활동을 거쳐 작가가 되었고, 이후 전쟁을 지지하는 정치인으로 변해 간 과정을 추적합니다. 2023년 5월 그가 탄 차량이 폭발해 운전사 알렉산드르 슈빈이 숨진 사건도 함께 언급됩니다. 본문은 그가 2010년 푸틴의 퇴진을 요구한 공개서한에 서명했던 시기, 리모노프와의 관계, 소설 『산키야』와 그 무대화 등을 자세히 다룹니다. 특히 크림반도 병합 이후 국영 방송에서 활동하며 친정부 입장을 강화한 흐름을 비중 있게 짚습니다.",
    "tags": [
      "기사",
      "리모노프",
      "프릴레핀",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "КРОУЛИ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "크롤리",
      "en": "Crowley"
    },
    "url": "https://web.archive.org/web/19990219131920/http://arct.hypermart.net/zver.htm",
    "date": "",
    "summary": "이 글은 두긴이 쓴 글로, 오컬티스트 알리스터 크롤리를 전통주의(트래디셔널리즘)의 시각에서 평가한 논문입니다. 글쓴이는 르네 게농과 율리우스 에볼라 등 전통주의자들이 크롤리를 어떻게 바라보았는지 정리하면서, 그를 단순한 사탄주의자로 치부하기 어려운 복합적인 인물로 봅니다. 핵심 논지는 기독교 전통의 창조론적 관점과 크롤리의 현현주의(manifestationism), 즉 인간과 신의 본질적 동일성을 주장하는 입장이 대립한다는 것입니다. 글쓴이는 크롤리가 개신교 가정에서 자라 그 신앙을 정면으로 뒤집은 결과로 자신의 교의를 세웠다고 분석합니다.",
    "tags": [
      "책·논문",
      "두긴",
      "크롤리"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "ТЕКСТЫ И ДОКУМЕНТЫ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "텍스트와 문서",
      "en": "Texts and Documents"
    },
    "url": "https://web.archive.org/web/19981202040606/http://gelios.hypermart.net/texts.htm",
    "date": "",
    "summary": "이 페이지는 러시아 철학자 알렉산드르 두긴(Дугин)의 글 목록을 모아 둔 1998년 웹아카이브 페이지로, 그가 운영하던 출판사 '아르크토게야(Арктогея)'의 자료실에 해당합니다. 목록에는 '신민족볼셰비즘', '유라시아주의', '지정학', '전통주의', '크로와 반(反)서구 담론' 등 그의 주요 주제를 다룬 논문과 에세이, 인터뷰, 원탁회의 기록의 제목이 나열되어 있습니다. 또한 르네 게농, 율리우스 에볼라, 구스타프 마이링크 같은 전통주의 사상가와 여러 동시대 인물을 다룬 글의 제목도 포함되어 있습니다. 다만 본문은 글의 내용이 아니라 목록과 출판사 연락처, 이동 안내로 이루어져 있어, 개별 글의 논지를 이 페이지만으로 파악하기는 어렵습니다.",
    "tags": [
      "사이트",
      "두긴",
      "마이링크",
      "게농",
      "에볼라"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://www.gayru.info/news/rainbow/2018/11/18-39348.htm",
    "title_lang": "",
    "url": "https://www.gayru.info/news/rainbow/2018/11/18-39348.htm",
    "date": "2018-11-18",
    "summary": "예전에 러시아 게이 문화를 다루던 유명한 사이트였으나, 지금은 스팸 사이트로 바뀌었습니다. 원래 내용은 사본 보기에서 찾아보세요.",
    "tags": [
      "기사"
    ],
    "dead": "keep",
    "topics": [
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Падение Ельцина с моста»: Комикс о (полу)реальном событии - Enter",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「옐친의 다리 추락」: (반쯤) 실제 사건을 다룬 만화",
      "en": "“Yeltsin’s Fall from the Bridge”: A Comic About a (Semi-)Real Event"
    },
    "url": "https://entermedia.io/weekend/padenie-eltsina-s-mosta-komiks-o-polu-realnom-sobytii/",
    "date": "2021-03-31",
    "summary": "1989년 9월 28일 모스크바강 다리에서 떨어진 옐친 사건을 소재로 한 만화 소개 글입니다. 사건의 실제 경위는 확실하지 않지만, 이 일은 소련 최고 소비에트 회의에서 논의될 만큼 사회적 주목을 받았고 위키백과 문서까지 만들어졌습니다. 글쓴이 비탈리 테를레츠키는 이 문서를 바탕으로 여러 가상의 경위를 그린 만화를 냈습니다. 이 글은 그중 내무부 장관 버전을 짧게 실은 것이며, 전체 만화는 온라인으로 주문할 수 있다고 안내합니다.",
    "tags": [
      "기사",
      "옐친",
      "테를레츠키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "art_post"
    ]
  },
  {
    "category": "영어",
    "title": "In conclusion, the two co-authors of “Prison and Freedom” have some different views on Misha-Slava relationship(perhaps there... – @khodorkovskaya on Tumblr",
    "title_lang": "en",
    "title_tr": {
      "ko": "결론적으로 『감옥과 자유』의 두 공저자는 미샤와 슬라바의 관계를 조금 다르게 본다(아마도…",
      "ru": "В итоге у двух соавторов книги «Тюрьма и воля» несколько разные взгляды на отношения Миши и Славы (возможно…"
    },
    "url": "https://www.tumblr.com/khodorkovskaya/149462125930/alleydetour-in-conclusion-the-two-co-authors?source=share",
    "date": "2016-08-25",
    "summary": "이 글은 러시아 저널리스트 게보르키얀과 나중에 대통령 행정실에 들어간 블라디슬라프 수르코프가 호도르콥스키(미샤)와 맺었던 관계를 두고, 두 공동 저자 『감옥과 자유』에 담긴 서로 다른 서술을 비교한 틈새 메모입니다. 1997년 수르코프의 사임이 돈 문제 때문이 아니라는 호도르콥스키와 수르코프의 말과, 네프즐린의 다른 설명이 어긋난다는 점을 짚고 있습니다. 또 2000년대 초 호도르콥스키가 수르코프에게 동업을 제안했고 수르코프가 이를 받아들였다는 게보르키얀의 서술과, 수르코프가 거절했다는 호도르콥스키 쪽 주장을 대조합니다. 글쓴이는 게보르키얀이 처음에는 이들에 대해 잘 알지 못했던 것으로 보인다고 덧붙입니다.",
    "tags": [
      "게시물",
      "호도르콥스키",
      "수르코프",
      "게보르키얀",
      "네브즐린"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Фото - Google Drive",
    "title_lang": "ru",
    "title_tr": {
      "ko": "사진",
      "en": "Photos"
    },
    "url": "https://drive.google.com/drive/folders/1Y1E3K2dlSQUpITGrW7pz8xOUDjCMREWr",
    "date": "",
    "summary": "'푸틴의 궁전'으로 불린 저택의 내부 사진과 구조도를 모아 둔 구글 드라이브 폴더입니다.",
    "tags": [
      "사이트",
      "푸틴"
    ],
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мы побывали в гостях у Путина | Дворец для Путина",
    "title_lang": "ru",
    "title_tr": {
      "ko": "푸틴의 집에 다녀왔습니다",
      "en": "We Paid a Visit to Putin’s Place"
    },
    "url": "https://palace.navalny.com/",
    "date": "",
    "summary": "푸틴이 드레스덴 근무 시절부터 상트페테르부르크 시청을 거치며 재산을 쌓아 온 과정을 추적한 나발니 조사팀의 탐사 보도다. 글은 푸틴의 측근, 옛 동창, 은행 설립 과정 등을 근거로 그의 비자금이 오랜 친구들을 통해 관리된다고 주장한다. 또한 수출 라이선스와 항만 이권, 가즈프롬 등 국영기업과 얽힌 뇌물 의혹을 구체적인 인물과 사례로 제시한다.",
    "tags": [
      "기사",
      "푸틴",
      "나발니"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "VK Видео — смотреть онлайн бесплатно",
    "title_lang": "ru",
    "url": "https://vk.com/video227911657_456239023?list=68402a035307f3586d",
    "date": "",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "одежда егора",
    "title_lang": "ru",
    "title_tr": {
      "ko": "예고르의 옷",
      "en": "Yegor’s Clothes"
    },
    "url": "https://vk.com/topic-181642_39006366",
    "date": "",
    "summary": "예고르 레토프가 입었던 옷에 관해 이야기하는 VK 페이지입니다.",
    "tags": [
      "게시물",
      "예고르 레토프"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "영어",
    "title": "Mikhail Khodorkovsky: How Do You Slay a Dragon? - Mikhail Khodorkovsky",
    "title_lang": "en",
    "title_tr": {
      "ko": "미하일 호도르콥스키: 용을 어떻게 죽이는가?",
      "ru": "Михаил Ходорковский: как убить дракона?"
    },
    "url": "https://khodorkovsky.com/resources/mikhail-khodorkovsky-how-do-you-slay-a-dragon/",
    "date": "2022-11-10",
    "summary": "호도르콥스키가 쓴 『Как убить дракона?』(용을 어떻게 죽이는가)는 러시아 정치 변화를 위한 실천 지침을 담은 책입니다. 저자는 체제 변화가 가능해질 때 나라에 필요한 구체적 행동 계획을 제시하려 합니다. 러시아 역사의 순환, 즉 혁명이 또 다른 독재로 이어지는 악순환을 끊어야 한다는 문제의식이 깔려 있습니다. 저자는 혁명이 불가피하다고 보면서도 혁명을 거리 투쟁이나 건물 점거와 같은 것으로 보지 않고, 사회 전체가 겪는 시련으로 이해합니다. 영문판은 스티븐 달지엘이 번역했으며, 책의 마지막 장은 정의와 자비 가운데 무엇을 택할지라는 도덕적 선택을 다룹니다.",
    "tags": [
      "기사",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курёхин (интервью) // \"Новый смысл\", 9 июля 2012 года: ed_limonov — LiveJournal",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠료힌 (인터뷰) // 「노비 스미슬」(새로운 의미), 2012년 7월 9일",
      "en": "Sergey Kuryokhin (Interview) // “Novy Smysl” (New Meaning), July 9, 2012"
    },
    "url": "https://ed-limonov.livejournal.com/625350.html",
    "date": "2025-02-23",
    "archive_date": "2025-02-23",
    "summary": "1995년 가을 에두아르트 리모노프 측 기자 이 블로그 글쓴이가 음악가 세르게이 쿠료힌과 나눈 인터뷰 원문입니다. 쿠료힌은 1995년 5월 민족볼셰비키당(NBP)에 대한 공감을 밝혔고, 그 이유를 정치적 선택이 감정이 아니라 사유에서 나왔다고 설명합니다. 그는 당이 국가 문제와 민족 문제를 함께 다루는 사상을 갖고 있다고 보며, 나치즘과 민족주의를 구별해야 한다고 말합니다. 파시즘의 사상사적 측면을 객관적으로 연구해야 한다는 주장도 담겨 있습니다. 인터뷰의 원래 기사는 신문 「스메나」에 크게 줄여 실렸고, 이 글은 전체 원문을 17년 뒤 다시 공개한 것입니다.",
    "tags": [
      "게시물",
      "리모노프",
      "쿠료힌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов об антиутопии Оруэлла: halfaman — LiveJournal",
    "title_lang": "ru",
    "title_tr": {
      "ko": "오웰의 디스토피아를 말하는 에두아르트 리모노프",
      "en": "Eduard Limonov on Orwell’s Dystopia"
    },
    "url": "https://halfaman.livejournal.com/990305.html",
    "date": "2012-10-16",
    "archive_date": "2017-04-15",
    "summary": "에두아르트 리모노프가 조지 오웰의 소설 『1984』를 다시 읽고 쓴 비평 글이다. 주인공 윈스턴 스미스의 줄거리를 짚으면서 리모노프는 이 소설이 설정한 미래 사회가 실은 1940년대 독일, 스탈린 시기 소련 같은 과거의 역사에서 빌려 온 요소로 가득하다고 지적한다. 텔레스크린과 뉴스피크 같은 장치도 리모노프가 보기에 미래를 그린 것이라기보다 당대 기술과 언어 흐름의 연장에 가깝다. 그는 외부적 폭력만으로 체제를 묘사한 점, 인물들이 설득력 없는 악당으로 그려진 점, 전반적으로 대중소설 같은 감상적 구조를 들어 이 작품의 문학적 완성도를 낮게 평가한다.",
    "tags": [
      "게시물",
      "리모노프",
      "오웰"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Национал-большевизм: конец темы | КПРФ.ру — официальный сайт КПРФ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "민족볼셰비즘: 주제의 끝",
      "en": "National Bolshevism: End of the Topic"
    },
    "url": "https://kprf.ru/projects/left/internal/31237.html",
    "date": "2005-02-21",
    "summary": "1994년 창당된 민족볼셰비키당(НБП)의 이념과 변화를 다룬 글로, KPRF 공식 사이트에 실린 평론입니다. 글쓴이는 이 당이 알렉산드르 두긴의 이념과 에두아르트 리모노프의 대중 동원이 결합된 조직이었다고 봅니다. 1990년대 후반 두긴과 그 계열이 당을 떠나 '에브라지이스트보(유라시아주의)'로 옮겨 가면서 국민볼셰비즘은 사실상 끝났다고 주장합니다. 이후 리모노프의 당은 체제에 맞서는 무조건적 반대 세력으로 굳어졌고, 글쓴이는 이를 '리모노프슈치나'라 부르며 비판합니다.",
    "tags": [
      "기사",
      "리모노프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90",
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "К годовщине смерти Курёхина вспомнил прекрасный кадр, буквально…: pamupe_cc — LiveJournal",
    "title_lang": "ru",
    "title_tr": {
      "ko": "쿠료힌의 기일을 맞아 멋진 사진 한 장이 떠올랐다, 말 그대로…",
      "en": "On the Anniversary of Kuryokhin’s Death, I Remembered a Wonderful Shot, Literally…"
    },
    "url": "https://pamupe-cc.livejournal.com/821848.html",
    "date": "",
    "summary": "",
    "tags": [
      "게시물",
      "쿠료힌"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Из жизни будущего списка Forbes. Как Березовский и Авен с Путиным встречались | Forbes.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "미래 포브스 명단에 오를 이들의 삶에서: 베레좁스키와 아벤은 푸틴을 어떻게 만났나",
      "en": "From the Life of the Future Forbes List: How Berezovsky and Aven Met with Putin"
    },
    "url": "https://www.forbes.ru/milliardery/351909-iz-zhizni-budushchego-spiska-forbes-kak-berezovskiy-i-aven-s-putinym-vstrechalis",
    "date": "2017-11-01",
    "archive_date": "2024-04-09",
    "summary": "포브스 러시아에 실린 이 글은 표트르 아벤이 쓴 책 『베레좁스키의 시대』의 일부를 소개하는 발췌문입니다. 아벤은 1990년대 가장 영향력 있던 사업가 베레좁스키의 삶과 죽음을 다룬 대형 멀티미디어 프로젝트를 구상했고, 이 책과 영화는 당대 주요 인물들과의 수십 건의 인터뷰를 바탕으로 합니다. 발췌 부분의 중심은 베레좁스키와 푸틴의 첫 만남 일화입니다. 아벤이 서방 투자자를 찾던 베레좁스키를 위해 미국 사업가들과 오클라호마 주지사를 데려와 당시 상트페테르부르크 시장 솝차크와의 면담을 잡았는데, 점심 자리에서 과음한 베레좁스키가 엉뚱한 자리에 앉더니 이내 잠들어 버렸다고 합니다. 이를 지켜본 푸틴은 작별 때 두 사람과 악수도 하지 않았고, 아벤에게 더는 연락하지 말며 \"그 그루지야인\"은 도시에 나타나지 말라고 말했다고 전합니다. 글은 이 일화를 훗날 베레좁스키가 권력에서 밀려난 원인으로 보지 않고, 새 시대에 맞지 않았던 그의 모험가적 기질이 결국 런던에서 러시아의 혁명을 꾀하게 만들었다고 평가합니다.",
    "tags": [
      "기사",
      "베레좁스키",
      "푸틴",
      "아벤",
      "솝차크"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Почему крайне правые считают Сороса злодеем и при чем тут \"еврейский заговор\"? - BBC News Русская служба",
    "title_lang": "ru",
    "title_tr": {
      "ko": "극우는 왜 소로스를 악당으로 여기며, ‘유대인 음모’는 무슨 상관인가?",
      "en": "Why Does the Far Right Consider Soros a Villain, and What Does the “Jewish Conspiracy” Have to Do with It?"
    },
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/features-49623563.amp?amp_gsa=1&amp_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17430105713286&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Ffeatures-49623563",
    "date": "2019-09-08",
    "summary": "미국 극우 진영이 조지 소로스를 악의 중심으로 몰아가는 이유와 '유대인 음모론'이 어떻게 얽히는지를 BBC 러시아어판이 추적한 기사입니다. 2018년 소로스 자택으로 폭발물 소포가 배달된 사건과 이를 둘러싼 음모론 확산을 다룹니다. 이어 1992년 영국 파운드 매도 사건, 2017년 샬러츠빌 충돌, 2018년 이민 행렬 음모론과 피츠버그 유대교 회당 총격 사건까지 음모론이 현실의 폭력으로 이어진 사례를 짚습니다. 기사는 소로스를 공격하는 정치 지도자와 극우 매체들의 주장에 근거가 부족하다는 점도 함께 전합니다.",
    "tags": [
      "기사",
      "소로스"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world",
      "occult"
    ]
  },
  {
    "category": "영어",
    "title": "The Finkelstein Formula - True Story Award",
    "title_lang": "en",
    "title_tr": {
      "ko": "핑컬스타인 공식",
      "ru": "Формула Финкельштейна"
    },
    "url": "https://web.archive.org/web/20221028114132/https://truestoryaward.org/story/230",
    "date": "2019-01-01",
    "summary": "아서 핑컬스타인은 레이건과 네타냐후의 선거 승리를 도운 정치 자문가로, 이 글은 그가 조지 소로스를 겨냥해 벌인 네거티브 캠페인의 내막을 다룬 기사입니다. 글은 소로스에 대한 온라인 음모론이 어떻게 만들어졌는지를 추적합니다. 소로스의 재단은 세계적인 자선 활동을 펼쳐 왔지만, 그를 둘러싼 허위 주장이 소셜미디어에서 퍼지며 혐오의 대상이 되었다고 설명합니다. 핑컬스타인의 방식은 유권자의 두려움을 자극하고, 상대의 지지를 무너뜨리기 위해 상대를 공격하는 것이었습니다. 글은 이 기법이 1996년 이스라엘 선거와 이후 유럽 정치로 이어진 과정을 보여 줍니다. 또한 핑컬스타인과 함께 일한 조지 엘리 번바움이 이 전략을 유럽으로 확장하는 데 관여했다는 내용을 소개합니다.",
    "tags": [
      "기사",
      "소로스",
      "핑컬스타인",
      "번바움"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "ВТОРОЕ ПРИШЕСТВИЕ БЕСОВ ИЗ ШИЗОИДНОГО ПОДПОЛЬЯ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "분열증적 지하에서 온 악령들의 재림",
      "en": "The Second Coming of the Demons from the Schizoid Underground"
    },
    "url": "https://flb.ru/6/4305.html",
    "date": "2020-12-21",
    "summary": "작성자: ЧЕЛНОКОВ АЛЕКСЕЙ\n날짜: 2020/12/21\n\n1997년 『레이츠(Лица)』에 실린 글을 2020년 FLB가 다시 게재한 기사로, 러시아 극우 사상가 알렉산드르 두긴과 그가 속했던 모스크바 보헤미안 서클 '남진스키 골목(Южинский переулок)'을 다룹니다. 글은 두긴이 '차리그라드' 방송사 편집장으로서 2021년 두마 선거에 개입하려는 계획과, 과거 심리학자 집안의 유리 마믈레예프 주변에 모였던 '지하 집단'의 기이한 행적을 대비하며 서술합니다. 특히 예브게니 골로빈이 주도한 '검은 SS 기사단' 같은 조직이 나치식 위계와 의례를 모방했던 일화를 소개하며, 이 인물들이 이후 정치 활동으로 이어졌음을 짚습니다.",
    "tags": [
      "기사",
      "두긴",
      "골로빈",
      "말로페예프",
      "마믈레예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Я приду, но только с Дугиным»: как Сергей Курехин стал ведущим лучшей радиопередачи 1990-х — Нож",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“가겠다, 단 두긴과 함께라면”: 세르게이 쿠료힌은 어떻게 1990년대 최고의 라디오 프로그램 진행자가 되었나",
      "en": "“I’ll Come, but Only with Dugin”: How Sergey Kuryokhin Became the Host of the Best Radio Show of the 1990s"
    },
    "url": "https://knife.media/radio-kuryokhin/",
    "date": "2020-12-05",
    "summary": "작성자: Довлетбий Тхагапсо\n날짜: 5 декабря 2020\n\n세르게이 쿠료힌이 1990년대 최고의 라디오 프로그램 진행자가 된 과정을 다룬 글이다. 글쓴이는 쿠료힌이 1996년 봄 '라디오-1 페테르부르크'에서 디제이 알렉산드르 우스티노프와 함께 진행한 방송을 소개한다. 방송에는 바시로프, 프리고프 등 여러 게스트가 출연했다. 본문에는 게스트를 바꿔 가며 이어진 여덟 편의 방송 내용을 정리한 목록이 실려 있다. 쿠료힌은 같은 해 5월 심장 육종 진단을 받고 7월 초 세상을 떠났다.",
    "tags": [
      "기사",
      "쿠료힌",
      "두긴",
      "바시로프",
      "프리고프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Юрий Мамлеев. Шатуны // Мамлеев Ю. В. Собрание сочинений.",
    "title_lang": "ru",
    "title_tr": {
      "ko": "유리 마믈레예프 『샤투니』 // 유리 마믈레예프 전집",
      "en": "Yuri Mamleev, “Shatuny” // Yuri Mamleev, Collected Works"
    },
    "url": "https://rvb.ru/20vek/mamleev/01prose/1novels/1shatuny/01.htm",
    "date": "",
    "summary": "유리 마믈레예프의 장편 『샤투니(Шатуны)』에 대한 여러 평론과 글을 모은 페이지입니다. 소설은 살인을 통해 대화를 시도하는 청년 표도르 소노프가 마을 사람들과 '형이상학' 모임을 거치며 겪는 이야기를 그립니다. 평론들은 작품의 기괴하고 극단적인 묘사, 영적 죽음과 자아 중심적 의식에 대한 해석을 두고 엇갈린 평가를 내립니다. 특히 예고르 나긴의 서문과 예브게니 고르니의 분석, 알렉산드르 두긴의 글을 통해 이 작품이 1960년대 비순응주의 지하 문화와 맞닿아 있다는 점을 짚습니다.",
    "tags": [
      "책·논문",
      "마믈레예프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Что выгодно \"Менатепу\", то выгодно России // Сегодня это звучит слишком дерзко. А завтра? - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘메나테프’에 이로운 것은 러시아에도 이롭다 // 오늘은 너무 대담하게 들린다. 내일은?",
      "en": "What’s Good for Menatep Is Good for Russia // Today It Sounds Too Bold. And Tomorrow?"
    },
    "url": "https://www.compromat.ru/page_20055.htm",
    "date": "1993",
    "archive_date": "2023-10-04",
    "summary": "작성자: © \"Столица\", №16 (126)\n날짜: 1993\n\n1993년 『스톨리차』 16호에 실린 대담으로, 은행 '메나테프'의 홍보 책임자 블라디슬라프 수르코프가 은행의 성장 배경과 경영 철학을 밝힌 내용입니다. 그는 은행의 급성장을 두고 공산당 자금이나 서방 투자자, 국가보안위원회(KGB)의 도움이라는 소문이 떠돌았지만 모두 근거가 없으며, 정직한 사업으로 번 돈이라고 주장합니다. 은행은 고객의 예금을 다루는 만큼 신뢰와 책임이 중요하고, 소규모 은행의 사기 위험과 국민의 금융 지식 부족도 함께 지적합니다. 끝부분에서는 해외에서의 신뢰와 다보스 포럼 초청을 언급하며, 러시아의 얼굴은 기업이 만들어야 한다는 주장을 펼칩니다.",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Менатеп\" был создан на партийные деньги, а крышу ему предоставил Квантришвили // Участие госструктур СССР и России в создании и развитии МФО \"МЕНАТЕП\" - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘메나테프’는 당의 돈으로 세워졌고 뒤는 크반트리시빌리가 봐주었다 // 금융 그룹 ‘메나테프’(МФО)의 설립과 성장에 소련과 러시아 국가기관이 한 역할",
      "en": "Menatep Was Created with Party Money, and Kvantrishvili Provided Its “Roof” // The Role of Soviet and Russian State Agencies in the Creation and Development of the Menatep Financial Group"
    },
    "url": "https://www.compromat.ru/page_9957.htm",
    "date": "1997",
    "archive_date": "2024-04-16",
    "summary": "작성자: © Из \"Базы данных СБ Группы \"Мост\"\n날짜: 1997\n\n이 페이지는 러시아 정보 사이트 Compromat.ru에 실린 1997년 조사 기사로, 금융 기관 MFO \"MENATEP\"(메나테프)의 설립과 성장 과정에서 국가 기관이 어떤 역할을 했는지를 다룹니다. 기사는 미하일 호도르콥스키가 1986년 과학기술 협동조합 형태로 시작한 조직이 1990년 은행 설립으로 이어졌다고 설명합니다. 그 과정에서 소련 국가은행 쪽 인맥, 고르바초프 측 관계, 당 자금 환전 등이 거론됩니다. 또한 1992~1994년 에너지 장관 및 정부 인사들과의 관계, 정치 자금 지원, 로비 조직 구성 등 러시아 연방 차원의 우호적 관계도 서술합니다. 다만 이는 익명의 출처와 \"소문\", \"관측\" 형식의 주장이 많아 사실 확인이 충분하지 않은 주장으로 보는 것이 적절합니다.",
    "tags": [
      "기사",
      "호도르콥스키",
      "크반트리시빌리"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курехин и пределы романтизма - 2 (Петр Лебедев) / Проза.ру",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠료힌과 낭만주의의 한계 2 (표트르 레베데프)",
      "en": "Sergey Kuryokhin and the Limits of Romanticism – 2 (Pyotr Lebedev)"
    },
    "url": "https://proza.ru/2008/07/15/283",
    "date": "2008",
    "summary": "작성자: Петр Лебедев\n날짜: 2008\n\n이 글은 작가 페트르 레베데프가 쓴 쿠료힌 관련 에세이 2편으로, 러시아 문학·사상 블로그 플랫폼 Proza.ru에 2008년에 올라왔습니다. 글쓴이는 낭만주의가 신비주의·오컬트, 나아가 전체주의로 변질되는 문제를 논합니다. 세르게이 쿠료힌의 '새로운 마법사' 선언과 괴테·클링거의 『파우스트』를 비교하며, 진정한 창작의 낭만과 오컬트적 의지주의를 구분합니다. 이어서 니콜라이 바빌로프와 리센코, 스탈린 체제 아래의 과학을 예로 들어, 국가가 오컬트에 기울 때 학문이 어떻게 왜곡되는지 설명합니다.",
    "tags": [
      "게시물",
      "쿠료힌",
      "레베데프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Афиша Волна: «Возможно, я самый серьезный человек в мире — после Ленина» – Архив",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“어쩌면 나는 레닌 다음으로 세상에서 가장 진지한 사람일지도 모른다”",
      "en": "“Perhaps I Am the Most Serious Person in the World – After Lenin”"
    },
    "url": "https://daily.afisha.ru/archive/volna/archive/kuryokhin_usa/",
    "date": "2012-06-22",
    "summary": "작성자: Александр Кушнир\n날짜: 22 июня 2012\n\n1988년 가을 세르게이 쿠료힌이 미국 순회공연을 떠난 과정을 다룬 글로, 알렉산드르 쿠시니르의 책 『세르게이 쿠료힌: 러시아 록의 미친 기계』에서 발췌한 두 장입니다. 쿠료힌은 피아니스트로서 샌프란시스코와 쿰브와 재즈 센터에서 공연했고, 현지 재즈 연주자들과 즉흥 무대를 꾸몄습니다. 이 여행을 계기로 기타리스트 헨리 카이저와의 음반 작업과 플루티스트 딘 에번슨과의 교류가 이어졌고, 에번슨의 애리조나 집에서 녹음된 피아노 즉흥곡 음반 『Morning Exercises in the Nuthouse』도 나왔습니다. 글은 이 음반의 성격과 제작 경위에 대한 저자의 추측도 함께 담고 있습니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "쿠시니르"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курехин: «Все, что я говорю, — чистая правда» | Colta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠료힌: “내가 하는 말은 모두 순수한 진실이다”",
      "en": "Sergey Kuryokhin: “Everything I Say Is the Pure Truth”"
    },
    "url": "https://www.colta.ru/articles/music_modern/17133-sergey-kurehin-vse-chto-ya-govoryu-chistaya-pravda",
    "date": "2018-01-23",
    "summary": "작성자: Андрей Бухарин, Татьяна Байдакова\n날짜: 23 ЯНВАРЯ 2018\n\n1995년 페테르부르크 음악가 세르게이 쿠료힌과 나눈 미발표 인터뷰 기록이다. 이 기록은 콜타(Colta.ru)가 2018년 1월 23일에 공개했으며, 저널리스트 안드레이 부하린의 해설이 함께 실려 있다. 쿠료힌은 자신이 하는 말이 모두 사실이라고 강조하며, 앨리스터 크롤리의 신비주의와 영국 런던의 전위 음악 집단을 중요한 관심사로 이야기한다. 그는 페테르부르크의 신비주의적 역사를 다뤄 볼 생각도 있다고 밝히는데, 1703년 도시 설립과 독일 신비주의에 얽힌 해석이 그 근거로 제시된다. 대화 전체에서 그는 음악, 정치적 급진주의, 의식의 변화를 다루는 여러 프로젝트에 깊이 관여하고 있었음을 드러낸다.",
    "tags": [
      "기사",
      "쿠료힌",
      "크롤리"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre",
      "occult"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путем немыслимой свободы | Colta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "상상할 수 없는 자유의 길로",
      "en": "By the Path of Unthinkable Freedom"
    },
    "url": "https://www.colta.ru/articles/society/11639-putem-nemyslimoy-svobody",
    "date": "2016-07-05",
    "summary": "작성자: Денис Куренов\n날짜: 5 ИЮЛЯ 2016\n\n세르게이 쿠료힌 (Сергей Курехин) 의 '두 번째 삶'을 소재로 한 텍스트 어드벤처 메타시뮬레이터 '쿠료힌: 두 번째 삶'을 만든 철학자 미하일 쿠르토프와의 2016년 인터뷰입니다. 쿠르토프는 이 작품을 시뮬레이션의 가능성을 탐구하는 실험으로 설명하며, 전자문학이 인터넷 블로그와 소셜 네트워크 속에서 이미 넓게 확장되어 있다고 주장합니다. 그는 쿠료힌의 핵심 개념이 '포스트모던의 뒤를 잇는 비인간 주체'와 '시뮬레이션의 시뮬레이션'인 메타시뮬레이션이라고 보며, 이를 쿠료힌 특유의 '제3의 길'로 해석합니다. 인터뷰는 쿠료힌의 음악과 방송 활동도 같은 맥락에서 읽을 수 있다고 덧붙입니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "쿠르토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Алексей Юрчак. Критическая эстетика в период распада империи: «метод Пригова» и «метод Курехина» | syg.ma",
    "title_lang": "ru",
    "title_tr": {
      "ko": "알렉세이 유르착. 제국 붕괴기의 비판적 미학: ‘프리고프의 방법’과 ‘쿠료힌의 방법’",
      "en": "Alexei Yurchak. Critical Aesthetics in the Period of the Empire’s Collapse: “Prigov’s Method” and “Kuryokhin’s Method”"
    },
    "url": "https://syg.ma/@daria-pasichnik/alieksiei-iurchak-kritichieskaia-estietika-v-pieriod-raspada-impierii-mietod-prighova-i-mietod-kuriekhina",
    "date": "2015-09-08",
    "summary": "작성자: Daria Pasichnik\n날짜: 2015/09/08\n\n알렉세이 유르착이 소련 해체기의 비판적 미학을 다룬 글로, 본인이 밝히듯 더 깊은 연구가 필요한 주제에 대한 예비 메모입니다. 그는 드미트리 프리고프가 쓴 '과잉 동일시' 방법, 곧 지배 이데올로기의 말을 그대로 흉내 내며 그 안에서 균열을 드러내는 방식의 정치적 계보를 추적합니다. 이 방법을 체제 바깥에서 하는 비판이 아니라, 이데올로기적 언어가 만들어지고 퍼지는 과정에 안에서 참여하는 일로 읽습니다. 1980년에 쓴 프리고프의 「부고」는 푸시킨이나 톨스토이 같은 고전 작가를 당 지도부 인사처럼 애도하는 글인데, 영원불변해 보이면서 동시에 늙어 가던 후기 소련 상징 체제의 역설을 보여 줍니다. 이를 1983년 레닌그라드의 한 연구소 콤소몰 위원회 사람들이 동료 생일에 장난삼아 쓴 공문서 「지시」와 비교하고, 끝에서 세르게이 쿠료힌의 방법과도 견주어 볼 것을 예고합니다.",
    "tags": [
      "책·논문",
      "유르착",
      "프리고프",
      "쿠료힌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей КУРЁХИН: «Национал-большевизм – это свежий ветер и подвижничество» – Жвания.RU",
    "title_lang": "ru",
    "title_tr": {
      "ko": "세르게이 쿠료힌: “민족볼셰비즘은 신선한 바람이자 헌신이다”",
      "en": "Sergey Kuryokhin: “National Bolshevism Is a Fresh Wind and Selfless Devotion”"
    },
    "url": "https://jvania.ru/sergej-kuryohin-naczional-bolshevizm-eto-svezhij-veter-i-podvizhnichestvo/",
    "date": "1995-05",
    "archive_date": "2024-06-24",
    "summary": "작성자: Дмитрий Жвания\n날짜: 05/1995\n\n1995년 5월 시인 겸 음악가 세르게이 쿠료힌이 민족볼셰비키당(NBP) 지지를 밝힌 뒤, 그 배경을 직접 설명한 1995년 가을 인터뷰 기록입니다. 쿠료힌은 정치적 선택이 갑작스러운 것이 아니라 오래 해 온 사상적 관심의 결과이며, 알렉산드르 두긴과 에두아르트 리모노프가 손을 잡은 데 끌려 당에 가까워졌다고 말합니다. 그는 국가 정책의 바탕이 되는 민족 문제 해결과 국가 이념의 필요성을 강조하면서, 파시즘을 낭만적 반작용으로 이해하고 그 사상을 역사적으로 탐구해야 한다고 주장합니다. 글의 앞부분에는 인터뷰를 주선한 두긴 측 인사의 회고가 붙어 있어, 당시 언론 보도와 선거 운동 맥락도 함께 살펴볼 수 있습니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "두긴",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Курехин. Шкипер о Капитане. Отрывок из книги | snob.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "『쿠료힌. 캡틴을 말하는 스키퍼』 책 발췌",
      "en": "“Kuryokhin: The Skipper on the Captain.” An Excerpt from the Book"
    },
    "url": "https://snob.ru/selected/entry/54272/",
    "date": "2012-11-02",
    "summary": "작성자: Александр Кан\n날짜: 02/11/2012\n\n알렉산드르 칸이 쓴 『쿠료힌. 캡틴을 말하는 스키퍼』의 발췌문으로, 2012년 스노브(Сноб)에 실린 것으로 보입니다. 저자는 친구 세르게이 쿠료힌이 생애 마지막 해에 보인 급진적 정치 전환, 곧 두긴·리모노프와 가까워져 민족볼셰비키당에 합류한 일을 되짚습니다. 저자는 페레스트로이카 이전 레닌그라드의 비주류 문화계가 서구 지향과 반공 성향이 당연한 분위기였고, 쿠료힌도 처음에는 새 정치 현실을 그저 재미있어 했다고 설명합니다. 그러다 점차 권력에 끌렸고, 1995년 여름과 가을에 두긴의 총선 캠페인 선전을 도맡으면서 친구들의 우려를 샀다고 합니다. 저자와 가까운 친구들이 쿠료힌을 직접 만나 이유를 캐물었을 때, 쿠료힌은 민족볼셰비즘이 자기의 진지한 신념이며 자유주의와 서구와의 접근은 실패했다고 맞섰다고 전합니다. 저자는 이것이 도발적 장난이면서 동시에 진지한 정치적 행보였다고 보고, 리모노프가 말한 '개인주의를 넘어 더 큰 힘에 합류하려는 탐색'이라는 해석은 부정합니다. 대신 \"포프메하니카\"의 거대화가 막다른 길에 이르자, 광기 어린 소재 조직 방식을 예술에서 정치로 옮기려 한 것이라고 해석합니다. 두긴은 이 일이 자신에게나 쿠료힌에게나 높은 판돈이 걸린 지적 게임이었다고 말했으며, 저자는 이런 입장을 끝내 받아들이지 못했지만 그 대담함에는 존경과 감탄을 느꼈다고 밝힙니다.",
    "tags": [
      "기사",
      "쿠료힌",
      "두긴",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов КНИГА МЁРТВЫХ 2. Двадцать восьмой текст (вторая часть) - Не всё об Эдуарде Лимонове...",
    "title_lang": "ru",
    "title_tr": {
      "ko": "에두아르트 리모노프 『죽은 자들의 책 2』. 스물여덟 번째 글 (2부)",
      "en": "Eduard Limonov, “The Book of the Dead 2.” Twenty-Eighth Text (Part Two)"
    },
    "url": "https://ed-limonov.livejournal.com/350587.html",
    "date": "2010-06-11",
    "archive_date": "2017-05-29",
    "summary": "작성자: Эдуард Лимонов\n날짜: 11th-Jun-2010\n\n이 글은 리모노프가 2010년에 자신의 라이브저널에 올린 『죽은 자들의 책』 2권 가운데 「레닌 기념 연설」이 아닌 스물여덟 번째 글의 후반부로, 록 가수 예고르 레토프와의 관계를 회고한 추모 글입니다. 리모노프는 레토프가 민족볼셰비키당 기관지 『리몬카』 배포에 소극적이었고, 자신과 소수 동료만 배포와 재정을 떠맡았다고 불만을 적습니다. 글에는 레토프의 공연장 뒷방 풍경, 그가 붉은 쪽으로 정치 성향을 굳혀 갔다는 평가, 그리고 바르카쇼프와 나눈 대화도 담겨 있습니다. 리모노프는 당시 바르카쇼프와 두긴과 함께 좌우 급진 세력을 묶으려 했던 시도와, 바르카쇼프 측의 비현실적인 정치 전략을 되돌아봅니다.",
    "tags": [
      "책·논문",
      "리모노프",
      "예고르 레토프",
      "바르카쇼프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "ГрОб-Хроники | Лимонка № 35 — Дело Летова (Обыкновенное предательство)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「리몬카」 35호 – 레토프 사건 (평범한 배신)",
      "en": "Limonka No. 35 – The Letov Case (An Ordinary Betrayal)"
    },
    "url": "https://grob-hroniki.org/article/1996/art_1996-03-xxb.html",
    "date": "1996-03",
    "summary": "작성자: Дмитрий Невелев\n날짜: 1996.03.xx\n\n레토프가 1996년 3월 『소비에트 로시야』에 낸 인터뷰 이후 벌어진 논쟁을 다룬 리모노프 측 인터뷰입니다. 리모노프는 레토프가 자신을 권력욕에 사로잡힌 인물이라 비난하고 주페가노프 지지 연합에 합류한 것을 단순한 배신으로 규정합니다. 그는 레토프가 당 활동에는 거의 참여하지 않았다고 주장하며 레토프의 정치적 순진함을 비판합니다. 또 레토프가 민족볼셰비키당에 얻은 인기와 상업적 이득을 언급하면서, 그가 떠난 뒤 발생한 당원 증가를 강조합니다.",
    "tags": [
      "기사",
      "리모노프",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "ПО БЕЛОМУ СВЕТУ В МЫШЕЛОВКУ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘넓은 세상(белый свет)’을 지나 ‘쥐덫(мышеловка)’으로",
      "en": "Across the “Wide World” (Belyi Svet) into the “Mousetrap” (Myshelovka)"
    },
    "url": "https://cyberleninka.ru/article/n/po-belomu-svetu-v-myshelovku-drugie-pyat-zavetnyh-obrazov-simvolov-sibirskogo-ekzistentsialnogo-panka",
    "date": "2021",
    "summary": "작성자: Д. О. СТУПНИКОВ\n날짜: 2021",
    "tags": [
      "책·논문"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "из воспоминаний о Янке. Леонид Федоров (АУКЦЫОН)",
    "title_lang": "ru",
    "title_tr": {
      "ko": "얀카에 대한 회상에서. 레오니트 표도로프 (아욱치온)",
      "en": "From Reminiscences of Yanka. Leonid Fyodorov (Auktyon)"
    },
    "url": "https://pasha-popolam.livejournal.com/391317.html",
    "date": "1998-06-05",
    "summary": "작성자: Леонид Федоров\n날짜: 1998/06/05",
    "tags": [
      "게시물",
      "얀카 댜길레바",
      "레오니트 표도로프"
    ],
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Курт и Контрас: ru_grob — LiveJournal",
    "title_lang": "ru",
    "title_tr": {
      "ko": "쿠르트와 ‘콘트라스’",
      "en": "Kurt and Kontras"
    },
    "url": "https://ru-grob.livejournal.com/490523.html",
    "date": "1992",
    "archive_date": "2026-04-22",
    "summary": "작성자: С.С. и Д.Роттен\n날짜: 1992\n\n이 페이지는 1992년 옴스크의 자가출판 잡지 「ОРЗ」에 실린, 록 음악가 쿠르트(안드레이 바신)와의 인터뷰 발췌입니다. 쿠르트는 예고르 레토프와 1984년부터 알고 지낸 사이로, 그의 음반 「Гражданская оборона」 작업에 참여해 노래를 부른 적이 있다고 말합니다. 두 사람은 1986년 KGB의 압박을 받은 뒤 결별했으며, 당시 받은 심문과 강요된 진술서, 레토프와 관련된 약물 이야기도 함께 다룹니다. 인터뷰는 당시 소련 체제 아래 젊은 음악가들이 겪은 감시와 탄압을 생생하게 보여 줍니다.",
    "tags": [
      "게시물",
      "쿠르트",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ярослав Могутин: \"Я всё тот же шестнадцатилетний подросток\" | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "야로슬라프 모구틴: “나는 여전히 그 열여섯 살 소년이다”",
      "en": "Yaroslav Mogutin: “I’m Still That Same Sixteen-Year-Old”"
    },
    "url": "https://www.svoboda.org/a/30513769.html",
    "date": "2020-03-31",
    "summary": "작성자: Дмитрий Волчек\n날짜: 31 марта 2020\n\n라디오 스보보다가 2020년 3월 말에 실은 슬라바 모구틴 인터뷰로, 그의 베를린 갤러리 전시 \"나의 존재 = 나의 저항\"을 계기로 한 대담입니다. 모구틴은 90년대 초 도발적인 기사로 형사 사건에 휘말려 미국으로 망명한 시인·기자 출신 사진작가로, 지금은 영어로 활동하면서 최근 러시아어 시를 다시 쓰기 시작해 이중언어 시집 「사탄의 젊음」을 준비 중이라고 밝힙니다. 얼마 전 세상을 떠난 에두아르트 리모노프에 대해서는 신문 「리몬카」의 이름을 직접 지었고 그를 낭만적 영웅이자 위대한 시인으로 여기지만, 민족주의와 정치 행보에는 별 관심이 없다고 말합니다. 자신은 열여섯 살 소년 시절의 세계관을 그대로 지킨 채 소수자와 아웃사이더의 입장에서 고정관념과 금기를 공격한다고 하며, 그런 점에서 정치적 올바름이 검열처럼 작동하는 요즘 미국 문화를 비판합니다. 또 인터넷과 소셜미디어가 뉴욕의 보헤미안·언더그라운드 문화를 빨아들여 사라지게 했다고 진단하고, 포르노 출연 이력이 자신의 예술·학계 경력에 도움이 되지 않았다는 이야기와 작가 에드먼드 화이트와 함께한 도발적 영상 작업 이야기도 들려줍니다.",
    "tags": [
      "기사",
      "모구틴",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "Месть дамского портного | Радио Свобода",
    "title_lang": "ru",
    "title_tr": {
      "ko": "여성복 재단사의 복수",
      "en": "The Revenge of the Ladies’ Tailor"
    },
    "url": "https://www.svoboda.org/a/27407752.html",
    "date": "2015-12-05",
    "summary": "작성자: Максим Кантор\n날짜: 05 декабря 2015\n\n이 글은 자유유럽방송(라디오 스보보다) 2015년 12월 5일 게시 칼럼으로, 작가 에두아르트 리모노프(본명 사프렌코, 필명 리모노프)를 '프로보카토르(밀고자·도발자)'로 규정하며 러시아 역사의 저항 운동에 늘 있었던 밀고자의 계보에 그를 놓는 논지를 펼칩니다. 글쓴이는 리모노프가 한때 크렘린 진군과 '배를 흔들자'는 구호로 반정부 연합을 이끌었지만 이후 국가보안위원회(KGB) 편에 서서 반서방·국가주의 노선을 취했다고 비판합니다. 또한 2014년 우크라이나 사태 이후 등장한 '글래머 저항'은 국가가 민족주의적 결집을 위해 유도한 것이라고 주장하며, 리모노프의 초기 문학과 서방 체험을 저항의 뿌리로 분석합니다.",
    "tags": [
      "기사",
      "리모노프",
      "칸토르"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Гранаты на вас не жалко – Журнал «Сеанс»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "당신들에게는 수류탄도 아깝지 않다",
      "en": "A Grenade Wouldn’t Be Wasted on You"
    },
    "url": "https://seance.ru/articles/granaty-ne-zhalko/",
    "date": "2016-05-25",
    "summary": "작성자: Михаил Трофименков\n날짜: 25/05/2016\n\n레닌그라드 출신 작가 에두아르트 리모노프의 「민족볼셰비키당」 기관지 『리몬카(Лимонка)』를 다룬 글로, 잡지 『세안스』에 2016년 5월 25일 실린 것으로 알려져 있습니다. 글쓴이는 『리몬카』의 급진적 어조와 자유주의 언론 및 보수 신문의 문체를 비교하며, 이 신문이 사회 비판에서 맡은 역할을 짚습니다. 또한 이 집단이 반자본주의와 무정부주의적 문화관을 내세우면서도 국가 건설을 목표로 삼는 모순을 지적하고, 그 사상을 파시즘 개념과 연결해 분석합니다.",
    "tags": [
      "기사",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "art_post"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как я была нацболом - KP.RU | kp.ru - Сайт «Комсомольской правды»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "나는 이렇게 민족볼셰비키로 살았다",
      "en": "What It Was Like Being a National Bolshevik"
    },
    "url": "https://www.kp.ru/daily/22591/18951/",
    "date": "2002-07-17",
    "archive_date": "2026-11-19",
    "summary": "날짜: 17 июля 2002\n\n2002년 『콤소몰스카야 프라브다』(KP.RU)에 실린 기자의 잠입 취재 기사로, 민족볼셰비키당(NBP) 내부를 직접 들여다본 글입니다. 기자는 당원이 되려고 가입 절차를 밟고, 모스크바 지하 사무실에서 열린 월례 당 회의와 당원들의 생활을 관찰합니다. 당시 리모노프가 테러 혐의로 재판을 받고 있었고, 기사는 당이 극단주의 조직으로 몰리던 상황에서 이들이 누구인지, 파시스트인지 단순한 소란꾼인지 묻습니다. 당원 두 명의 단식 농성과 당의 내부 분위기, 그리고 리모노프 체포 이후 당이 겪은 혼란을 함께 전합니다.",
    "tags": [
      "기사",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Яшин попросил прокуратуру проверить Суркова на причастность к \"поганой пленочке\": Россия: Lenta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "야신, 검찰에 수르코프가 ‘더러운 필름’에 연루되었는지 조사해 달라고 요청",
      "en": "Yashin Asks Prosecutors to Check Surkov’s Involvement in the “Filthy Little Film”"
    },
    "url": "https://m.lenta.ru/news/2010/04/26/yashin/",
    "date": "2010-04-26",
    "summary": "날짜: 26 апреля 2010\n\n야신은 야당 운동 '솔리다르노스트'의 지도자 중 한 명으로, 반대 인사와 언론인, 사회 활동가를 겨냥한 몰래카메라 영상(비디오 컴프로마트)을 만든 자와 유포한 자를 형사 고발해 달라고 검찰총장실에 청원했다는 내용입니다. 그는 영상 속 인물로 지목된 정치학자 오레시킨, 시사주간지 편집장 피시만, 작가 셴데로비치, 민족볼셰비키당 지도자 리모노프 등을 언급하며, 영상 유포가 명예훼손, 사생활 침해, 음란물 유포 조항에 해당한다고 주장했습니다. 이 과정에서 그는 대통령실 부실장 수르코프와 청년국 수장 야케멘코에 대한 조사도 요구했습니다. 이 영상들은 2010년 3월 이후 여러 차례 인터넷에 올라온 것으로 기사에 기술되어 있습니다.",
    "tags": [
      "기사",
      "수르코프",
      "야신",
      "오레시킨",
      "피시만"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Good bye, golden boy. Первые мысли об уходе Суркова",
    "title_lang": "ru",
    "title_tr": {
      "ko": "굿바이, 골든 보이. 수르코프의 퇴진에 대한 첫 생각",
      "en": "Goodbye, Golden Boy. First Thoughts on Surkov’s Departure"
    },
    "url": "https://surkov.info/statya-dugina-o-surkove/",
    "date": "2012-01-05",
    "summary": "작성자: Александр Дугин\n날짜: 5th Январь 2012\n\n이 글은 정치학자 알렉산드르 두긴이 2012년 1월 블로그에 올린 글로, 블라디슬라프 수르코프의 퇴진 소식을 계기로 그가 러시아 정치에서 맡아 온 역할을 평가하고 있습니다. 글은 2000년대 러시아 정치에서 수르코프가 이념, 정당 구도, 언론 환경, 시민사회와 문화 영역을 사실상 혼자 설계하고 관리했다고 주장합니다. 그가 만든 핵심 틀은 법적 민주주의 형식 아래 권위주의 통치를 유지하는 '주권 민주주의'였고, 이를 통해 반대 세력은 주변화되고 체제에 맞는 발언만 허용되었다고 설명합니다. 또한 글쓴이는 수르코프의 퇴진으로 이 체제가 끝나는 전환점이 왔다고 보며, 그 이후 러시아 정치의 향방은 아직 불투명하다고 적고 있습니다.",
    "tags": [
      "게시물",
      "수르코프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Яблоко. Публикации. Владислав Сурков объявил о формировании в России двухпартийной системы: прогнозы и последствия",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디슬라프 수르코프, 러시아의 양당제 형성을 선언: 전망과 결과",
      "en": "Vladislav Surkov Announces the Formation of a Two-Party System in Russia: Forecasts and Consequences"
    },
    "url": "https://www.yabloko.ru/Publ/2006/2006_08/060818_svob_reznik.html",
    "date": "2006-08-16",
    "summary": "작성자: Виктор Резунков\n날짜: 16 августа 2006\n\n2006년 8월 '야블로코' 홈페이지에 실린 라디오 대담 기록으로, 크렘린 정치 기술자 블라디슬라프 수르코프가 러시아에 양당제를 만들려 한다는 주장을 다룹니다. 수르코프가 '생명당'(RPZh) 활동가들과 나눈 3월 면담 녹취가 공개되면서, 크렘린이 '조국'과 생명당을 합친 좌파 성향 정당과 연금생활자당을 축으로 한 두 번째 주요 정당을 키우려 한다는 해석이 나왔습니다. 수르코프는 두 번째 '다리'가 필요하고 2011년까지 통합 생명당이 '통합러시아'를 대신하는 여당이 되어야 한다고 말한 것으로 소개됩니다. 대담에 나온 야블로코의 막심 레즈니크는 이를 실질 없는 연출된 모델로 보고, 독립 야당 지도자들은 이 구도 안에서 설 자리가 없다고 말합니다. 민족볼셰비키당 지도자 안드레이 드미트리예프는 이를 선거 전에 좌파 표를 흡수하려는 기만으로 보고, 야당의 연대와 거리 투쟁을 주장합니다.",
    "tags": [
      "기사",
      "수르코프",
      "리모노프",
      "레즈니크",
      "드미트리예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Они все еще и поэты",
    "title_lang": "ru",
    "title_tr": {
      "ko": "그들은 하나같이 시인이기도 하다",
      "en": "They Are All Poets, Too"
    },
    "url": "https://www.svoboda.org/amp/oni-vse-esche-i-poety/32614453.html",
    "date": "2023-09-28",
    "summary": "작성자: Елена Рыковцева\n날짜: 28 сентября 2023\n\n블라디슬라프 수르코프가 러시아 '승리' 이후 미래를 다룬 새 글을 발표했고, 크렘린 관계 기관들이 같은 문구로 이를 홍보했다는 방송 기록입니다. 글의 골자는 러시아·미국·유럽이 하나의 북방 지정학적 권역으로 통합된다는 구상입니다. 진행자들은 이 글이 2000년대 초 NATO 가입 제안이 거절된 일을 상기시키며, 최근 크렘린 주변 인물들이 시를 쓰고 노래를 만드는 현상과 맞물려 있다고 봅니다. 또 람잔 카디로프와 푸틴의 공개 회동, 수르코프의 가택연금설 등 여러 주장을 두고 진위를 가리기 어렵다는 점도 함께 다룹니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "카디로프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "ГрОб-Хроники | КонтрКультУр’а № 4 (12) — Парадигма свастики",
    "title_lang": "ru",
    "title_tr": {
      "ko": "「콘트르쿨투르아」 4호(12) – 스와스티카의 패러다임",
      "en": "KontrKultUr’a No. 4 (12) – The Paradigm of the Swastika"
    },
    "url": "https://grob-hroniki.org/article/2001/art_2001-04-xxa.html",
    "date": "2001-04",
    "summary": "작성자: Сергей Жариков\n날짜: апрель 2001\n\n세르게이 자리코프(Жариков)와 예고르 레토프가 나눈 1990년대 말의 대담 기록이다. 두 사람은 음악과 관념, 문화와 정치의 관계를 주로 이야기한다. 1960~70년대 소련 밴드들과 1990년대 러시아 정치인들을 함께 떠올리며, 정당 활동과 \"스타일\"의 중요성, 체제가 저항 세력을 분류하는 방식에 대해 농담을 섞어 가며 주고받는다. 특히 \"교정된 반대파\"로서 정치권이 예술가를 이용하려 할 때의 함정을 논한다. 말투가 거칠고 농담이 많아 맥락을 따라가기 어려운 부분도 있다.",
    "tags": [
      "기사",
      "자리코프",
      "예고르 레토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Интервью: «Путин укрепляет государство, а не себя» | Владислав Сурков | Владислав Сурков",
    "title_lang": "ru",
    "title_tr": {
      "ko": "인터뷰: “푸틴은 자신이 아니라 국가를 강화하고 있다” – 블라디슬라프 수르코프",
      "en": "Interview: “Putin Is Strengthening the State, Not Himself” – Vladislav Surkov"
    },
    "url": "https://surkov.info/intervyu-putin-ukreplyaet-gosudarstvo-a-ne-sebya/#more-383",
    "date": "2004-09-29",
    "summary": "작성자: Елена ОВЧАРЕНКО\n날짜: 29th Сентябрь 2004\n\n2004년 9월 블라디슬라프 수르코프가 베슬란 참사 직후 가진 인터뷰로, 당시 대통령 푸틴의 대응과 정책 방향을 옹호하는 내용입니다. 수르코프는 러시아를 노리는 세력이 있다고 보며, 체첸 문제에는 협상보다 사회·경제 재건과 치안 강화 같은 복합적 해법이 필요하다고 주장합니다. 또한 연방 주지사 선출 방식 변경과 비례대표제 도입을 테러 대응과 정치 체제 강화를 위한 개혁으로 설명합니다. 인터뷰는 이러한 개혁이 푸틴 개인의 권력 강화가 아니라 국가의 안정을 위한 것이라고 강조하며, 국민의 연대와 시민사회 역할도 함께 언급합니다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "МАНИФЕСТ \"НОВЫХ МАГОВ\"",
    "title_lang": "ru",
    "title_tr": {
      "ko": "‘새로운 마법사들’ 선언",
      "en": "Manifesto of the “New Magicians”"
    },
    "url": "http://old.guelman.ru/slava/manifest/istochniki/kur-dug.htm",
    "date": "",
    "archive_date": "2023-09-27",
    "summary": "작성자: Дугин & Курехин\n\n이 페이지는 2000년대 초 러시아 극우 사상가 알렉산드르 두긴(Дугин) 계열이 쓴 '새로운 마법사들' 선언문으로 보이며, 예술과 정치가 모두 쇠퇴했다고 진단하는 내용입니다. 글은 현대 예술은 키치나 인위적인 자극에 머물고 정치는 기회주의적이거나 희화화되었다고 주장합니다. 그 대안으로 예술과 정치를 대체할 '마법'을 내세우고, 역사와 사회를 움직이는 비밀 결사와 오컬트 전통을 기준으로 인물과 사상을 해석하라고 요구합니다. 본문은 이 마법이 국가와 대중 규모의 \"기하학적 변혁\"을 목표로 하며 \"결과\"로만 평가된다고 말하지만, 그 실제 의미는 추상적이고 모호하게 남아 있습니다.",
    "tags": [
      "책·논문",
      "두긴",
      "쿠료힌"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "dugin",
      "art_pre",
      "occult"
    ]
  },
  {
    "category": "영어",
    "title": "A U.S. Play Depicted Khodorkovsky’s Rise, Fall, And Clash With Putin. The Tycoon’s Wife Has Sued For Libel. | RadioFreeEurope/RadioLiberty",
    "title_lang": "en",
    "title_tr": {
      "ko": "호도르콥스키의 부상과 몰락, 푸틴과의 충돌을 그린 미국 연극…이 거물의 아내가 명예훼손 소송을 냈다",
      "ru": "Американская пьеса изобразила взлёт и падение Ходорковского и его столкновение с Путиным. Жена магната подала иск о клевете"
    },
    "url": "https://www.rferl.org/a/a-u-s-play-depicted-khodorkovsky-s-rise-fall-and-clash-with-putin-the-tycoon-s-wife-has-sued-for-libel-/30307540.html",
    "date": "2019-12-04",
    "summary": "작성자: Mike Eckel\n날짜: December 04, 2019\n\n미국 워싱턴의 아레나 스테이지에서 2019년 초 초연된 연극 「클렙토크라시(Kleptocracy)」를 다룬 기사입니다. 이 작품은 러시아 기업인 미하일 호도르콥스키가 소련 붕괴 후 사업으로 부를 쌓고, 푸틴 대통령과 충돌해 10년간 수감되기까지의 과정을 극화했습니다. 기사는 작품이 실존 인물을 허구로 그리는 과정에서 호도르콥스키 아내 인나 호도르콥스카야가 작가와 연출자를 명예훼손으로 고소한 사실을 전합니다. 그녀는 연극이 자신을 매춘부이자 살인자로 묘사했다고 주장했습니다. 피고 측은 작품이 허구이며 수정헌법 제1조의 보호를 받는다고 맞섰고, 기사는 이 주장의 법적 쟁점도 함께 소개합니다. 호도르콥스키의 생애와 유코스 석유회사의 해체, 그리고 그를 둘러싼 살인 혐의 논란도 간략히 정리되어 있습니다.",
    "tags": [
      "기사",
      "호도르콥스키",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "pol90"
    ]
  },
  {
    "category": "러시아어",
    "title": "Гражданин кантона Ури - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "우리주(州)의 시민",
      "en": "Citizen of the Canton of Uri"
    },
    "url": "https://www.compromat.ru/page_24835.htm",
    "date": "2003",
    "archive_date": "2023-09-21",
    "summary": "작성자: Елена Трегубова\n날짜: 2003\n\n이 글은 러시아 정치 폭로 사이트 Compromat.Ru에 실린 글로, 저자가 2000년경 크렘린 행정실 부실장 블라디슬라프 수르코프를 개인적으로 만나며 겪은 일을 회고한 개인 수필 형식의 글입니다. 글쓴이는 슈퍼마켓에서 우연히 마주친 수르코프의 건강 문제와 과시적인 생활 습관을 묘사하고, 그가 한때 작가를 꿈꿨으며 도스토옙스키의 『악령』을 좋아한다는 이야기를 전합니다. 또한 수르코프가 돈과 미적 취향을 중시하고, 정치를 복잡하고 세련된 과정으로 보면서도 언론인을 제어 대상으로 여기는 태도를 드러냈다고 씁니다. 글 전체가 개인적 인상과 평가에 가까워, 정치적 사실 확인보다는 한 정치인의 인물상을 보여 주는 글로 읽힙니다.",
    "tags": [
      "기사",
      "수르코프",
      "트레구보바"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Его посадили...\" - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“그를 잡아넣었다…”",
      "en": "“They Locked Him Up…”"
    },
    "url": "https://www.compromat.ru/page_24837.htm",
    "date": "2003",
    "archive_date": "2024-04-19",
    "summary": "작성자: Елена Трегубова\n날짜: 2003\n\n이 글은 저널리스트 예카테리나 트레구보바가 2003년 무렵 Compromat.ru에 실은 칼럼이다. 2000년 구신스키 체포 사건을 두고 푸틴 주변 인사들과 나눈 대화를 전하며, 누가 이 결정을 내렸는지 따져 본다. 글쓴이는 주변 인사들이 체포를 최종적으로 결정한 사람이 푸틴이었다고 말했다고 전한다. 또 올리가르히들이 침묵한 채 권력의 한 사람씩 내주는 구조를 비판적으로 그린다. 글 속 증언과 해석은 모두 저자의 시각이므로 사실 여부는 따로 확인해 볼 필요가 있다.",
    "tags": [
      "기사",
      "트레구보바",
      "푸틴",
      "구신스키"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Кто-то мне на ногу давил, а другой половиной лица улыбался Путину». Шевчук о разговоре с Путиным в 2010 году | Телеканал Дождь",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“누군가 내 발을 밟으면서 얼굴 반쪽으로는 푸틴에게 웃고 있었다”: 셰프추크가 말하는 2010년 푸틴과의 대화",
      "en": "“Someone Was Pressing on My Foot While Smiling at Putin with the Other Half of His Face”: Shevchuk on His 2010 Conversation with Putin"
    },
    "url": "https://tvrain.tv/teleshow/notes/shevchuk_rasskazal_o_razgovore_s_putinym-452252/",
    "date": "2017-12-07",
    "summary": "날짜: 07.12.2017\n\n2010년 5월 총리였던 푸틴과 록 가수 유리 셰프추크가 나눈 대화를 다룬 기사입니다. 록 그룹 DDT의 리더인 셰프추크가 언론인 유리 두지와의 인터뷰에서 그때를 회상한 내용을 전합니다. 셰프추크는 시위대 행진을 정부가 해산할지, 러시아가 진정한 민주화를 이룰지 물었고, 이 질문을 두고 푸틴과 논쟁이 벌어졌다고 말합니다. 대화 전날 총리실 보좌관이 날카로운 질문은 하지 말아 달라고 전화했다는 이야기도 나옵니다. 푸틴은 그런 전화는 없었고 도발이라고 답했습니다. 셰프추크는 다른 참석자들이 얼어붙어 있었고, 배우 레오니트 야르몰니크의 태도를 떠올리며 푸틴에 대한 평가도 함께 전합니다. 마지막으로 셰프추크는 2018년 선거와 나발니의 출마에 대한 견해를 밝히는데, 그는 나발니의 출마를 허용해야 한다고 말했습니다.",
    "tags": [
      "기사",
      "셰프추크",
      "푸틴",
      "나발니",
      "두지"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Впечатление, что Шевчук вывел из себя Путина»",
    "title_lang": "ru",
    "title_tr": {
      "ko": "“셰프추크가 푸틴의 평정을 잃게 한 것 같다”",
      "en": "“It Seems Shevchuk Made Putin Lose His Composure”"
    },
    "url": "https://www.forbes.ru/ekonomika/vlast/50459-vpechatlenie-chto-shevchuk-vyvel-iz-sebya-putina",
    "date": "2010-05-31",
    "summary": "작성자: Ольга Романова\n날짜: 31 мая 2010",
    "tags": [
      "기사",
      "셰프추크",
      "푸틴"
    ],
    "topics": [
      "polnow",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Голубое братство НБП // Гомосексуализм и инициация - Компромат.Ру / Compromat.Ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "민족볼셰비키당의 게이 형제단 // 동성애와 입문 의식",
      "en": "The Gay Brotherhood of the NBP // Homosexuality and Initiation"
    },
    "url": "https://web.archive.org/web/20240523083517/https://www.compromat.ru/page_10697.htm",
    "date": "2002-07-08",
    "summary": "날짜: 08.07.2002\n\n이 글은 2002년 7월 러시아 음모론·폭로 사이트 Compromat.ru에 실린 기사로, 에두아르트 리모노프의 민족볼셰비키당(NBP)을 동성애와 정보기관 조종이라는 틀로 비판합니다. 글쓴이는 NBP가 동성애자 집단이 정치 단체의 외피를 쓴 것이며, 국가보안위원회(KGB 후신) 등 정보기관의 통제 아래 움직인다고 주장합니다. 기사는 당내 인물들의 사생활과 관계, 여성 시인 알리나 비투흐놉스카야와의 일화, 1997년 당사무실 폭발과 1996년 리모노프 피습 사건을 들며 당을 음모와 테러에 연결합니다. 다만 이 글은 개인의 성적 지향과 사생활을 근거로 삼은 선동적 폭로문이라, 제시된 주장들은 사실로 확인되지 않은 추측과 비난으로 보는 것이 적절합니다.",
    "tags": [
      "기사",
      "리모노프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "queer"
    ]
  },
  {
    "category": "러시아어",
    "title": "ПЛАНЕТА НЕЗАСНУВШИХ МЕДВЕДЕЙ. Беседа с Юрием Мамлеевым в связи с французским изданием романа «Шатуны» - Автор: Александр Радашкевич / Публицистика / Остров-cайт Александра Радашкевича",
    "title_lang": "ru",
    "title_tr": {
      "ko": "잠들지 않은 곰들의 행성: 소설 『샤투니』의 프랑스어판 출간을 계기로 유리 마믈레예프와 나눈 대담 – 알렉산드르 라다시케비치",
      "en": "Planet of the Bears That Never Fell Asleep: A Conversation with Yuri Mamleev on the French Edition of the Novel “Shatuny” – Alexander Radashkevich"
    },
    "url": "http://radashkevich.info/publicistika/publicistika_205.html",
    "date": "1986-09-05",
    "summary": "작성자: АЛЕКСАНДР РАДАШКЕВИЧ\n날짜: 5 сентября 1986\n\n1986년 『러시아 사상(Русская мысль)』에 실린 알렉산드르 라다시케비치의 유리 마믈레예프 인터뷰로, 그해 프랑스어판으로 나온 장편 『샤투니(Шатуны)』를 중심으로 한다. 프랑스 언론이 이 책을 두고 보인 반응과 함께, 작가가 '샤투니'라는 제목 속 겨울잠 자지 않는 곰의 상징, 인물들이 금지된 경계를 넘는 설정, 그리고 악을 가리지 않고 그리는 자신의 문학관을 설명한다. 작가는 자신을 도덕가가 아닌 작가로 규정하며, 이 작품이 완전히 해석되지 않는 지점을 남겨 두었다고 말한다.",
    "tags": [
      "기사",
      "마믈레예프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Россия: сверхнесовпадение | Colta.ru",
    "title_lang": "ru",
    "title_tr": {
      "ko": "러시아: 초(超)불일치",
      "en": "Russia: Super-Noncoincidence"
    },
    "url": "https://www.colta.ru/articles/society/4222-rossiya-sverhnesovpadenie",
    "date": "2014-08-12",
    "summary": "작성자: Михаил Куртов\n날짜: 12 АВГУСТА 2014\n\n철학자 미하일 쿠르토프가 Colta.ru에 쓴 글로, 이른바 '러시아 이데올로기'를 기술과 신학의 관계에서 풀어 본 에세이다. 글은 동방 정교회의 본질과 에너지 구분에서 출발해, 서방이 신학을 기술과 과학으로 밀고 간 반면 동방은 기술을 '해결되지 않는 문제'로 되돌려 묻는 방식으로 발전했다고 주장한다. 저자는 러시아를 '불일치의 나라'로 규정하며, 소련 영화와 대중가요, 레닌그라드 문학 등에 나타난 고장과 수리의 모티프를 예로 든다. 그는 이 불일치를 억지로 맞추려는 모든 약속이 결국 부조리를 키운다고 보고, 러시아적 이념은 이 '무의미한 구성'을 끝까지 밀고 가는 태도 그 자체라고 결론짓는다.",
    "tags": [
      "기사",
      "쿠르토프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "world"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владислав Сурков: Долгое государство Путина / Идеи и люди / Независимая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "블라디슬라프 수르코프: 푸틴의 장기 국가",
      "en": "Vladislav Surkov: Putin’s Long State"
    },
    "url": "https://www.ng.ru/ideas/2019-02-11/5_7503_surkov.html",
    "date": "2019-02-11",
    "summary": "작성자: Владислав Сурков\n날짜: 11.02.2019\n\n이 글은 전 크렘린 참모 블라디슬라프 수르코프가 2019년 2월 「독립신문」에 실은 칼럼으로, 푸틴 시기의 러시아 국가 체제를 설명하고 이를 하나의 '미래의 이데올로기'로 정리하려는 시도다. 글쓴이는 러시아 국가를 이반 3세, 표트르 대제, 레닌, 푸틴의 네 모델로 나누고, 그중 푸틴의 체제를 아직 성장 중인 큰 정치 기계로 본다. 또한 서구 민주주의의 '선택의 환상'을 비판하며, 서구에서 말하는 '심층 국가(deep state)' 개념을 빌려 러시아에는 숨겨진 국가가 없고 권력 구조가 공개적으로 드러나 있다고 주장한다. 다만 글 전체는 러시아 체제를 옹호하는 선전적 성격이 강하므로, 서술된 평가와 주장은 저자의 관점으로 읽는 것이 적절하다.",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov"
    ]
  },
  {
    "category": "러시아어",
    "title": "Борис Гребенщиков рассказал правду о встрече рок-музыкантов с Сурковым / 15 апреля 2005 | Центр России, Новости дня 15.04.05 | © РИА Новый День",
    "title_lang": "ru",
    "title_tr": {
      "ko": "보리스 그레벤시코프, 록 음악인들과 수르코프의 만남에 관한 진실을 말하다",
      "en": "Boris Grebenshchikov Tells the Truth About Rock Musicians’ Meeting with Surkov"
    },
    "url": "https://newdaynews.ru/center/23121.html",
    "date": "2005-04-15",
    "archive_date": "2024-11-27",
    "summary": "날짜: 15 апреля 2005\n\n2005년 4월 『노비예 이즈베스티야』가 보도한 록 음악가와 수르코프의 만남에 대한 보리스 그레벤시코프 인터뷰입니다. 그레벤시코프는 이 만남이 러시아 음악 문화를 되살리기 위한 것이었다고 설명하며, 록 클럽을 전국 규모로 다시 세우고 독립 음반사와 라디오를 만들자는 구상을 밝힙니다. 또한 이 만남이 비밀이 아니었으며, 정부와 손잡는 것에 대한 비판에 대해 자신의 입장을 해명합니다. 그 밖에 국가 정책, 옛 KGB와 록 클럽의 관계, 서방 음악가들의 정치적 발언과 비교한 러시아 상황에 대한 견해도 담겨 있습니다.",
    "tags": [
      "기사",
      "그레벤시코프",
      "수르코프"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "surkov",
      "art_pre"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов: ЧЕЛОВЕК КОРОТКОЙ ВОЛИ",
    "title_lang": "ru",
    "title_tr": {
      "ko": "에두아르트 리모노프: 의지가 짧은 사람",
      "en": "Eduard Limonov: A Man of Short Will"
    },
    "url": "https://zavtra.ru/blogs/2002-05-2141",
    "date": "2002-05-21",
    "summary": "작성자: Эдуард Лимонов\n날짜: 21 мая 2002\n\n이 글은 에두아르트 리모노프가 감옥(레포르토보)에서 쓴 회고 성격의 글로, 전 동지였던 알렉산드르 두긴을 다룬 발췌문이다. 리모노프는 1992년 신문 《데이》 행사에서 처음 본 두긴의 과장된 몸짓과 극우 정당 대표단 인사를 떠올리며, 두긴이 유럽 우파 사상을 소련 이후의 러시아 사회에 전해 준 역할을 짚는다. 동시에 두긴이 여러 사상을 옮겨 다닌 점, 남의 아이디어를 자기 것으로 주장하는 성향, 그리고 과장된 자기 인식을 비판적으로 묘사한다. 글은 국가적 인물에 대한 개인적 회고이므로, 리모노프의 주관적 평가로 읽어야 한다.",
    "tags": [
      "기사",
      "리모노프",
      "두긴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "limonov",
      "dugin"
    ]
  },
  {
    "category": "러시아어",
    "title": "Людмила НАРУСОВА: «Это мое политическое завещание» — Новая газета",
    "title_lang": "ru",
    "title_tr": {
      "ko": "류드밀라 나루소바: “이것은 나의 정치적 유언이다”",
      "en": "Lyudmila Narusova: “This Is My Political Testament”"
    },
    "url": "https://novayagazeta.ru/articles/2012/11/08/52265-lyudmila-narusova-171-eto-moe-politicheskoe-zaveschanie-187",
    "date": "2012-11-09",
    "summary": "작성자: Елена Масюк\n날짜: 9 ноября 2012\n\n이 글은 2012년 11월 『노바야 가제타』에 실린 류드밀라 나루소바와의 인터뷰입니다. 나루소바는 아나톨리 솝차크의 미망인이자 크세니야 솝차크의 어머니이며, 2002년부터 연방회의(상원) 의원을 지내다 그해 가을 임기가 끝난 상태였습니다. 그는 상원 활동 10년 치 공로 표창을 받지 않겠다고 밝히고, 자신이 브랸스크 주지사 선거를 두고 벌어진 부정과 압력, 그리고 의회 내부의 비판 봉쇄를 비판했다고 말합니다. 또 투바 공화국에서의 의정 활동, 투바 의회의 부패 문제, 철도 건설 예산 확보, 스키타이 황금 전시 등 지난 활동도 회고합니다.",
    "tags": [
      "기사",
      "나루소바",
      "솝차크",
      "푸틴"
    ],
    "summary_ai": true,
    "tags_ai": true,
    "topics": [
      "polnow"
    ]
  }
];
