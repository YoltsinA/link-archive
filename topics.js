/*
 * [주제 목록]
 * - id: 영문 짧은 이름. data_merged.js의 각 링크에 "topics": ["id"]로 적습니다. 한번 정하면 바꾸지 마세요.
 * - name: 주제 탭 카드에 보이는 이름
 * - short: 각 링크의 날짜 옆에 작게 보이는 짧은 이름
 * - description: 카드에 보이는 설명
 * - name_en/name_ru, short_en/short_ru, description_en/description_ru: EN·RU 화면에 보이는 번역 (없으면 한국어가 나옵니다)
 * 순서: 이 목록의 순서대로 주제 탭에 나옵니다.
 */

const topicsData = [
  {
    "id": "pol90",
    "name": "러시아 정치사 ①: 소련 해체와 옐친 시대",
    "short": "정치사: 소련 해체·옐친",
    "description": "페레스트로이카와 소련 해체, 옐친 정부와 그 측근, 민영화와 1990년대 크렘린·재계를 다룬 링크입니다.",
    "name_en": "Russian Political History ①: The Soviet Collapse and the Yeltsin Era",
    "name_ru": "История политики России ①: распад СССР и эпоха Ельцина",
    "short_en": "Politics: Soviet collapse, Yeltsin",
    "short_ru": "Политика: распад СССР, Ельцин",
    "description_en": "Links on perestroika and the collapse of the Soviet Union, Yeltsin’s government and inner circle, privatization, and the Kremlin and big business of the 1990s.",
    "description_ru": "Ссылки о перестройке и распаде СССР, правительстве и окружении Ельцина, приватизации, Кремле и крупном бизнесе 1990-х годов."
  },
  {
    "id": "polnow",
    "name": "러시아 정치사 ②: 푸틴 시대",
    "short": "정치사: 푸틴 시대",
    "description": "2000년 이후 크렘린의 권력 구조, 선거와 야당, 반정부 시위, 관료와 재계 인물을 다룬 링크입니다.",
    "name_en": "Russian Political History ②: The Putin Era",
    "name_ru": "История политики России ②: эпоха Путина",
    "short_en": "Politics: the Putin era",
    "short_ru": "Политика: эпоха Путина",
    "description_en": "Links on the Kremlin’s power structure since 2000, elections and the opposition, anti-government protests, and figures in government and business.",
    "description_ru": "Ссылки об устройстве власти в Кремле после 2000 года, выборах и оппозиции, антиправительственных протестах, чиновниках и бизнесменах."
  },
  {
    "id": "surkov",
    "name": "수르코프: 사상과 행적",
    "short": "수르코프",
    "description": "블라디슬라프 수르코프가 쓴 글과 인터뷰, 그의 이력과 활동을 다룬 기사와 회고입니다.",
    "name_en": "Surkov: Ideas and Deeds",
    "name_ru": "Сурков: идеи и дела",
    "short_en": "Surkov",
    "short_ru": "Сурков",
    "description_en": "Texts and interviews by Vladislav Surkov, along with articles and recollections about his career and activities.",
    "description_ru": "Тексты и интервью Владислава Суркова, а также статьи и воспоминания о его биографии и деятельности."
  },
  {
    "id": "limonov",
    "name": "리모노프: 사상과 삶",
    "short": "리모노프",
    "description": "에두아르트 리모노프의 글과 책, 국민볼셰비키당(НБП) 활동, 그를 둘러싼 사람들의 증언입니다.",
    "name_en": "Limonov: Ideas and Life",
    "name_ru": "Лимонов: идеи и жизнь",
    "short_en": "Limonov",
    "short_ru": "Лимонов",
    "description_en": "Eduard Limonov’s writings and books, the activities of the National Bolshevik Party (NBP), and testimony from the people around him.",
    "description_ru": "Тексты и книги Эдуарда Лимонова, деятельность Национал-большевистской партии (НБП) и свидетельства людей из его окружения."
  },
  {
    "id": "dugin",
    "name": "두긴: 사상과 삶",
    "short": "두긴",
    "description": "알렉산드르 두긴의 저작과 강연, 1980년대 모스크바 지하 문화에서부터 이후의 활동까지 다룬 링크입니다.",
    "name_en": "Dugin: Ideas and Life",
    "name_ru": "Дугин: идеи и жизнь",
    "short_en": "Dugin",
    "short_ru": "Дугин",
    "description_en": "Links on Alexander Dugin’s writings and lectures, from the Moscow underground culture of the 1980s to his later activities.",
    "description_ru": "Ссылки о сочинениях и лекциях Александра Дугина: от московского андеграунда 1980-х до более поздней деятельности."
  },
  {
    "id": "war",
    "name": "우크라이나 전쟁",
    "short": "우크라이나 전쟁",
    "description": "2014년 돈바스 전쟁부터 2022년 전면전 이후까지, 우크라이나 전쟁을 둘러싼 인물과 논쟁을 다룬 링크입니다.",
    "name_en": "The War in Ukraine",
    "name_ru": "Война в Украине",
    "short_en": "War in Ukraine",
    "short_ru": "Война в Украине",
    "description_en": "Links on the people and debates surrounding the war in Ukraine, from the Donbas war of 2014 to the period after the full-scale war of 2022.",
    "description_ru": "Ссылки о людях и спорах вокруг войны в Украине: от войны в Донбассе 2014 года до периода после начала полномасштабной войны в 2022 году."
  },
  {
    "id": "world",
    "name": "외교·국제 관계",
    "short": "외교·국제 관계",
    "description": "러시아의 대외 정책과 국제 관계, 서방의 시각과 제재, 러시아에 관한 해외의 연구와 논평입니다.",
    "name_en": "Diplomacy and International Relations",
    "name_ru": "Дипломатия и международные отношения",
    "short_en": "Diplomacy & world affairs",
    "short_ru": "Международные отношения",
    "description_en": "Russia’s foreign policy and international relations, Western perspectives and sanctions, and foreign research and commentary on Russia.",
    "description_ru": "Внешняя политика и международные отношения России, взгляд Запада и санкции, зарубежные исследования и комментарии о России."
  },
  {
    "id": "art_pre",
    "name": "러시아 예술 ①: 2000년 이전",
    "short": "예술: 2000년 이전",
    "description": "쿠료힌과 팝 메하니카, 시베리아 펑크, 모스크바 지하 문학 등 2000년 이전에 활동했거나 만들어진 예술과 작품입니다.",
    "name_en": "Russian Art ①: Before 2000",
    "name_ru": "Русское искусство ①: до 2000 года",
    "short_en": "Art: before 2000",
    "short_ru": "Искусство: до 2000 года",
    "description_en": "Artists active and works created before 2000: Kuryokhin and Pop-Mekhanika, Siberian punk, Moscow underground literature and more.",
    "description_ru": "Искусство и произведения до 2000 года: Курёхин и «Поп-механика», сибирский панк, московская неподцензурная литература и другое."
  },
  {
    "id": "art_post",
    "name": "러시아 예술 ②: 2000년 이후",
    "short": "예술: 2000년 이후",
    "description": "펠레빈·프릴레핀·프로하노프의 소설, 세레브렌니코프의 연극과 영화, 현대 음악 등 2000년 이후의 예술입니다.",
    "name_en": "Russian Art ②: After 2000",
    "name_ru": "Русское искусство ②: после 2000 года",
    "short_en": "Art: after 2000",
    "short_ru": "Искусство: после 2000 года",
    "description_en": "Art since 2000: the novels of Pelevin, Prilepin and Prokhanov, Serebrennikov’s theater and film, contemporary music and more.",
    "description_ru": "Искусство после 2000 года: романы Пелевина, Прилепина и Проханова, спектакли и фильмы Серебренникова, современная музыка и другое."
  },
  {
    "id": "queer",
    "name": "러시아의 퀴어 문화",
    "short": "퀴어 문화",
    "description": "모구틴·데브랸스카야 같은 퀴어 작가와 예술가, 동성애를 다룬 기사, 퀴어 매체와 팬픽 문화입니다.",
    "name_en": "Queer Culture in Russia",
    "name_ru": "Квир-культура в России",
    "short_en": "Queer culture",
    "short_ru": "Квир-культура",
    "description_en": "Queer writers and artists such as Mogutin and Debryanskaya, articles on homosexuality, queer media and fan fiction culture.",
    "description_ru": "Квир-писатели и художники, такие как Могутин и Дебрянская, статьи о гомосексуальности, квир-медиа и культура фанфиков."
  },
  {
    "id": "occult",
    "name": "신비주의·오컬트와 음모론",
    "short": "신비주의·음모론",
    "description": "골로빈·크롤리·카스타네다와 전통주의 사상, 크렘린 주변을 비롯한 여러 음모론을 다룬 링크입니다.",
    "name_en": "Mysticism, the Occult and Conspiracy Theories",
    "name_ru": "Мистика, оккультизм и теории заговора",
    "short_en": "Mysticism & conspiracies",
    "short_ru": "Мистика и заговоры",
    "description_en": "Links on Golovin, Crowley, Castaneda and Traditionalist thought, and on various conspiracy theories, including those around the Kremlin.",
    "description_ru": "Ссылки о Головине, Кроули, Кастанеде и традиционализме, а также о разных теориях заговора, в том числе вокруг Кремля."
  },
  {
    "id": "net",
    "name": "인터넷 하위문화",
    "short": "인터넷 하위문화",
    "description": "러시아의 풍자 위키와 밈, 팬픽, 텔레그램 채널부터 레밀리아 같은 해외 넷아트 집단까지, 온라인 하위문화를 다룬 링크입니다.",
    "name_en": "Internet Subcultures",
    "name_ru": "Интернет-субкультуры",
    "short_en": "Internet subcultures",
    "short_ru": "Интернет-субкультуры",
    "description_en": "Links on online subcultures, from Russian satirical wikis and memes, fan fiction and Telegram channels to net art collectives abroad such as Remilia.",
    "description_ru": "Ссылки об онлайн-субкультурах: от российских сатирических вики, мемов, фанфиков и телеграм-каналов до зарубежных нет-арт-объединений вроде Remilia."
  }
];
