/*
 * [새 링크 추가 양식]
 * {
 *   category: "카테고리명",
 *   title: "링크 제목",
 *   url: "https://...",
 *   date: "YYYY-MM-DD",
 *   summary: "아카이빙한 이유나 핵심 요약",
 *   tags: ["태그1", "태그2"],
 *   dead: true   // 선택: 접속이 안 되는 링크에만 적기
 * },
 */

const linksData = [
  {
    "category": "러시아어",
    "title": "Сурков << Политика, Власть | Дебри-ДВ",
    "url": "https://debri-dv.com/m/article/4721",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Интервью Суркова как суть мыслей современных россиян",
    "url": "https://sprotyv.info/analitica/kompleksy-surkova-kak-otrazhenie-rossijskoj-politiki/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Гайдар придумал для России «шоковую терапию» :: Экономика / ВЗГЛЯД",
    "url": "https://vz-ru.cdn.ampproject.org/v/s/vz.ru/amp/economy/2022/1/2/1134806.html?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17416781473889&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fvz.ru%2Feconomy%2F2022%2F1%2F2%2F1134806.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "가이다르"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Один» с Дмитрием Быковым: Эдуард Лимонов - ЭХО",
    "url": "https://echofm.online/programs/odin/odin-s-dmitriem-bykovym-87?utm_source=src_twitter",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "리모노프",
      "드미트리 비코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто такие иноагенты и почему их объявляют именно в пятницу",
    "url": "https://verstka.media/kak-lyudey-i-organizacii-vkluchayut-v-spiski-inogentov",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "VZ. Портрет на фоне нации",
    "url": "https://www.rulit.me/books/vz-portret-na-fone-nacii-read-877724-1.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "드미트리 비코프",
      "푸틴"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "NEWSru.com :: СМИ США раскрыли подробности вызова Путиным \"на ковер\" главного редактора \"Эхо Москвы\" Венедиктова",
    "url": "https://www.newsru.com/russia/16sep2008/echo.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "베네딕토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Числа» / Романы / Виктор Пелевин :: сайт творчества",
    "url": "https://pelevin.nov.ru/romans/pe-chisla/index.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "펠레빈"
    ]
  },
  {
    "category": "러시아어",
    "title": "Красота содомская :: КВИР",
    "url": "https://web.archive.org/web/20031012161358/http://kvir.ru/03-knigi.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгений Понасенков — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D0%B8%D0%B9_%D0%9F%D0%BE%D0%BD%D0%B0%D1%81%D0%B5%D0%BD%D0%BA%D0%BE%D0%B2",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "포나센코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Феномен национал-большевистского движения: идеологический, социальный и культурный аспекты",
    "url": "https://www.socionauki.ru/journal/articles/126841/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Тема — Самиздат — клипы — @дневники: асоциальная сеть",
    "url": "https://margo-ivanovna.diary.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Кудрин против Медведева: как состоялась отставка министра финансов | Forbes.ru",
    "url": "https://www.forbes.ru/sobytiya/vlast/240906-kudrin-protiv-medvedeva-kak-sostoyalas-otstavka-ministra-finansov",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "메드베데프",
      "쿠드린"
    ]
  },
  {
    "category": "그외",
    "title": "УКАЗ ПРЕЗИДЕНТА УКРАЇНИ №81/2025 — Офіційне інтернет-представництво Президента України",
    "url": "https://www.president.gov.ua/documents/812025-53777",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Семейный альбом: как живет бывшая первая леди России Наина Ельцина | MARIECLAIRE",
    "url": "https://www.marieclaire.ru/stil-zjizny/semeinyi-albom-kak-zhivet-byvshaya-pervaya-ledi-rossii-naina-elcina/?fbclid=PAZXh0bgNhZW0CMTEAAab737sMiCyaPWemhTGFKgjhg21UWbiU3V-tHPal5XtykSbaUAMl3xRdKBU_aem_rLix5fJpHBnp_Y0H5VQQ9A",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "옐친",
      "나이나 옐치나"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин заявил, что когда-нибудь женится, но не сказал, на ком",
    "url": "https://www-interfax-ru.cdn.ampproject.org/v/s/www.interfax.ru/amp/643286?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17376506915631&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.interfax.ru%2Frussia%2F643286",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Русофилы, MAGA-коммунисты и внук Манделы",
    "url": "https://dossier.center/mdr/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Расследования - Досье",
    "url": "https://dossier.center/investigations/#nazif",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Центр «Досье»",
    "url": "https://dossier.center/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Тайные страсти Жириновского - Экспресс газета",
    "url": "https://www.eg.ru/politics/50471/amp/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "The mysterious novelist who foresaw Putin’s Russia – and then came to symbolise its moral decay | Russia | The Guardian",
    "url": "https://www.theguardian.com/news/2025/jan/09/victor-pelevin-the-mysterious-novelist-who-foresaw-putins-russia-and-then-came-to-symbolise-its-moral-decay",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "펠레빈"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мальчик, который кричал «Волк!»: как работают телеграм-отставки чиновников",
    "url": "https://actualcomment.ru/malchik-kotoryy-krichal-volk-kak-rabotayut-telegram-otstavki-chinovnikov-1906181711.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "'Putin' Sells Globally Ahead of Cannes",
    "url": "https://variety.com/2024/film/global/patryk-vega-ai-putin-kinostar-cannes-1236000498/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вещий Олег: биография Дерипаски | Forbes.ru",
    "url": "https://www.forbes.ru/ekonomika/lyudi/7207-veshchii-oleg-biografiya-deripaski",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "데리파스카"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Особое мнение» Дмитрия Быкова - ЭХО",
    "url": "https://echofm.online/programs/osoboe-mnenie/osoboe-mnenie-301",
    "date": "2026-12-18",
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
    "url": "https://newtimes.ru/articles/detail/204834/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Путин приходил к власти 18 лет назад. Кинорежиссер Манский и его уникальные кадры",
    "url": "https://www.currenttime.tv/a/29084351.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "만스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пиния среди пней: \"публикация прослушек - это особая форма доноса\" // \"Борцы с российской властью нервно курят в сторонке\" - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20230823011750/https://www.compromat.ru/page_14463.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "ВЕДОМОСТИ - Волошин: пришел конец, и это я старался донести до Березовского",
    "url": "https://web.archive.org/web/20111117112435/https://www.vedomosti.ru/newsline/news/1420647/voloshin_prishel_konec_i_eto_ya_staralsya_donesti_do",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "볼로신",
      "베레좁스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин раздал портфели - Коммерсантъ",
    "url": "https://www.kommersant.ru/doc/151054",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "볼로신"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Волошин – загадочный человек Кремля | ИА Реалист",
    "url": "https://realtribune-ru.cdn.ampproject.org/v/s/realtribune.ru/news-authority-2257/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17357500896266&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Frealtribune.ru%2Fnews-authority-2257%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "볼로신"
    ]
  },
  {
    "category": "러시아어",
    "title": "www.kavkazcenter.com",
    "url": "https://web.archive.org/web/20240000000000*/https://www.kavkazcenter.com/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Арт-проект и никакого троллинга»: блиц-интервью с автором «Секса со Сталиным» — Инди на DTF",
    "url": "https://dtf.ru/indie/53069-art-proekt-i-nikakogo-trollinga-blic-intervyu-s-avtorom-seksa-so-stalinym",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "스탈린"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Барак, где живет смотрящий, называется Кремлем\". - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20230823010807/https://www.compromat.ru/page_34182.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Путинюгенд\" устроил провокацию против Петербургского \"ЯБЛОКА\"",
    "url": "https://web.archive.org/web/20071114173454/http://www.spb.yabloko.ru/pbl/1495.php",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Журнальный зал | Континент, 2003 N115 | Евгений ЕРМОЛИН. Письмо от Вовочки.",
    "url": "https://web.archive.org/web/20150104053158/http://magazines.russ.ru/continent/2003/115/ermol-pr.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Теплоход «Иосиф Бродский» • Александр Проханов | «Ультра.Культура» Издательство Ильи Кормильцева",
    "url": "https://ultraculture.ru/docs/books/102_brodski/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "프로하노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Анатолий Чубайс: цитаты о политике, бизнесе и личной жизни",
    "url": "https://www.kommersant.ru/doc/2212682",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "추바이스"
    ]
  },
  {
    "category": "그외",
    "title": "Banany, jabłka, woda sodowa i wino\". Historia człowieka, który \"stworzył\" Putina",
    "url": "https://wiadomosci.onet.pl/swiat/banany-jablka-woda-sodowa-i-wino-historia-czlowieka-ktory-stworzyl-putina/ge8wv9j",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Путин и казино: кто остался в выигрыше",
    "url": "https://www.svoboda.org/a/24490369.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дело Путина",
    "url": "https://www.svoboda.org/a/27081099.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Правда ли, что в 1999 году у Ельцина не было других реальных вариантов преемника, кроме Путина? Фрагмент книги Ильи Жегулева «Ход царем». С предисловием, которое журналист написал специально для «Медузы» — Meduza",
    "url": "https://meduza.io/feature/2021/10/20/pravda-li-chto-v-1999-godu-u-eltsina-ne-bylo-drugih-realnyh-variantov-preemnika-krome-putina",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "옐친",
      "일리야 지굴레프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Зеленский – портрет украинского тирана — Фонд стратегической культуры",
    "url": "https://www.fondsk.ru/news/2024/12/14/zelenskiy-portret-ukrainskogo-tirana.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "젤렌스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Последний натурал Европы». Что пишут об известных политиках в фанфикшенах – МБХ медиа",
    "url": "https://mbk-news.appspot.com/suzhet/poslednij-natural/?amp",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Завтра — еженедельная газета",
    "url": "https://web.archive.org/web/20141128160422/http://zavtra.ru/content/view/2005-07-2721/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мордор",
    "url": "https://drugoros.ru/kultfront/mordor",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков: У меня нет блогов в соцсетях :: Новости дня / ВЗГЛЯД",
    "url": "https://m.vz.ru/news/2013/1/15/615971.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Проверка браузера перед переходом на сайт",
    "url": "https://iz.ru/news/552844",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "www.fontanka.ru",
    "url": "https://www.fontanka.ru/2019/01/23/126/?ref=t",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "*****, Вернуть любой ценой — фанфик по фэндому «Политика»",
    "url": "https://ficbook.net/readfic/13615571?__cf_chl_tk=vU6vsfRQ7DSrINJi4OX5_JwqkIJ7wwlfdRdu1G0oeno-1744898886-1.0.1.1-XBO5nVA80puzT4kqArHGDIwSiz1oABb.iLRMycqdMkQ",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пять лет Болотной: как власть отреагировала на протесты - BBC News Русская служба",
    "url": "https://www.bbc.com/russian/features-38266529",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин опроверг версию о распавшемся «тандеме» с Медведевым: Политика: Россия: Lenta.ru",
    "url": "https://lenta.ru/news/2020/02/20/tandem/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "메드베데프"
    ]
  },
  {
    "category": "러시아어",
    "title": "флаги партий",
    "url": "https://www.vexillographia.ru/russia/mod_par3.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мы долго отговаривали автора этого текста, но он очень хотел послушать альбом Инстасамки и Сергея Шнурова Вот ради чего он страдал — Meduza",
    "url": "https://meduza.io/feature/2024/11/26/my-dolgo-otgovarivali-avtora-etogo-teksta-no-on-ochen-hotel-poslushat-albom-instasamki-i-sergeya-shnurova",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "인스타삼카",
      "시누로프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Inopressa",
    "url": "https://www.inopressa.ru/pwa/article/25Oct2011/inopressa/badminton.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ещё раз о «глубинном народе» | Петр и Мазепа",
    "url": "https://petrimazepa.com/ru/eschyo_raz_o_glubinnom_narode",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Кириенко: биография, карьера и фото",
    "url": "https://www.kommersant.ru/doc/3108079#comments",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "키리옌코"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вице-король Донбасса «Медуза» рассказывает, как Сергей Кириенко за время войны попал в «ближний круг» Владимира Путина, а теперь готовит присоединение Донбасса и «образ будущей России» — Meduza",
    "url": "https://meduza.io/amp/feature/2022/06/08/vitse-korol-donbassa",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "키리옌코"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин — это правитель консервативного нигилизма",
    "url": "https://web.archive.org/web/20201231004615/https://zavtra.ru/blogs/ya_uzhe_vizhu_rezul_tat_virozhdeniya_svoih_idej",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков дискредитирует Березовского: команда Волошина разводится с олигархом",
    "url": "https://polit.ru/articles/mir/surkov-diskreditiruet-berezovskogo-komanda-voloshina-razvoditsya-s-oligarkhom-2000-07-12/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "볼로신",
      "베레좁스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дугин: правда о Лимонове :: Политика / ВЗГЛЯД",
    "url": "https://vz-ru.cdn.ampproject.org/v/s/vz.ru/amp/politics/2007/5/18/82996.html?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_ct=1729918215442&_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17299182130743&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fvz.ru%2Fpolitics%2F2007%2F5%2F18%2F82996.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов БИБЛИОГРАФИЯ",
    "url": "https://www.limonow.de/#",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Двадцать лет спустя: чем занимались российские бизнесмены в 1990-х | Forbes Life",
    "url": "https://www.forbes.ru/forbeslife-photogallery/dosug/300407-dvadtsat-let-spustya-chem-zanimalis-rossiiskie-biznesmeny-v-199?image=155005",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Горбачёв был в бешенстве!»- Назарбаев рассказал о скандале Ельцина и Горбачёва",
    "url": "https://dzen.ru/a/ZO4XefthzAHxKqMe",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "옐친",
      "고르바초프",
      "나자르바예프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Конец эпохи Суркова во внешней политике России на постсоветском пространстве: что дальше? - lovejoy7777777 — КОНТ",
    "url": "https://cont.ws/@lovejoy7777777/1591386",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин, оказывается, еврей, а Сурков чеченец - Kavkazcenter.com",
    "url": "https://www.kavkazcenter.com/russ/content/2003/01/16/3316/voloshin-okazyvaetsya-evrej-a-surkov-chechenets.shtml",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "볼로신"
    ]
  },
  {
    "category": "러시아어",
    "title": "«И „Рома“, и „БАБ“ — это акция Лужкова»: как это делалось в Москве-99 | Открытый Университет",
    "url": "https://openuni.io/course/2/lesson/20/material/301/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "루시코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Это языческая парадигма. Это создание идола». Религиовед Александр Солдатов о военной эзотерике РПЦ - Полигон",
    "url": "https://poligonmedia.appspot.com/aleksandr-soldatov/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "알렉산드르 솔다토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Две-три недели максимум – и война закончится». Арестович объяснил те свои слова",
    "url": "https://nashaniva-com.cdn.ampproject.org/v/s/nashaniva.com/?amp_gsa=1&_js_v=a9&c=amp&i=345688&lang=ru&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17311351264033&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fnashaniva.com%2Fru%2F345688",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "러시아어",
    "title": "Арестович в интервью \"АК\": Украине нужен стратегический перелом в войне | За рубежом | ERR",
    "url": "https://rus.err.ee/1609119572/arestovich-v-intervju-ak-ukraine-nuzhen-strategicheskij-perelom-v-vojne",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "러시아어",
    "title": "Издательство Терлецки Комикс - магазин бумажных книг - страница 2",
    "url": "https://terletski.ru/bookstore/page-2/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дмитрий Евгеньевич Галковский - Традиция",
    "url": "https://m.traditio.wiki/%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B9_%D0%95%D0%B2%D0%B3%D0%B5%D0%BD%D1%8C%D0%B5%D0%B2%D0%B8%D1%87_%D0%93%D0%B0%D0%BB%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "갈콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Игорь Стрелков — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%98%D0%B3%D0%BE%D1%80%D1%8C_%D0%A1%D1%82%D1%80%D0%B5%D0%BB%D0%BA%D0%BE%D0%B2",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "스트렐코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Я должен был ему помогать, а он мне», - Жириновский о первом сексуальном опыте | Межа",
    "url": "https://mezha-net.cdn.ampproject.org/v/s/mezha.net/ua/movie/103654-ya-dolzhen-byl-emu-pomogat-a-on-mne-zhirinovskij-o-pervom-seksualnom-opyte/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17304693723442&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fmezha.net%2Fua%2Fmovie%2F103654-ya-dolzhen-byl-emu-pomogat-a-on-mne-zhirinovskij-o-pervom-seksualnom-opyte%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Betelgeuse | Paideuma.tv",
    "url": "https://paideuma.tv/group/betelgeuse",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "Hans Zivers - Кровавый Навет",
    "url": "http://zivers.lenin.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Все любят мертвых. Но я пока жив» «Россия 34» — лучший альбом Славы КПСС. Прямой и честный, без всяких ухмылок — Meduza",
    "url": "https://meduza.io/feature/2024/10/30/vse-lyubyat-mertvyh-no-ya-poka-zhiv?utm_source=twitter&utm_medium=main",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "슬라바 KPSS"
    ]
  },
  {
    "category": "러시아어",
    "title": "Роль молодежи Бурятии в реализации политики атеизации населения (1920-е гг. ) – тема научной статьи по истории и археологии читайте бесплатно текст научно-исследовательской работы в электронной библиотеке КиберЛенинка",
    "url": "https://cyberleninka.ru/article/n/rol-molodezhi-buryatii-v-realizatsii-politiki-ateizatsii-naseleniya-1920-e-gg",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Домогательства Жириновского",
    "url": "https://web.archive.org/web/20230711002205/https://spletnik.ru/155808_domogatelstva-zhirinovskogo",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Жириновский — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%96%D0%B8%D1%80%D0%B8%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "지리놉스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Это была функция не просто кукловода, но демиурга\" - РИА Новости, 01.03.2020",
    "url": "https://ria.ru/20130508/936479439.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Зенькович Н. А. \"Покушения и инсценировки: От Ленина до Ельцина.\"",
    "url": "https://web.archive.org/web/20070928120009/http://galaxy.com.ua/publications/library/pokush/16.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "옐친",
      "레닌"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Апокалипсис уже наступил\" Интервью с писателем Захаром Прилепиным: Культура: Lenta.ru",
    "url": "https://lenta.ru/articles/2011/05/11/zakhar/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кремлевские стенания - Коммерсантъ",
    "url": "https://www.kommersant.ru/doc/1642377",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "ХОДОРКОВСКИЙ О СУРКОВЕ » СКАНДАЛЫ.ру",
    "url": "https://web.archive.org/web/20170731163601/https://scandaly.ru/2005/08/04/hodorkovskij-o-surkove/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Орден непорочного Единорога",
    "url": "https://web.archive.org/web/19981202080122/http://gelios.hypermart.net/edinorog.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Александр Дугин: антинационалист, антирасист и антибелый психопат, выдающий себя за антиглобалиста. Часть 3. | Манифест | Дзен",
    "url": "https://dzen.ru/a/ZJHXn1hMygP8ce03",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "www.nazbol.ru: Национальный Футбол — обзоры матчей, новости",
    "url": "https://archive.is/www.nazbol.ru",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Дугин и Лимонов придумали НБП: отрывок из книги «Черный ветер, белый снег» - Афиша Daily",
    "url": "https://daily.afisha.ru/culture/5141-kak-dugin-i-limonov-pridumali-nbp-otryvok-iz-knigi-chernyy-veter-belyy-sneg/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Арестович скандал - экс-советника ОП обвинили в жестком сексизме",
    "url": "https://www.unian.net/society/arestovich-skandal-eks-sovetnika-op-obvinili-v-zhestkom-seksizme-12407964.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Понимает, что влип\": против Арестовича открыли производство из-за сексистских заявлений",
    "url": "https://www.unian.net/society/ponimaet-chto-vlip-protiv-arestovicha-otkryli-proizvodstvo-iz-za-seksistskih-zayavleniy-12423654.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "러시아어",
    "title": "vesti.ua",
    "url": "https://vesti.ua/files/aleksej-arestovich-chto-izvestno-o-glavnom-psihoterapevte-strany",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Кто такой и чем знаменит Алексей Арестович – «Холод»",
    "url": "https://holod.media/2022/08/12/arestovich/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "영어",
    "title": "Ivan Ilyin, Putin’s Philosopher of Russian Fascism | Timothy Snyder | The New York Review of Books",
    "url": "https://www.nybooks.com/online/2018/03/16/ivan-ilyin-putins-philosopher-of-russian-fascism/?lp_txn_id=1560591",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "이반 일린",
      "티머시 스나이더"
    ]
  },
  {
    "category": "러시아어",
    "title": "В молодости носил прозвище Жако, писал о Путине только большими буквами, в бизнес попал благодаря однокласснику «Проект» выпустил большой материал о Пригожине. Вот некоторые факты из него — Meduza",
    "url": "https://amp.meduza.io/amp/feature/2023/07/12/v-molodosti-nosil-prozvische-zhako-pisal-o-putine-tolko-bolshimi-bukvami-v-biznes-popal-blagodarya-odnoklassniku",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "프리고진"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин с человеческим лицом // Немного теплых красок для избирателя - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20230822231648/https://www.compromat.ru/page_9354.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Одиночество полукровки? | Петр и Мазепа",
    "url": "https://petrimazepa.com/ru/odinocestvo_polukrovki",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Компромат Бориса Березовского: Как западные спецслужбы готовят свержение Путина - KP.RU",
    "url": "https://www.kp.ru/daily/26365.3/3245334/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "베레좁스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Агония и гипноз. Дугин о статье Суркова про «век путинизма»",
    "url": "https://nsn.fm/policy/policy-agoniya-i-gipnoz-dugin-o-state-surkova-pro-vek-putinizma",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Экс-советник администрации президента обвинил Суркова в плагиате путинизма",
    "url": "https://nsn.fm/policy/policy-eks-sovetnik-administracii-prezidenta-obvinil-surkova-v-plagiate-putinizma",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как развивалось дело режиссера Серебренникова. От встречи с президентом - до годовщины ареста - BBC News Русская служба",
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/features-45249032.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17422262937465&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Ffeatures-45249032",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "세레브렌니코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коржаков признался, что Ельцин предлагал ему убить Хасбулатова и Руцкого — newizv.ru",
    "url": "https://newizv-ru.cdn.ampproject.org/v/s/newizv.ru/news/2022-12-30/korzhakov-priznalsya-chto-eltsin-predlagal-emu-ubit-hasbulatova-i-rutskogo-392202?amp=1&_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "옐친",
      "코르자코프",
      "하스불라토프",
      "루츠코이"
    ]
  },
  {
    "category": "러시아어",
    "title": "Борис Немцов: «Эта фраза сбила меня с ног» - Новости - Ельцин Центр",
    "url": "https://yeltsin.ru/news/boris-nemcov-eta-fraza-sbila-menya-s-nog/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "넴초프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Татьяна Юмашева: «Мифы прижились, и с ними очень трудно бороться» | Forbes Woman",
    "url": "https://www.forbes.ru/forbes-woman/karera/303663-mify-prizhilis-i-s-nimi-ochen-trudno-borotsya",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "타티야나 유마셰바"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Юмашев коррумпировал Ельцина",
    "url": "https://www.kasparov.ru/material.php?id=5D6B743B0F7E5",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "옐친",
      "유마셰프"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "ВАВИЛОН: Журналы...: МИТИН ЖУРНАЛ, вып.55: Ярослав МОГУТИН: \"Из новых стехов\"",
    "url": "https://www.vavilon.ru/metatext/mj55/mogutin.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "모구틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Партизаны должны работать с кем угодно» «Медуза» и «Система» рассказывают, как российские бизнесмены помогают оппозиции — и почему они это делают — Meduza",
    "url": "https://meduza.io/feature/2025/03/26/partizany-dolzhny-rabotat-s-kem-ugodno",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Очень много государственных денег. И Игорь Сечин Как «Открытие» превратилось в крупнейший частный банк в стране и почему прогорело. Репортаж Ильи Жегулева — Meduza",
    "url": "https://meduza.io/feature/2017/09/12/ochen-mnogo-gosudarstvennyh-deneg-i-igor-sechin",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "세친",
      "일리야 지굴레프"
    ]
  },
  {
    "category": "러시아어",
    "title": "СМИ рассказали о разногласиях Набиуллиной с Улюкаевым и Сечиным",
    "url": "https://www.forbes.ru/news/329255-smi-rasskazali-o-raznoglasiyakh-nabiullinoi-s-ulyukaevym-i-sechinym",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "세친",
      "나비울리나",
      "울류카예프"
    ]
  },
  {
    "category": "영어",
    "title": "EXCLUSIVE. Vladislav Sourkov, the wizard of the Kremlin : \"Russia will expand in all directions, as far as God wills\" – L'Express",
    "url": "https://www.lexpress.fr/monde/europe/exclusive-vladislav-sourkov-the-kremlins-wizard-russia-will-expand-in-all-directions-as-far-as-god-WWIE5OJMPVHJ5KTTAHNLE4WPME/?cmp_redirect=true",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Жестче надо, до слюней кровавых». Что известно о «переписке Невзлина» и нападениях на Волкова, Жданова и Петрачкову — The Insider",
    "url": "https://theins.ru/inv/274550",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "네브즐린"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Главная идея, которой бредит Белоусов, – экономическая мобилизация\". Что известно о новом министре обороны России?",
    "url": "https://www.currenttime.tv/a/glavnaya-ideya-kotoroy-bredit-belousov-ekonomicheskaya-mobilizatsiya/32944024.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "벨로우소프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Центр макроэкономического анализа и краткосрочного прогнозирования",
    "url": "http://www.forecast.ru/default.aspx",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Проверка",
    "url": "https://refdb.ru/look/1348437.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "벨로우소프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Людмила Путина о своем суженом мерзавце: ru_crazy_news — ЖЖ",
    "url": "https://ru-crazy-news.livejournal.com/425856.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "류드밀라 푸티나"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мобилизация в Украине – Кабмин предлагает изменить правила для получения отсрочки для тех, кто учится в профтехучилищах и колледжах – детали законопроекта | OBOZ.UA",
    "url": "https://news.obozrevatel.com/abroad/38942-on-bral-menya-izmorom-lyudmila-putina-rasskazala-vsyu-pravdu-ob-otnosheniyah-s-byivshim-muzhem.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "류드밀라 푸티나"
    ]
  },
  {
    "category": "그외",
    "title": "Останні новини України та світу.- головні новини дня - UAinfo",
    "url": "https://uainfo.org/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "С диггерским приветом! - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20230823191224/https://www.compromat.ru/page_24843.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Владимирович™",
    "url": "https://web.archive.org/web/20230823223947/http://vladimir.vladimirovich.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Владимир Владимирович.ру» «Тимакова носила избранные главы почитать президенту»",
    "url": "https://web.archive.org/web/20121004233857/http://internet.afisha.ru/vladimir/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "티마코바",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Vladimir.vladimirovich.ru — Викиреальность",
    "url": "https://wikireality.ru/wiki/Vladimir.vladimirovich.ru#cite_note-0",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Гламурная\" секта Лимонова - KP.RU",
    "url": "https://www.kp.ru/daily/23665/50405/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "1990년 12월 26일 소련 인민대표대회 결의안 제1866-I호 \"소련 최고 소비에트 위원 중 회원 자격 사임 개인 성명서를 제출한 위원의 사임에 관하여\"",
    "url": "https://web.archive.org/web/20160304202900/http://bazazakonov.ru/doc/?ID=1897866",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Укрепление вертикали власти",
    "url": "https://www.yabloko.ru/Elections/2003/Otchet_IIIs/otchet_IIIs030.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "Осьминог » Страдания по декадентству",
    "url": "https://www.peremeny.ru/books/osminog/3703",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Путин кормил меня суши - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20230823191238/https://www.compromat.ru/page_24806.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Cвой взгляд», 19.10.2007 | zaharprilepin.ru",
    "url": "https://zaharprilepin.ru/ru/pressa/intervyu/svoi-vzglyad.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "К нам едет Пересвет. Отчет за нулевые, Захар Прилепин",
    "url": "https://www.livelib.ru/book/263292/readpart-k-nam-edet-peresvet-otchet-za-nulevye-zahar-prilepin",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "СЛУЧАЙНЫЕ ЗАМЕТКИ (10): sergey_v_fomin — ЖЖ",
    "url": "https://sergey-v-fomin.livejournal.com/308335.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "| Номер 15 (2007) | Литературная Россия",
    "url": "https://web.archive.org/web/20121022031837/http://www.litrossia.ru/2007/15/01412.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Finis Mundi. Записи радиопередач. Дугин Александр, скачать книгу бесплатно",
    "url": "https://modernlib.net/books/dugin_aleksandr/finis_mundi_zapisi_radioperedach/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Цикл: FINIS MUNDI | Paideuma.tv",
    "url": "https://paideuma.tv/course/cikl-finis-mundi",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "@дневники:",
    "url": "https://web.archive.org/web/20170526001457/http://ruspolitics.diary.ru:80/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "http://www.diary.ru/~ruspolitics",
    "url": "https://web.archive.org/web/*/http://www.diary.ru/~ruspolitics/*",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Baron_fon_Zell – профиль автора фанфиков и ориджиналов – Книга Фанфиков",
    "url": "https://ficbook.net/authors/1089295/profile/works#content",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://ficbook.net/readfic/1653079",
    "url": "https://web.archive.org/web/*/https://ficbook.net/readfic/1653079*",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "DataLife Engine > Версия для печати > Смешные картинки дугин",
    "url": "https://funny.klev.club/smeh/print:page,1,4434-smeshnye-kartinki-dugin.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Телеграм удалял ВЧК-ОГПУ / vchkogpu.info",
    "url": "https://vchkogpu.info/ru/konfidencialno/kak-telegram-udalial-vck-ogpu",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Владимир Путин выиграл, потому что назвал вещи своими именами\" - Коммерсантъ",
    "url": "https://www.kommersant.ru/doc/284797",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Le patriotisme d'enfer",
    "url": "http://imperium.lenin.ru/FRIDMAN/PERSONS/dugin.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "От БГ и Курёхина до Лимонова и Дугина (Григорий Саталов) / Проза.ру",
    "url": "https://proza.ru/2022/07/07/1257",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프",
      "두긴",
      "쿠료힌",
      "그레벤시코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Бард Ганс Зиверс, он же Александр Дугин: messie_anatol — ЖЖ",
    "url": "https://messie-anatol.livejournal.com/381205.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Hans Zivers - Кровавый Навет",
    "url": "http://zivers.lenin.ru/#4",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Надо выпить и спать\". Что мы узнали из уникальной хроники Манского о восхождении Путина к власти",
    "url": "https://www.currenttime.tv/a/29102463.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "만스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Культура | Paideuma.tv",
    "url": "https://paideuma.tv/it/taxonomy/term/2584/%2A",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "Прерванное интервью Александра Дугина Би-би-си - BBC News Русская служба",
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/media-38669857.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17463146838571&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Fmedia-38669857",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Тёмный Курёхин: тернии подлинной свободы",
    "url": "https://syg.ma/@asebeia/tyomnyy-kuryohin-ternii-podlinnoy-svobody",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "쿠료힌"
    ]
  },
  {
    "category": "영어",
    "title": "Neo-Platonism | Internet Encyclopedia of Philosophy",
    "url": "https://iep.utm.edu/neoplato/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Jenkers",
    "url": "https://jenkers.com/ru#!t=10292909",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "7 великих русских \"сумасшедших\" - Русская семерка",
    "url": "https://russian7.ru/post/7-velikix-russkix-sumasshedshix/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Поиск на сайте по фразе «интернационал»",
    "url": "https://amdm.ru/search/?q=%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Ленин — гриб» Как гений мистификации Курехин обманул тысячи зрителей и навсегда изменил телевидение в России: ТВ и радио: Интернет и СМИ: Lenta.ru",
    "url": "https://lenta-ru.cdn.ampproject.org/v/s/lenta.ru/articles/2021/07/09/kyrokhin/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17468101241372&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Flenta.ru%2Farticles%2F2021%2F07%2F09%2Fkyrokhin%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "쿠료힌",
      "레닌"
    ]
  },
  {
    "category": "영어",
    "title": "the-cosmology-of-nick-land-bataille-gnosticism-and-contemporary-physics",
    "url": "https://socialecologies.wordpress.com/2015/10/25/the-cosmology-of-nick-land-bataille-gnosticism-and-contemporary-physics/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "닉 랜드"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Сергей Жариков - первый имиджмейкер Жириновского и экс-министр культуры теневого кабинета ЛДПР (1992г.) | Patreon",
    "url": "https://www.patreon.com/posts/sergei-zharikov-41521296?l=it",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "지리놉스키",
      "자리코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как «Прекрасный Дилетант» БГ* видел пепел и хоронил рок-н-ролл? | Культура | ШколаЖизни.ру",
    "url": "https://amp-shkolazhizni-ru.cdn.ampproject.org/v/s/amp.shkolazhizni.ru/culture/articles/64267/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17472189076079&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.shkolazhizni.ru%2Fculture%2Farticles%2F64267%2F%3Fscheme%3Dhttps",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "그레벤시코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Фильм «Лимонов. Баллада»: рецензия, описание сюжета, актеры, дата выхода, где смотреть: Кино: Культура: Lenta.ru",
    "url": "https://lenta-ru.cdn.ampproject.org/v/s/lenta.ru/articles/2025/05/06/v-seti-limonov-kirilla-serebrennikova/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17477326938271&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Flenta.ru%2Farticles%2F2025%2F05%2F06%2Fv-seti-limonov-kirilla-serebrennikova%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프",
      "세레브렌니코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курёхин — Детский альбом (1996) | If music be the food of love, play on",
    "url": "https://xomusic.wordpress.com/2011/07/24/detsky/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Стиль Курехин: что нам досталось от последнего русского авангардиста XX века | BURO.",
    "url": "https://m.buro247.ru/culture/arts/18-jun-2019-stil-kurejin.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Секс со смертью, солнце и сталь: как Юкио Мисима бунтовал против современности",
    "url": "https://snob.ru/literature/seks-so-smertiu-solntse-i-stal-kak-iukio-misima-buntoval-protiv-sovremennosti/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "미시마 유키오"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как одевался писатель и политик Эдуард Лимонов",
    "url": "https://snob.ru/style/narciss-erotoman-buntar-kak-odevalsya-pisatel-eduard-limonov/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Купить Плащ Сталина | Фабрика качественных театральных костюмов «ТИЗ». Доставка по России.",
    "url": "https://www.tizgroup.ru/shop/kostyumy/kostyumy_dlya_muzhchin/voennaya-forma-20-veka/forma-sssr/forma-suhoputnyh-vojsk/plashch-stalina/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "스탈린"
    ]
  },
  {
    "category": "러시아어",
    "title": "artimprint.ru",
    "url": "https://artimprint.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "VII. Референдум о сохранении СССР",
    "url": "https://yurbus.su/referendum-o-sohranenii-sssr",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "Senate to 'start moving' Russia sanctions bill next week, Graham says",
    "url": "https://kyivindependent.com/82-us-senators-back-bone-crushing-russia-sanctions-expected-to-advance-next-week-graham-says/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дело Буданова — Википедия",
    "url": "https://ru.wikipedia.org/wiki/%D0%94%D0%B5%D0%BB%D0%BE_%D0%91%D1%83%D0%B4%D0%B0%D0%BD%D0%BE%D0%B2%D0%B0",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "부다노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков прокомментировал новость о съемках фильма с Лоу в роли Путина — РБК",
    "url": "https://amp.rbc.ru/rbcnews/rbcfreenews/67e291c49a7947f1d797a30e?utm_source=amp_textincutes",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "주드 로"
    ]
  },
  {
    "category": "러시아어",
    "title": "В сети появились первые кадры со съемок фильма о Владимире Путине с Джудом Лоу в главной роли / РП-собрание / Русский пионер",
    "url": "https://ruspioner.ru/sobranie/m/single/12617",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "주드 로"
    ]
  },
  {
    "category": "러시아어",
    "title": "А.Ф.Скляр поет на стихи Мамлеева (день рождения Юрия Мамлеева - 2012) | Paideuma.tv",
    "url": "https://paideuma.tv/video/afsklyar-poet-na-stihi-mamleeva-den-rozhdeniya-yuriya-mamleeva-2012",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "마믈레예프",
      "스클랴르"
    ]
  },
  {
    "category": "러시아어",
    "title": "СЛУЧАЙНЫЕ ЗАМЕТКИ (9): sergey_v_fomin — ЖЖ",
    "url": "https://sergey-v-fomin.livejournal.com/308057.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "«У наших родителей был Высоцкий. У нас — Егор Летов» | Такие дела",
    "url": "https://takiedela.ru/2018/02/yeto-znaet-moya-svoboda/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "영어",
    "title": "Slavoj Zizek tells an old Russian joke",
    "url": "https://www.kritischestudenten.nl/krantje-boord/april-2012/slavoj-zizek-tells-an-old-russian-joke/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지젝"
    ]
  },
  {
    "category": "러시아어",
    "title": "Между Бутыркой и Сиблагом. Судьба поэтессы \"графини Нины Похабиас\"",
    "url": "https://www.sibreal.org/a/mezhdu-butyrkoy-i-siblagom-sudba-skandalnoy-poetessy-grafini-niny-pohabias-/33340170.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "니나 포하비아스"
    ]
  },
  {
    "category": "러시아어",
    "title": "находил — морфемный разбор (разбор по составу)",
    "url": "https://udarenieru.ru/index.php?word=on&morph_word=%D0%BD%D0%B0%D1%85%D0%BE%D0%B4%D0%B8%D0%BB",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Шесть вопросов «Кобыле и Трупоглазым Жабам»: ельцинисты-мародеры, энергия Америки и чай с бергамотом — Нож",
    "url": "https://knife.media/corpseeyedtoads/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "안톤 바긴"
    ]
  },
  {
    "category": "영어",
    "title": "VEED - Create, Edit & Share Videos Online for free",
    "url": "https://www.veed.io/edit/a161c0c2-0e6b-4711-8f04-d16d69b0add3",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "www.radiowaking.ru",
    "url": "https://www.radiowaking.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "www.perovorecords.ru",
    "url": "https://www.perovorecords.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Дугин А.Г. КАРЛ ШМИТТ: 5 УРОКОВ ДЛЯ РОССИИ",
    "url": "https://virmk.ru/read/d/Dugin_Shmitt.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "두긴"
    ]
  },
  {
    "category": "한국어",
    "title": "heukmyodann",
    "url": "https://heukmyodann.tistory.com/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "A Complete Guide to Osho's Philosophy & Books",
    "url": "https://litfind.bookscape.com/non-fiction/society-spirituality/a-complete-guide-to-oshos-philosophy-books/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "오쇼"
    ]
  },
  {
    "category": "러시아어",
    "title": "Голубое сало – страница 53 | Владимир Сорокин | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/read_book.php?id=81263&p=53",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "소로킨"
    ]
  },
  {
    "category": "러시아어",
    "title": "Митин журнал",
    "url": "http://kolonna.mitin.com/books/debrjan/plav07.shtml",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская - Нежная агрессия паутины читать онлайн, стр. 8",
    "url": "https://libking.ru/books/prose-/prose-contemporary/122597-8-evgeniya-debryanskaya-nezhnaya-agressiya-pautiny.html#book",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская - Учитесь плавать (сборник) читать онлайн, стр. 40",
    "url": "https://libking.ru/books/prose-/prose-contemporary/122596-40-evgeniya-debryanskaya-uchites-plavat-sbornik.html#book",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Евгения Дебрянская - Нежная агрессия паутины читать онлайн",
    "url": "https://libking.ru/books/prose-/prose-contemporary/122597-evgeniya-debryanskaya-nezhnaya-agressiya-pautiny.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "데브랸스카야"
    ]
  },
  {
    "category": "영어",
    "title": "The Post-Soviet Public Sphere: Multimedia Sourcebook of the Russian 1990s",
    "url": "https://postsoviet90s.com/artifacts/evgenia-debryanskaya-i-don-t-give-a-damn-about-public-opinon?thematic_tags%5B%5D=LGBTQ%2B",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "데브랸스카야"
    ]
  },
  {
    "category": "영어",
    "title": "Window on Eurasia -- New Series: ‘Russia Not a Country but a Religion,’ Luchikhin Says",
    "url": "https://windowoneurasia2.blogspot.com/2022/10/russia-not-country-but-religion.html?m=1",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "루치힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Россия – это не страна, это религия",
    "url": "https://web.archive.org/web/20221017124206/https://newizv.ru/comment/dmitriy-luchihin/17-10-2022/rossiya-eto-ne-strana-eto-religiya",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "루치힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лучшие документальные расследования (REN-TV, 2005)…",
    "url": "https://4k-video.ru/fr/id-video/6a7lUM1dAnA/luchshie-dokumentalnye-rassledovaniya-ren-tv-2005-fragment",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "In-Freibug-Sein (реж. Артур Дугин) | Paideuma.tv",
    "url": "https://paideuma.tv/video/freibug-sein-rezh-artur-dugin",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "두긴",
      "아르투르 두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Настя Лысогор: В постели Лимонов просто ноль",
    "url": "https://web.archive.org/web/20111210035636/http://www.stringer.ru/Publication.mhtml?Part=50&PubID=6837",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프",
      "나스티야 리소고르"
    ]
  },
  {
    "category": "러시아어",
    "title": "EMERGENCY EXIT",
    "url": "https://web.archive.org/web/20071020003809/http://www.ee-records.de/booksbody.php?owner=28",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "ed_limonov, posts by tag: Анастасия Лысогор - LiveJournal — LiveJournal",
    "url": "https://ed-limonov.livejournal.com/tag/%D0%90%D0%BD%D0%B0%D1%81%D1%82%D0%B0%D1%81%D0%B8%D1%8F%20%D0%9B%D1%8B%D1%81%D0%BE%D0%B3%D0%BE%D1%80/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프",
      "나스티야 리소고르"
    ]
  },
  {
    "category": "한국어",
    "title": "한울엠플러스",
    "url": "https://www.hanulmplus.kr/books/view.php?idx=1551",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "주가노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "ДК: РЕЦЕНЗИИ И СТАТЬИ",
    "url": "https://www.letov.ru/DK/text.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Музыкальный хостинг. Акатов Евгений. Обломок Унитаза",
    "url": "https://music.lib.ru/a/akatow_e_w/indexvote.shtml",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "예브게니 아카토프"
    ]
  },
  {
    "category": "영어",
    "title": "eventfnt-asia.dsp-api.moloco.com",
    "url": "https://eventfnt-asia.dsp-api.moloco.com/rtb/click?exchange=APPLOVIN&imp_id=18bdb4a7da9c8473c037112cddbfb337ba5835e3&info=ChBSRuzW5dVDTq33EVojhZLsEL-th8gGGhQIARoQjSYVlcmbQJS8cW4hbE5H-CACKgAyAA&campaign_name=TRz1KzTKXKyxypPH&dcr=",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Митин журнал",
    "url": "http://kolonna.mitin.com/people/mogutin/index-2.shtml",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "모구틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ярослав Могутин, последний проклятый поэт",
    "url": "https://bok-o-bok.com/rubrikiblog/yaroslav-mogutin-posledniy-proklyatyy-poet",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "모구틴"
    ]
  },
  {
    "category": "영어",
    "title": "Skin Flick - Peccadillo Pictures",
    "url": "https://www.peccapics.com/product/skin-flick/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "Skin flick (E) | Bruce LaBruce | 1997 | ACMI collection | ACMI: Your museum of screen culture",
    "url": "https://www.acmi.net.au/works/90507--skin-flick-e/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ]
  },
  {
    "category": "영어",
    "title": "Skin Flick (1999) | MUBI",
    "url": "https://mubi.com/en/nl/films/skin-flick",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ]
  },
  {
    "category": "영어",
    "title": "Skin Flick – Pleasure Dome",
    "url": "https://pdome.org/1999/skin-flick/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ]
  },
  {
    "category": "영어",
    "title": "Bruce LaBruce",
    "url": "https://web.archive.org/web/20010301200943/http://www.brucelabruce.com/skin/index.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ]
  },
  {
    "category": "영어",
    "title": "Vimeo On Demand is no longer available on Vimeo",
    "url": "https://vimeo.com/ondemand/skinflick",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "브루스 라브루스"
    ],
    "dead": "keep"
  },
  {
    "category": "러시아어",
    "title": "Емельянов, Валерий Николаевич — Википедия",
    "url": "https://ru.m.wikipedia.org/wiki/%D0%95%D0%BC%D0%B5%D0%BB%D1%8C%D1%8F%D0%BD%D0%BE%D0%B2,_%D0%92%D0%B0%D0%BB%D0%B5%D1%80%D0%B8%D0%B9_%D0%9D%D0%B8%D0%BA%D0%BE%D0%BB%D0%B0%D0%B5%D0%B2%D0%B8%D1%87",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "에멜리야노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Inhalt ForuumRuss 2,2013",
    "url": "https://www1.ku.de/ZIMOS/forum/inhaltruss20.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "www1.ku.de/ZIMOS/forum/docs/forumruss20/17Mitrokhin.pdf",
    "url": "https://www1.ku.de/ZIMOS/forum/docs/forumruss20/17Mitrokhin.pdf",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "영어",
    "title": "Public Thinker: Timothy Snyder on Russia and “Dark Globalization” - Public Books",
    "url": "https://www.publicbooks.org/public-thinker-timothy-snyder-on-russia-and-dark-globalization/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "티머시 스나이더"
    ]
  },
  {
    "category": "러시아어",
    "title": "Семантические хороводы, грань жизни-смерти и язык как друг: интервью с лауреатом «Нацбеста» Михаилом Елизаровым — Нож",
    "url": "https://knife.media/elizarov-nazbest/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "옐리자로프"
    ]
  },
  {
    "category": "한국어",
    "title": "acedirect.co.kr/jsp/pdf/OTA/OTA_P.pdf",
    "url": "https://www.acedirect.co.kr/jsp/pdf/OTA/OTA_P.pdf",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "V–A–C Sreda — Антон Вагин «Так закалялся шоубиз»",
    "url": "https://sreda.v-a-c.org/ru/read-61",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "안톤 바긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Обломок Унитаза: все песни » скачать в MP3 или слушать онлайн бесплатно без регистрации в хорошем качестве – Spaces.im",
    "url": "https://spaces.im/music-online/artist/oblomok-unitaza-228155/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "그외",
    "title": "Григорий Семёнов — Википедиа нэвтэрхий толь",
    "url": "https://mn.m.wikipedia.org/wiki/%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D0%B8%D0%B9_%D0%A1%D0%B5%D0%BC%D1%91%D0%BD%D0%BE%D0%B2",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "그리고리 세묘노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Новости — Heretic Camp",
    "url": "https://heretic.camp/ru/novosti/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "prawdzinski — LiveJournal",
    "url": "https://prawdzinski.livejournal.com/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Неозвученая ранее история: как Лимонов той Весной к Суркову ходил. ВИДЕО | Пикабу",
    "url": "https://pikabu.ru/story/neozvuchenaya_ranee_istoriya_kak_limonov_toy_vesnoy_k_surkovu_khodil_video_7298806",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "수르코프",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лимонов рассказал о следе Суркова в Донецке | Украинская правда",
    "url": "https://www-pravda-com-ua.cdn.ampproject.org/v/s/www.pravda.com.ua/rus/news/2015/05/2/7066673/index.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17556020406639&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.pravda.com.ua%2Frus%2Fnews%2F2015%2F05%2F2%2F7066673%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Так кто придумал «Наших»? В споре между Достоевским и Лимоновым побеждает Сурков — Новая газета",
    "url": "https://novayagazeta-ru.cdn.ampproject.org/v/s/novayagazeta.ru/amp/articles/2011/11/12/46743-tak-kto-pridumal-171-nashih-187?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17556020406639&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fnovayagazeta.ru%2Farticles%2F2011%2F11%2F12%2F46743-tak-kto-pridumal-171-nashih-187",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лимонов: Сурков договорился с главарями «ДНР» и «ЛНР» о чистках среди боевиков из РФ • Портал Компромат",
    "url": "https://m.kompromat1.online/articles/14299-limonov_curkov_dogovorilsja_s_glavarjami_dnr_i_lnr_o_chistkah_sredi_boevikov_iz_rf?utm_referrer=https%3a%2f%2fwww.google.com%2f",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "12 подвигов Венедиктова | Кашин",
    "url": "https://kashin.guru/2014/11/14/aavst/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "베네딕토프",
      "카신"
    ]
  },
  {
    "category": "러시아어",
    "title": "Радиостанция \"Эхо Москвы\" / Спецпроекты / Алексей Венедиктов: Владимир Владимирович, знаете ли Вы?..",
    "url": "https://web.archive.org/web/20100810023435/http://www.echo.msk.ru/doc/700727-echo.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "베네딕토프",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Агентство «Васи». скандалы/детям до 16 не читать — Новая газета",
    "url": "https://novayagazeta.ru/articles/2012/03/20/48898-agentstvo-171-vasi-187",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "August 19, 2025: White House says Putin-Zelensky meeting plans are ‘underway’ following Trump meetings | CNN",
    "url": "https://edition.cnn.com/world/live-news/trump-ukraine-russia-zelensky-putin-08-19-25#cmeiixnbm000d3b6osmsutuwd",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "젤렌스키",
      "트럼프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Так пишется история: maysuryan — ЖЖ",
    "url": "https://maysuryan.livejournal.com/3053672.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Она была жесткая на митингах. Но в жизни — нежная и ранимая» Интервью Игоря Царькова — одного из самых близких друзей Валерии Новодворской, вместе с которой они основали партию «Демократический союз»",
    "url": "https://amp.meduza.io/feature/2023/04/25/ona-byla-zhestkaya-na-mitingah-no-v-zhizni-nezhnaya-i-ranimaya",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "노보드보르스카야",
      "이고르 차르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Новодворская и \"Демократический союз\" в Перестройку: ed_glezin — ЖЖ",
    "url": "https://ed-glezin.livejournal.com/1006006.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "노보드보르스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Поединок (телепередача) — Википедия",
    "url": "https://ru.m.wikipedia.org/wiki/%D0%9F%D0%BE%D0%B5%D0%B4%D0%B8%D0%BD%D0%BE%D0%BA_(%D1%82%D0%B5%D0%BB%D0%B5%D0%BF%D0%B5%D1%80%D0%B5%D0%B4%D0%B0%D1%87%D0%B0)",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Война в Донбассе (2014—2022) — Википедия",
    "url": "https://ru.m.wikipedia.org/wiki/%D0%92%D0%BE%D0%B9%D0%BD%D0%B0_%D0%B2_%D0%94%D0%BE%D0%BD%D0%B1%D0%B0%D1%81%D1%81%D0%B5_(2014%E2%80%942022)",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Современные троцкисты – кто они? – Российская коммунистическая рабочая партия (РКРП-КПСС)",
    "url": "https://xn--j1akbb.xn--p1acf/2020/03/24/%D1%81%D0%BE%D0%B2%D1%80%D0%B5%D0%BC%D0%B5%D0%BD%D0%BD%D1%8B%D0%B5-%D1%82%D1%80%D0%BE%D1%86%D0%BA%D0%B8%D1%81%D1%82%D1%8B-%D0%BA%D1%82%D0%BE-%D0%BE%D0%BD%D0%B8/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"러시아 노동 전선\". 위대한 러시아 백과사전",
    "url": "https://bigenc.ru/c/rossiiskii-ob-edinionnyi-trudovoi-front-baed44",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Сволочей на колени! Каких? – Российская коммунистическая рабочая партия (РКРП-КПСС)",
    "url": "https://web.archive.org/web/20210512151831/https://rkrp-rpk.ru/2014/03/03/%D1%81%D0%B2%D0%BE%D0%BB%D0%BE%D1%87%D0%B5%D0%B9-%D0%BD%D0%B0-%D0%BA%D0%BE%D0%BB%D0%B5%D0%BD%D0%B8-%D0%BA%D0%B0%D0%BA%D0%B8%D1%85/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Присоединиться к Антивоенному комитету",
    "url": "https://antiwarcommittee.info/join/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Российское левое движение: дела хуже, чем у либералов",
    "url": "https://web.archive.org/web/20170806101708/https://www.openrussia.org/notes/711938/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Иногда они возвращаются. Госпропаганда взяла на довольствие националистов. «Черную сотню» однажды тоже благословляли российские власти, но это не спасло от революции — Новая Газета",
    "url": "https://novayagazeta.ru/amp/articles/2023/06/22/inogda-oni-vozvrashchaiutsia",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Anatoly Chubays",
    "url": "https://www.facebook.com/anatoly.chubays/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "추바이스"
    ]
  },
  {
    "category": "러시아어",
    "title": "Спасибо моей \"Матросской тишине\" Михаил Ходорковский Александру Проханову о \"своих университетах\": Россия: Lenta.ru",
    "url": "https://lenta-ru.cdn.ampproject.org/v/s/lenta.ru/articles/2005/09/10/prison/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17576086944782&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Flenta.ru%2Farticles%2F2005%2F09%2F10%2Fprison%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "호도르콥스키",
      "프로하노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Привет от Ходорковского Проханову и Белковскому / Культура / Независимая газета",
    "url": "https://www.ng.ru/culture/2005-10-14/12_privet.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "호도르콥스키",
      "벨콥스키",
      "프로하노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "В Санкт-Петербурге создали нового мэра Москвы в миниатюре",
    "url": "https://www.mk.ru/photo/gallery/1893-28691.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "РУССКИЙ ВИТЯЗЬ - Военно-историческая миниатюра, оловянные солдатики, оловянная миниатюра, Студия Андрея Арсеньева",
    "url": "https://ruvit.ru/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Еврейская жизнь is under construction",
    "url": "https://jewlife.ru/neizvestnyj-zhirinovskij-chto-on-govoril-o-evreyah-izraile-i-holokoste/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ],
    "dead": "keep"
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: Государственный переворот в России стоит 106 миллионов долларов: Россия: Lenta.ru",
    "url": "https://web.archive.org/web/20150618154117/https://lenta.ru/russia/2003/12/01/loneliness/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "벨콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Павловский хочет быть как Белковский // Донос Путину на \"оппозиционную курсу Президента РФ\" группу \"меньшевиков\" Пугачева-Сечина-Иванова - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20240519113758/https://www.compromat.ru/page_13552.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "벨콥스키",
      "세친",
      "파블롭스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Жириновский нашел в Израиле могилу отца и обрел кузена - РИА Новости, 07.06.2008",
    "url": "https://ria.ru/20060625/49993086.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Жириновский как рупор сионизма",
    "url": "https://ruskline.ru/opp/2018/iyul/26/zhirinovskij_kak_rupor_sionizma",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "지리놉스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: \"Цель Путина – Ялта-2\"",
    "url": "https://www.svoboda.org/a/27047314.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "벨콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: Игры в Санкт-Путинбурге и Майдан",
    "url": "https://www-svoboda-org.cdn.ampproject.org/v/s/www.svoboda.org/amp/25259994.html?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17579239842877&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.svoboda.org%2Fa%2F25259994.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "벨콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Станислав Белковский: Рычагов давления на Украину у России не осталось",
    "url": "https://argumentua.com/stati/stanislav-belkovskii-rychagov-davleniya-na-ukrainu-u-rossii-ne-ostalos",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "벨콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Белковский: Я уехал из России в марте, поскольку статья о фейках про вооруженные силы мне вполне угрожала. Читайте на UKR.NET",
    "url": "https://www.ukr.net/ru/news/details/world/93721486.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "벨콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин, Александр",
    "url": "https://lenta.ru/lib/14160884/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "볼로신"
    ]
  },
  {
    "category": "러시아어",
    "title": "Почему Израиль стал убежищем для российских миллиардеров – Еврейская община (литваков) Литвы",
    "url": "https://www.lzb.lt/ru/2022/05/22/%D0%BF%D0%BE%D1%87%D0%B5%D0%BC%D1%83-%D0%B8%D0%B7%D1%80%D0%B0%D0%B8%D0%BB%D1%8C-%D1%81%D1%82%D0%B0%D0%BB-%D1%83%D0%B1%D0%B5%D0%B6%D0%B8%D1%89%D0%B5%D0%BC-%D0%B4%D0%BB%D1%8F-%D1%80%D0%BE%D1%81%D1%81/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Михаил Фридман: «Не так много я встречал людей, которые мне близки в жизни» — НЕМЦОВ МОСТ",
    "url": "https://nemtsov--most-org.cdn.ampproject.org/v/s/nemtsov-most.org/2018/03/31/mikhail-fridman-i-have-not-met-so-many-people-who-are-close-to-me-in-life/amp/?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17581305271198&csi=1&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fnemtsov-most.org%2F2018%2F03%2F31%2Fmikhail-fridman-i-have-not-met-so-many-people-who-are-close-to-me-in-life%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "미하일 프리드만"
    ]
  },
  {
    "category": "러시아어",
    "title": "Молодая Гвардия Единой России — Википедия",
    "url": "https://ru.m.wikipedia.org/wiki/%D0%9C%D0%BE%D0%BB%D0%BE%D0%B4%D0%B0%D1%8F_%D0%93%D0%B2%D0%B0%D1%80%D0%B4%D0%B8%D1%8F_%D0%95%D0%B4%D0%B8%D0%BD%D0%BE%D0%B9_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ъ представил генератор эпитетов по канонам Дмитрия Медведева",
    "url": "https://www.kommersant.ru/doc/7992199?from=editorial_popup",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "메드베데프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Минфин установил исторический рекорд по объему размещения ОФЗ с постоянным купоном | РБК Инвестиции",
    "url": "https://www.rbc.ru/quote/news/article/68dd2aee9a794764fdb01f22",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Гражданство Израиля - адвокатская коллегия \"Эли Гервиц\".",
    "url": "https://aliya.zakon.co.il/?utm_source=google&utm_medium=cpc&utm_campaign=d&utm_content=730761098784&utm_term=&utm_campaign=%D0%9A%D0%9C%D0%A1%20%D0%B1%D0%B0%D0%BD%D0%BD%D0%B5%D1%80%D1%8B%20%D0%93%D1%80%D0%B0%D0%B6%D0%B4%D0%B0%D0%BD%D1%81%D1%82%D0%B2%D0%BE&utm_source=google&utm_medium=cpc&utm_content=Ad%20group%201&utm_term=&gad_source=2&gad_campaignid=22133021978&gclid=CjwKCAjwi4PHBhA-EiwAnjTHuTTWDXUEtzm_9hIAGXbhEJI6a92x5W4jETcVDUiezN0bU0FDBGF1VBoCnDgQAvD_BwE",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "한국어",
    "title": "Maybrook 뉴스 | 공식 사이트",
    "url": "https://www.weapons.co.kr/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Lib.ru : Ходорковский Михаил, Невзлин Леонид. Человек с рублем",
    "url": "https://lit.lib.ru/n/newzlin_l_b/text_0010.shtml",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "호도르콥스키",
      "네브즐린"
    ]
  },
  {
    "category": "러시아어",
    "title": "올렉 데리파스카 — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%9E%D0%BB%D0%B5%D0%B3_%D0%94%D0%B5%D1%80%D0%B8%D0%BF%D0%B0%D1%81%D0%BA%D0%B0",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "데리파스카"
    ]
  },
  {
    "category": "영어",
    "title": "Wikipedia loses challenge against Online Safety Act verification rules",
    "url": "https://www.bbc.com/news/articles/cjr11qqvvwlo.amp",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "세르게이 쿠르기냔 — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%A1%D0%B5%D1%80%D0%B3%D0%B5%D0%B9_%D0%9A%D1%83%D1%80%D0%B3%D0%B8%D0%BD%D1%8F%D0%BD",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "쿠르기냔"
    ]
  },
  {
    "category": "러시아어",
    "title": "Люди разных взглядов: dolboeb — ЖЖ",
    "url": "https://dolboeb.livejournal.com/2249340.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ежедневный Журнал: Юстас - Алексу",
    "url": "https://www.ej.ru/?a=note&id=11566",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кургинян требует с РБК и Дугина 5 млн на тепловизоры для ополченцев",
    "url": "https://iz.ru/news/578509",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "두긴",
      "쿠르기냔"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Отыграл как один из лучших, но затем не справился»: в чем заключается феномен Сергея Удальцова - Москвич Mag",
    "url": "https://moskvichmag.ru/lyudi/otygral-kak-odin-iz-luchshih-no-zatem-ne-spravilsya-v-chem-zaklyuchaetsya-fenomen-sergeya-udaltsova/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "우달초프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Читать онлайн \"Комсомол имени Летова\" - Кузьмин Василий - RuLit - Страница 1",
    "url": "https://www.rulit.me/books/komsomol-imeni-letova-read-706937-1.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "예고르 레토프",
      "바실리 쿠지민"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто и как делает телеграм-канал «ВЧК-ОГПУ»? - BBC News Русская служба",
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/articles/cvgpe1n7wpgo.amp?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=From%20%251%24s&aoh=17603579791716&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Farticles%2Fcvgpe1n7wpgo",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Знаменитые могилы Клещихинского кладбища: как найти могилу Савиновой, Селиванова и участок, где хоронят безродных - 16 августа 2024 | НГС.ру",
    "url": "https://ngs.ru/text/gorod/2024/08/16/73960283/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "Nick Land vs. Aleksandr Dugin Debate | 10/6/25 | Paideuma.tv",
    "url": "https://paideuma.tv/en/video/nick-land-vs-aleksandr-dugin-debate-10625",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "두긴",
      "닉 랜드"
    ]
  },
  {
    "category": "영어",
    "title": "10 Soviet work hard posters to help you fight procrastination",
    "url": "https://www.rbth.com/history/329224-soviet-work-hard-posters/amp",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "Russia Equity Market Index, 1995 – 2026 | CEIC Data",
    "url": "https://www.ceicdata.com/en/indicator/russia/equity-market-index",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Украина под Арестовичем. Школа оккультного беспредела",
    "url": "https://flb.ru/1/4913.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "영어",
    "title": "rogatich Official: Twitter | Linktree",
    "url": "https://linktr.ee/rogatich",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "영어",
    "title": "Music | Sierpien Records",
    "url": "https://sierpienrecords.bandcamp.com/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "영어",
    "title": "Russian Sex Slave Saga: The Ballad of Viktor and Olga",
    "url": "https://www.forbes.com/sites/kiriblakeley/2011/07/15/russian-sex-slave-saga-the-ballad-of-viktor-and-olga/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Мы вечная тупость друг друга». Михаил Елизаров поддерживал «Русскую весну». Но теперь молчит и в новом романе «Юдоль» описывает погружение общества в ад, где никто никого не слышит — Новая газета Европа",
    "url": "https://novayagazeta-eu.cdn.ampproject.org/v/s/novayagazeta.eu/amp/articles/2025/08/10/my-vechnaia-tupost-drug-druga?amp_gsa=1&_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=From%20%251%24s&aoh=17666875958185&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fnovayagazeta.eu%2Farticles%2F2025%2F08%2F10%2Fmy-vechnaia-tupost-drug-druga",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "옐리자로프"
    ]
  },
  {
    "category": "러시아어",
    "title": "7 мест Егора Летова в Омске — Gate 7",
    "url": "https://www.s7.ru/ru/media/blog/mesta-egora-letova/?utm_referrer=https%3A%2F%2Fwww.google.com%2F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "How the Kremlin thinks: Russia's strategic culture and the war for consciousness — Тексти.org.ua",
    "url": "https://texty.org.ua/articles/116975/how-the-kremlin-thinks-russias-strategic-culture-and-the-war-for-consciousness/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Мой Мескалитовый Трип» / Рассказы / Виктор Пелевин :: сайт творчества",
    "url": "https://pelevin.nov.ru/rass/pe-mesc/1.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "펠레빈"
    ]
  },
  {
    "category": "러시아어",
    "title": "Виктор Пелевин — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%92%D0%B8%D0%BA%D1%82%D0%BE%D1%80_%D0%9F%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%BD",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "펠레빈"
    ]
  },
  {
    "category": "영어",
    "title": "Remilia Is 60 Years Behind",
    "url": "https://remilia-60.pages.dev/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "영어",
    "title": "Debunking the Milady Maker Allegations - by Milady Truther",
    "url": "https://miladytruth.substack.com/p/milady",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "영어",
    "title": "What Remilia Believes In: A New Net Art Manifesto",
    "url": "https://paragraph.com/@charlemagnefang/what-remilia-believes-in-a-new-net-art-manifesto",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Президент России - гражданам школьного возраста",
    "url": "http://kids.kremlin.ru/russia/timeout/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Валерия Новодворская: Боже мой, вы хотите спросить, не лесбиянка ли я?!",
    "url": "https://ursa-tm.ru/forum/index.php?/topic/497910-valeriya-novodvorskaya-bozhe-moy-vy-hotite-sprosit-ne-lesbiyanka-li-ya/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "노보드보르스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Новодворская раскрыла журналу Playboy секрет своей девственности | podrobnosti.ua",
    "url": "https://podrobnosti.ua/259987-novodvorskaja-raskryla-zhurnalu-playboy-sekret-svoej-devstvennosti.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "노보드보르스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как Валерия Новодворская в Советском Союзе двухпартийную систему учредила.: ed_glezin — ЖЖ",
    "url": "https://ed-glezin.livejournal.com/1004303.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "노보드보르스카야"
    ]
  },
  {
    "category": "러시아어",
    "title": "Первое азиатское \"Евровидение\" пройдет в ноябре в Бангкоке",
    "url": "https://www.dw.com/ru/pervoe-aziatskoe-evrovidenie-projdet-v-noabre-v-bangkoke/a-76601381",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "«В мире есть царь»",
    "url": "https://zavtra.ru/blogs/2007-03-0771",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Неумоев о Летове (выдержка из книги): ru_grob — ЖЖ",
    "url": "https://ru-grob.livejournal.com/49968.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "예고르 레토프",
      "네우모예프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«У меня кишка тонка пройти путь, какой прошел Летов» — автор «Значит, ураган» Максим Семеляк - Москвич Mag",
    "url": "https://moskvichmag.ru/lyudi/u-menya-kishka-tonka-projti-put-kakoj-proshel-letov-avtor-znachit-uragan-maksim-semelyak/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프",
      "막심 세멜랴크"
    ]
  },
  {
    "category": "러시아어",
    "title": "레토프, 리프니츠키, 사프리킨, 트로이츠키는 세르게이 쿠료킨의 작품 《나를 보라》에 대해 토론할 예정입니다.",
    "url": "http://www.lookatme.ru/flow/posts/music-radar/128471-letov-lipnitskiy-saprykin-i-troitskiy-obsudyat-tvorchestvo-sergeya-kuryohina",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "쿠료힌",
      "트로이츠키",
      "사프리킨",
      "립니츠키",
      "세르게이 레토프"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "semicoloni.com/unit-article/5ff3c6df-098b-48d6-b5ed-1150b7b49a84",
    "url": "https://semicoloni.com/unit-article/5ff3c6df-098b-48d6-b5ed-1150b7b49a84",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ельцин-центр — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%95%D0%BB%D1%8C%D1%86%D0%B8%D0%BD-%D1%86%D0%B5%D0%BD%D1%82%D1%80",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "한국어",
    "title": "www.dcc.mil.kr",
    "url": "https://www.dcc.mil.kr/dssckr/151/subview.do",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Анатолий Чубайс / PhotoXPress",
    "url": "https://www.photoxpress.ru/news_info.asp?news_id=5377266",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "추바이스"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дискурс — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%94%D0%B8%D1%81%D0%BA%D1%83%D1%80%D1%81",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЕРЖ — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%95%D0%A0%D0%96",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "영어",
    "title": "Derrida's Elsewhere (1999) - IMDb",
    "url": "https://www.imdb.com/title/tt0356496/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "데리다"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЧСВ — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%A7%D0%A1%D0%92",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Россия как тестовый полигон — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F_%D0%BA%D0%B0%D0%BA_%D1%82%D0%B5%D1%81%D1%82%D0%BE%D0%B2%D1%8B%D0%B9_%D0%BF%D0%BE%D0%BB%D0%B8%D0%B3%D0%BE%D0%BD",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сталин — дворф — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%A1%D1%82%D0%B0%D0%BB%D0%B8%D0%BD_%E2%80%94_%D0%B4%D0%B2%D0%BE%D1%80%D1%84",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "스탈린"
    ]
  },
  {
    "category": "러시아어",
    "title": "Шаманы, ведьмы и колдуны Кремля — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%A8%D0%B0%D0%BC%D0%B0%D0%BD%D1%8B,_%D0%B2%D0%B5%D0%B4%D1%8C%D0%BC%D1%8B_%D0%B8_%D0%BA%D0%BE%D0%BB%D0%B4%D1%83%D0%BD%D1%8B_%D0%9A%D1%80%D0%B5%D0%BC%D0%BB%D1%8F",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Карлос Кастанеда — Неолурк, народный Lurkmore",
    "url": "https://neolurk.org/wiki/%D0%9A%D0%B0%D1%80%D0%BB%D0%BE%D1%81_%D0%9A%D0%B0%D1%81%D1%82%D0%B0%D0%BD%D0%B5%D0%B4%D0%B0",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "카스타네다"
    ]
  },
  {
    "category": "러시아어",
    "title": "(Punk/Avantgarde/Psychedelic/Post-Punk/New Wave/Dungeon Synth) Обломок Унитаза | КомбинаторЪ - Дискография [2005-2025] (24 релиза), MP3, 256-320 kbps :: RuTracker.org",
    "url": "https://rutracker.org/forum/viewtopic.php?t=3294019",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "콤비나토르"
    ]
  },
  {
    "category": "러시아어",
    "title": "Мертвых Поэтов Не Бывает: \"Панк-рок, лесок, застоя третий срок\", - интервью с Комбинаторомъ.",
    "url": "https://deadandcool.blogspot.com/2014/12/blog-post.html?m=1",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "콤비나토르"
    ]
  },
  {
    "category": "러시아어",
    "title": "Левада-Центр : Электоральные президентские рейтинги в апреле 2026 года (по данным открытого вопроса)",
    "url": "https://www.levada.ru/2026/05/05/elektoralnye-prezidentskie-rejtingi-v-aprele-2026-goda-po-dannym-otkrytogo-voprosa/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "(Не)управляемый — фанфик по фэндому «Oxxxymiron», «Слава КПСС»",
    "url": "https://ficbook.net/readfic/019bfd8e-13d4-7c79-ac43-c4949ff0ca9f#part_content",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "슬라바 KPSS",
      "옥시미론"
    ]
  },
  {
    "category": "러시아어",
    "title": "Максим Суханов/Слава Кпсс - Виктор Пелевин. «Kgbt+ (Кгбт+)». Часть 3 №948610711 | Скачать mp3 бесплатно, слушать онлайн музыку - SkySound7.com",
    "url": "https://xn------5cdbbanc8cvajigdsr0axdfha7a4c.skysound7.com/t/111561535860163946863-%D0%BC%D0%B0%D0%BA%D1%81%D0%B8%D0%BC-%D1%81%D1%83%D1%85%D0%B0%D0%BD%D0%BE%D0%B2-%D1%81%D0%BB%D0%B0%D0%B2%D0%B0-%D0%BA%D0%BF%D1%81%D1%81-%D0%B2%D0%B8%D0%BA%D1%82%D0%BE%D1%80-%D0%BF%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%BD-kgbt-%D0%BA%D0%B3%D0%B1%D1%82-%D1%87%D0%B0%D1%81%D1%82%D1%8C-3/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악",
      "펠레빈",
      "슬라바 KPSS",
      "막심 수하노프"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "KGBT+ (КГБТ+) (с разделением на главы) - Виктор Олегович Пелевин » Страница 65 » Читать книги онлайн полностью бесплатно и без регистрации",
    "url": "https://kniga-online.com/books/proza/russkaja-klassicheskaja-proza/page-65-304706-kgbt-kgbt-s-razdeleniem-na-glavy-viktor-olegovich.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "펠레빈"
    ]
  },
  {
    "category": "러시아어",
    "title": "Виктор Пелевин - Диалектика Переходного Периода Из Ниоткуда В Никуда » Страница 38 » Читать книги онлайн полностью бесплатно и без регистрации",
    "url": "https://kniga-online.com/books/proza/sovremennaja-proza/page-38-124758-viktor-pelevin-dialektika-perehodnogo-perioda-iz.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "펠레빈"
    ]
  },
  {
    "category": "러시아어",
    "title": "Охота на покемонов из будущего / Главная тема / Независимая газета",
    "url": "https://www.ng.ru/subject/2022-10-12/9_1147_book.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "그외",
    "title": "1080_30_29.77_Mar122025_1824x1026.mp4 - Google Drive",
    "url": "https://drive.google.com/file/d/1-1t77pAhJ_0-BdKBKGF4CwvwJN_BOZd_/view?%20usp=drivesdk",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ],
    "dead": true
  },
  {
    "category": "영어",
    "title": "George Soros’s Negative Interactions with the Jewish World",
    "url": "https://besacenter.org/george-soros-jewish-world/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "조지 소로스"
    ]
  },
  {
    "category": "러시아어",
    "title": "О Жене Дебрянской | Евгений ГОЛОВИН",
    "url": "https://golovinfond.ru/content/o-zhene-debryanskoy",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "데브랸스카야",
      "예브게니 골로빈"
    ]
  },
  {
    "category": "영어",
    "title": "The Avant-Garde Pioneer ─ Igor Stravinsky × Pablo Picasso · Artist Type Diagnosis | MusicStory",
    "url": "https://musicstory.art/en/diagnosis/result/oemn",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "ГрОб-Хроники | Летовский семинар — Егор Летов и политическое, или об идеологических миксерах",
    "url": "https://grob-hroniki.org/article/2014/art_2014-xx-xxd.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Философия воды Евгения Головина | Евгений ГОЛОВИН",
    "url": "https://golovinfond.ru/content/about/filosofiya-vody-evgeniya-golovina",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예브게니 골로빈"
    ]
  },
  {
    "category": "러시아어",
    "title": "Пересмешник, придумавший новую русскую литературу. Каким был Дмитрий Александрович Пригов - Сноб",
    "url": "https://snob.ru/amp/3094940/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "프리고프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов близок к Правой Вере, но до Богосаможертвоприношения пока не дотянул 1: skurlatov — ЖЖ",
    "url": "https://skurlatov.livejournal.com/1973377.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Обломки детства, или как Копрофил сбросил пижаму – Telegraph",
    "url": "https://telegra.ph/Oblomki-detstva-ili-kak-Koprofil-sbrosil-pizhamu-05-22",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Эти забавные люди», или как нас запретили на радио – Telegraph",
    "url": "https://telegra.ph/EHti-zabavnye-lyudi-ili-kak-nas-zapretili-na-radio-05-20",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Башлачёвский Текст в жизни и творчестве Янки Дягилевой – тема научной статьи по языкознанию и литературоведению читайте бесплатно текст научно-исследовательской работы в электронной библиотеке КиберЛенинка",
    "url": "https://cyberleninka.ru/article/n/bashlachyovskiy-tekst-v-zhizni-i-tvorchestve-yanki-dyagilevoy",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "얀카 댜길레바",
      "바실라쵸프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин против Путина. Бывший будущий президент – страница 21 | Александр Дугин | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/read_book.php?id=44158&p=21",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "두긴",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЛавДжони | Videos & Movies on Vimeo",
    "url": "https://vimeo.com/185243289?turnstile=1.qS2sZR7ikUjGVa4IbLpRXmAzBA9WmldBRfG6WZ1FWaDlRwFZ8wp3ISYgrAMYUFRziLSmyohZOzMZV3P15s8C0lL4hjJT6Plmmt5xCW_uu8-bFeOlcGrlHiA4Aa9ai-nOQ_gMQG07qfewRGoFVP04AxNQj8uwE9jhf0kuxswX1N0giIXbZytrcdH9QLjRcrcmoezFQWLqMe2UNjbRihCiOIxeREeVXCvL263dA0QY2Q1ygNJXtS4crwwEEEIPWvxlqJURBMPfgcgpa22dw-YpYGSUGLNjFdBSRZkBJeS3ZWn7qcjWh7tJEJg1AqdGs0VopAMkLvFwt-8XqKE5dAGCb0Dgwoa2xlUvxXjovaUxsxyQ07iTGcPleEIqbDdZztOmxQkGaCl5R5Qf6hgyLG2uAvQnKKJEuvxQkWqP0skfbyNiIMLcuXQdxNL4jCzg_BvtPhJDiiKLYANUQROGIVOWkIl-RSA1opN7qCk5LoMTsePivQ2Hx_UVIyuBL-WWz7gawGuYJTfSrsHNUayXh-Svy8CzHycvKn9XO3HrJ8GRIZjgAKpw5YEF-1Sef3I1hwyyYN2I36PhziHkQSXtBhOCYa8uuJP__4KzHXVC3QthEXpJPNk9pcrq7eTLWv2YG4dx.4BNIVFQ7JFo1ShNT2-sXQg.b3e6677247f8e93c46c819734e7f39947a57bfba9f9ed7c3c5c250d59294beb8",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "영어",
    "title": "2007 Munich speech of Vladimir Putin - Wikipedia",
    "url": "https://en.wikipedia.org/wiki/2007_Munich_speech_of_Vladimir_Putin",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "В Европарламенте предложили запретить российскую песню «Сигма бой» — RTVI",
    "url": "https://www.rtvi.com/news/v-evroparlamente-predlozhili-zapretit-rossijskuyu-pesnyu-sigma-boj/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Господин Гексоген – страница 50 | Александр Проханов | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/read_book.php?id=24197&p=50",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "프로하노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Сорокин – биография и список книг | LoveRead.ec",
    "url": "https://loveread.ec/biography-author.php?author=Vladimir-Sorokin",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "소로킨"
    ]
  },
  {
    "category": "러시아어",
    "title": "Острый Угол | Collections | Patreon",
    "url": "https://www.patreon.com/cw/Ugol/collections",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ваучерная приватизация в России — Википедия",
    "url": "https://ru.wikipedia.org/wiki/%D0%92%D0%B0%D1%83%D1%87%D0%B5%D1%80%D0%BD%D0%B0%D1%8F_%D0%BF%D1%80%D0%B8%D0%B2%D0%B0%D1%82%D0%B8%D0%B7%D0%B0%D1%86%D0%B8%D1%8F_%D0%B2_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Голубое сало – автор Владимир Сорокин | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/book-comments.php?book=81263",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "소로킨"
    ]
  },
  {
    "category": "영어",
    "title": "Russia's Best Twitter Parody Accounts — The Moscow Times",
    "url": "https://www.themoscowtimes.com/2015/05/07/russias-best-twitter-parody-accounts-a46397",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кириенко — 60. Чем известен кремлевский куратор внутренней политики — RTVI",
    "url": "https://www.rtvi.com/news/kirienko-60-chem-izvesten-kremlevskij-kurator-vnutrennej-politiki/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "키리옌코"
    ]
  },
  {
    "category": "러시아어",
    "title": "OK",
    "url": "https://ok.ru/video/2171181666770",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "prilepin, записи по тегу Сурков — Живой Журнал — ЖЖ",
    "url": "https://prilepin.livejournal.com/tag/%D0%A1%D1%83%D1%80%D0%BA%D0%BE%D0%B2/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "수르코프",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "Черная обезьяна – страница 9 | Захар Прилепин | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/read_book.php?id=11952&p=9",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "Подписки",
    "url": "https://m.dzen.ru/subscriptions-manager?utm_referrer=sso.dzen.ru&sso_failed=blocked&uuid=a0fccf60-c3b6-413d-86a1-2a02a9cbd0a1",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "«У них есть программа»: почему Невзлин устраивал охоту на оппозицию — РТ на русском",
    "url": "https://russiatoday.ru/world/video/1405678-pocemu-nevzlin-ustraival-oxotu-na-oppoziciyu",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "네브즐린"
    ]
  },
  {
    "category": "러시아어",
    "title": "Протестное движение в России (2011—2013) — Википедия",
    "url": "https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%BE%D1%82%D0%B5%D1%81%D1%82%D0%BD%D0%BE%D0%B5_%D0%B4%D0%B2%D0%B8%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5_%D0%B2_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D0%B8_(2011%E2%80%942013)#%D0%9C%D0%B0%D0%B9_2012_%D0%B3%D0%BE%D0%B4%D0%B0",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Лимонов против Путина – страница 21 | Эдуард Лимонов | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/read_book.php?id=36667&p=21",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "리모노프",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Опросы на Царьград",
    "url": "https://tsargrad.tv/polls/147",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "영어",
    "title": "z_archive.tripod.com",
    "url": "https://z_archive.tripod.com/kontorer/eurasia.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Нацболов продали Невзлину | Номад | 28.02.2006",
    "url": "https://nomadkz.su/?a=3-200602280008",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "네브즐린"
    ]
  },
  {
    "category": "러시아어",
    "title": "news.bbc.co.uk",
    "url": "http://news.bbc.co.uk/hi/russian/russia/newsid_6969000/6969674.stm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "vtoroj-zakaz-nevzlina",
    "url": "https://prigovor.ru/article/vtoroj-zakaz-nevzlina",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "네브즐린"
    ]
  },
  {
    "category": "러시아어",
    "title": "Lib.ru/Остросюжетная: Ольбик Александр. Борис Ельцин открывает Америку",
    "url": "https://det.lib.ru/o/olbik/bnewamerikedoc.shtml",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "옐친"
    ]
  },
  {
    "category": "영어",
    "title": "Ukraine's Cultural Diplomacy Month 2025/Participants - Meta-Wiki",
    "url": "https://meta.wikimedia.org/wiki/Ukraine%27s_Cultural_Diplomacy_Month_2025/Participants",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Свои миры: как начала разрушаться вертикаль власти",
    "url": "https://carnegieendowment.org/ru/posts/2017/01/the-beginning-of-the-end-of-russias-power-vertical",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Политолог – страница 141 | Александр Проханов | Читать онлайн на LoveRead.ec",
    "url": "https://loveread.ec/read_book.php?id=24205&p=141",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "프로하노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Проханов | Дзен",
    "url": "https://dzen.ru/zavtra?sso_failed=blocked&uuid=f5827a94-2349-465e-bf69-992cdc8ef657",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트",
      "프로하노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Околоноля. Театр п/р Олега Табакова. Пресса о спектакле. Рецензии",
    "url": "http://www.smotr.ru/2010/2010_tab_0.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "세레브렌니코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Байки кремлевского диггера",
    "url": "https://web.archive.org/web/20240225130435/https://www.compromat.ru/page_14246.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вход через тело: в \"Менатеп\" Сурков пришел в качестве охранника Михаила Ходорковского // Больше чем поэт - Компромат.Ру / Compromat.Ru",
    "url": "https://web.archive.org/web/20231005020058/https://www.compromat.ru/page_14470.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Яблоко\". Публикации. \"Лимоновец\" Лимонов и \"яблочник\" Иваненко отвечают \"мичуринцу\" Суркову",
    "url": "https://www.yabloko.ru/Publ/2004/2004_10/041005_svob_ivan.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "리모노프"
    ]
  },
  {
    "category": "영어",
    "title": "Who was Mister Putin? An Interview with Boris Nemtsov",
    "url": "https://www.opendemocracy.net/en/odr/who-was-mister-putin-interview-with-boris-nemtsov/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "넴초프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Егор Летов был самым настоящем певцом СВО. Он ведь сблизился с нами не случайно - Лента новостей Мариуполя",
    "url": "https://mariupol-news.ru/society/2023/08/28/55059.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Офицеры и офицерики",
    "url": "https://web.archive.org/web/20230826025706/https://graniru.org/Politics/Russia/m.90737.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Вл.С.Соловьев. ТРИ СИЛЫ",
    "url": "https://www.vehi.net/soloviev/trisily.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "솔로비요프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Бздло, говназия, сцуль. Какими словами россиянам (по мнению РКН) не следует называть Путина",
    "url": "https://zona.media/article/2023/02/10/bzdlo",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "ГрОб-Хроники | Новый взгляд № 10 (161) — Егор Летов: Работа в чёрном",
    "url": "https://grob-hroniki.org/article/1994/art_1994-xx-xxa.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "영어",
    "title": "Stolen identity: how Nikolai Gogol usurped Mykola Hohol",
    "url": "https://www.prospectmagazine.co.uk/culture/60477/stolen-identity-how-nikolai-gogol-usurped-mykola-hohol",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "고골"
    ]
  },
  {
    "category": "영어",
    "title": "https://www.cnn.com/2024/05/30/europe/russia-sexual-violence-occupied-ukraine-intl-cmd/index.html",
    "url": "https://www.cnn.com/2024/05/30/europe/russia-sexual-violence-occupied-ukraine-intl-cmd/index.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "BBC - Adam Curtis Blog: THE YEARS OF STAGNATION AND THE POODLES OF POWER",
    "url": "https://www.bbc.co.uk/blogs/adamcurtis/2012/01/the_years_of_stagnation_and_th.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "애덤 커티스"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кто такие Shortparis: большая история группы - Афиша Daily",
    "url": "https://daily.afisha.ru/music/25449-nam-by-pogorevat-vmeste-kak-shortparis-pytalis-izbegat-politiki-no-ne-smogli/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "The Second Russia // BECAUSE OF THIS ARTICLE EDUARD LIMONOV WAS SENTENCED TO JAIL BY RUSSIAN COURT IN 2001",
    "url": "https://web.archive.org/web/20170614144248/http://grenadef1.tumblr.com/post/155480895519/the-second-russia",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://web.archive.org/web/20120501233441/http://www.gr-oborona.ru/pub/anarhi/1056981513.html",
    "url": "https://web.archive.org/web/20120501233441/http://www.gr-oborona.ru/pub/anarhi/1056981513.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Нападение — лучшая «Оборона»",
    "url": "http://www.gr-oborona.ru/pub/anarhi/1056981513.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ничто за последнее время так не вредило Путину, как «дело Серебренникова». Мнение Юлии Латыниной — Новая газета",
    "url": "https://novayagazeta.ru/articles/2017/08/22/73553-nichto-za-poslednie-neskolko-mesyatsev-tak-ne-vredilo-putinu-kak-delo-serebrennikova",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "세레브렌니코프",
      "라티니나"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коктейль Молотова по методу Кроули, или Кем был Сергей Курехин — Нож",
    "url": "https://knife.media/2-kurekhin-2/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "쿠료힌",
      "크롤리"
    ]
  },
  {
    "category": "러시아어",
    "title": "Улыбайтесь. Вас снимает скрытая камера.: yashin — LiveJournal",
    "url": "https://yashin.livejournal.com/894296.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "일리야 야신"
    ]
  },
  {
    "category": "러시아어",
    "title": "Куда делся хаос? Распаковка стабильности",
    "url": "https://actualcomment.ru/kuda-delsya-khaos-raspakovka-stabilnosti-2111201336.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурковщина",
    "url": "https://svpressa.ru/politic/article/179691/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://www.vsp.ru/2015/02/24/sergej-letov-kuryohin-mne-ochen-napominal-brata/",
    "url": "https://www.vsp.ru/2015/02/24/sergej-letov-kuryohin-mne-ochen-napominal-brata/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "쿠료힌",
      "세르게이 레토프"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Александр Дугин: Знаете, я не люблю юность",
    "url": "http://www.moya-semya.ru/index.php?option=com_content&view=article&id=20308:2023-09-11-13-37-20&catid=94:2011-06-23-06-47-08&Itemid=172",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://cyberleninka.ru/article/n/obschestvo-pamyat-egora-letova-intentsiya-i-retseptsiya",
    "url": "https://cyberleninka.ru/article/n/obschestvo-pamyat-egora-letova-intentsiya-i-retseptsiya",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "책·논문",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "За что Артемий Троицкий не любил Егора Летова?",
    "url": "https://reproduktor.net/2021/08/za-chto-artemij-troickij-ne-lyubil-egora-letova/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "예고르 레토프",
      "트로이츠키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ксения Собчак рассказала, что сидела на коленках у Зеленского - Газета.СПб",
    "url": "https://gazeta.spb.ru/2112365-kseniya-sobchak-rasskazala-chto-sidela-na-kolenkah-u-zelenskogo/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "젤렌스키",
      "솝차크"
    ]
  },
  {
    "category": "러시아어",
    "title": "Рождение Севера",
    "url": "https://actualcomment.ru/rozhdenie-severa-2309262036.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://udaff.com/view_listen/music/129722/",
    "url": "https://udaff.com/view_listen/music/129722/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "Сергей Летов: «Могу ли я еще раз переступить через себя? Могу» | sad wave",
    "url": "https://sadwave.com/2014/12/sergey-letov/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "세르게이 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Кирилл Серебренников поставил спектакль по роману \"Околоноля\" - Новости на Вести.ru",
    "url": "https://www.vesti.ru/article/2129973",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "세레브렌니코프",
      "수르코프"
    ]
  },
  {
    "category": "영어",
    "title": "https://www.reuters.com/article/world/--idUSMSE98301W/",
    "url": "https://www.reuters.com/article/world/--idUSMSE98301W/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "그외",
    "title": "观点｜冯玉军：战争延宕下的俄罗斯时局",
    "url": "https://fddi.fudan.edu.cn/12/ea/c21257a660202/page.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сурков потребовал от \"Единой России\" обеспечить доминирование партии на 15 лет: Россия: Lenta.ru",
    "url": "https://lenta.ru/news/2006/02/27/dominate/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владислав Сурков: \"Мы не просто за демократию.... / COBA",
    "url": "https://www.sova-center.ru/democracy/news/ideology/regime/2005/07/d5189/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Безлюдная демократия и другие политические чудеса 2121 года",
    "url": "https://actualcomment.ru/bezlyudnaya-demokratiya-i-drugie-politicheskie-chudesa-2121-goda-2110111125.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://www.mn.ru/politics/86794",
    "url": "https://www.mn.ru/politics/86794",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ],
    "dead": true
  },
  {
    "category": "러시아어",
    "title": "«Черный кардинал»: в кого превратился хипстер и балагур Владислав Сурков",
    "url": "https://www.forbes.ru/sobytiya/vlast/78076-chernyi-kardinal-v-kogo-prevratilsya-hipster-i-balagur-vladislav-surkov",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Статьи RB | Russian Business — медиа о силе дерзости и денег.",
    "url": "https://rb.ru/article/pavel-hodorkovskiy-surkov-i-voloshin-podstavili-moego-ottsa-video/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "볼로신",
      "호도르콥스키",
      "파벨 호도르콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Павел Ходорковский: «Сурков, я думаю, серьезно подставил моего отца»",
    "url": "https://tvrain.tv/teleshow/sobchak_zhivem/pavel_khodorkovskiy_surkov_ya_dumayu_serezno_podstavil_moego_ottsa-210824/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "호도르콥스키",
      "파벨 호도르콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://dzen.ru/a/Zm2khlIHT0a34lTN",
    "url": "https://dzen.ru/a/Zm2khlIHT0a34lTN",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Никита Каледин. Александр Дугин или подполье выходит наружу",
    "url": "https://stavroskrest.ru/content/nikita-kaledin-aleksandr-dugin-ili-podpole-vyhodit-naruzhu",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "418 МАСОК СУБЪЕКТА",
    "url": "https://web.archive.org/web/20010321005428/http://arctogaia.com:80/public/templars/kurekhin.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "The New Times",
    "url": "https://newtimes.ru/articles/detail/6628/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Политтехнолог всея Руси",
    "url": "https://web.archive.org/web/20110307214831/http://newtimes.ru/articles/detail/35589",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "영어",
    "title": "Echoes from the Kremlin",
    "url": "https://web.archive.org/web/20110711143553/http://russiawatchers.ru/translation/echoes-from-the-kremlin_surkov_s_memoirs_in_post_putin_russia_by_zakhar_prilepin/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "푸틴",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "Юрий Сапрыкин | Лекция 3 | Между «Сегодня» и «Завтра» | Открытый Университет",
    "url": "https://openuni.io/course/1/lesson/3/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "사프리킨"
    ]
  },
  {
    "category": "러시아어",
    "title": "Alexander Dugin | VK",
    "url": "https://vk.com/wall18631635_15326",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Чем сейчас занимается экс-глава администрации президента Волошин? :: Вести Подмосковья",
    "url": "https://vmo24.ru/news/chem_seychas_zanimaetsya_eks-glava_administracii_prezidenta_voloshin",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "볼로신"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путин без Суркова",
    "url": "https://www.svoboda.org/amp/30400036.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Кровавый интеллектуал\". Споры об уходе Суркова и о его наследии",
    "url": "https://www.svoboda.org/a/30397989.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Волошин возвращается…",
    "url": "https://ruskline.ru/news_rl/2019/12/16/voloshin_vozvrawaetsya",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "볼로신"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Хуторской путинизм — это главный соблазн Украины». Интервью Алексея Арестовича о политическом тупике второго года войны и поиске новой стратегии для его страны — Новая газета Европа",
    "url": "https://novayagazeta.eu/amp/articles/2023/10/22/khutorskoi-putinizm-eto-glavnyi-soblazn-ukrainy",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "아레스토비치"
    ]
  },
  {
    "category": "러시아어",
    "title": "Слава в Украине. Взломанная переписка Суркова. Часть II — The Insider",
    "url": "https://theins.ru/politika/34558",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Моя жена — Россия, и мне стыдно быть куколдом»: как правые придумали альтернативу Шаману и устроили фестиваль в Петербурге",
    "url": "https://ostorozhno.media/proryv/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владимир Путин. Россия: национальный вопрос / Политика / Независимая газета",
    "url": "https://www.ng.ru/politics/2012-01-23/1_national.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Интервью:: - Борис Ефимович Немцов. Интервью Литпрому.",
    "url": "https://web.archive.org/web/20160305093833/http://litprom.ru/thread62567.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "넴초프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Поглощая тексты, нужно не забывать о диете» — интервью Владислава Суркова",
    "url": "https://snob.ru/culture/kogda-to-ia-byl-sumasshedshim-interviu-vladislava-surkova/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Я не хочу воевать, я хочу переговоров» Интервью Леонида Невзлина — Meduza",
    "url": "https://meduza.io/feature/2015/09/04/ya-ne-hochu-voevat-ya-hochu-peregovorov#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17266770171316&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fmeduza.io%2Ffeature%2F2015%2F09%2F04%2Fya-ne-hochu-voevat-ya-hochu-peregovorov",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "네브즐린"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://www.proekt.media/guide/piar-rossiyskikh-chinovnikov/",
    "url": "https://www.proekt.media/guide/piar-rossiyskikh-chinovnikov/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коржаков: Путин меня боялся всегда. Когда стал президентом, даже за руку не здоровался, как будто меня не узнал",
    "url": "https://gordonua.com/news/politics/korzhakov-putin-menya-boyalsya-vsegda-kogda-stal-prezidentom-dazhe-za-ruku-ne-zdorovalsya-kak-budto-menya-ne-uznal-364786.html#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17288874060962&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fgordonua.com%2Famp%2Fnews%2Fpolitics%2Fkorzhakov-putin-menya-boyalsya-vsegda-kogda-stal-prezidentom-dazhe-za-ruku-ne-zdorovalsya-kak-budto-menya-ne-uznal-364786.html%23amp_tf%3D%25EC%25B6%259C%25EC%25B2%2598%253A%2520%25251%2524s%26aoh%3D17288874060962%26referrer%3Dhttps%253A%252F%252Fwww.google.com",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "코르자코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Коржаков: Золотов пришел ко мне слесарем, гайки крутил. Тогда он тянул на олигофрена, сейчас уже на имбецила",
    "url": "https://gordonua.com/publications/korzhakov-zolotov-prishel-ko-mne-slesarem-gajki-krutil-togda-on-tyanul-na-oligofrena-sejchas-uzhe-na-imbecila-349212.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "코르자코프",
      "졸로토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://rtvi.com/news/pyat-infarktov-kuda-ty-idesh-to-aleksandr-korzhakov-o-elczine-vyborah-1996-goda-i-prezidentskom-predatelstve/",
    "url": "https://rtvi.com/news/pyat-infarktov-kuda-ty-idesh-to-aleksandr-korzhakov-o-elczine-vyborah-1996-goda-i-prezidentskom-predatelstve/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "코르자코프",
      "옐친"
    ]
  },
  {
    "category": "러시아어",
    "title": "Охранник Ельцина рассказал об объемах выпиваемого президентом спиртного: Политика: Россия: Lenta.ru",
    "url": "https://lenta.ru/news/2022/12/28/skolko/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "옐친"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://24tv.ua/ru/zapis-razgovora-surkova-medvedchuka-o-chem-govorili-krym-novosti_n1552886",
    "url": "https://24tv.ua/ru/zapis-razgovora-surkova-medvedchuka-o-chem-govorili-krym-novosti_n1552886",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프",
      "메드베드추크"
    ]
  },
  {
    "category": "러시아어",
    "title": "archive.li",
    "url": "https://archive.md/2016.11.03-135112/http://cyberhunta.com/news/kiberhunta-peredaet-privet-surkovu/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Плохой ученик Лимонова». История Захара Прилепина — от службы в ОМОН и членства в НБП до одного из главных пропагандистов войны — Новая газета Европа",
    "url": "https://novayagazeta.eu/articles/2023/05/06/plokhoi-uchenik-limonova",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "리모노프",
      "프릴레핀"
    ]
  },
  {
    "category": "러시아어",
    "title": "КРОУЛИ",
    "url": "https://web.archive.org/web/19990219131920/http://arct.hypermart.net/zver.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "크롤리"
    ]
  },
  {
    "category": "러시아어",
    "title": "ТЕКСТЫ И ДОКУМЕНТЫ",
    "url": "https://web.archive.org/web/19981202040606/http://gelios.hypermart.net/texts.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "www.gayru.info/news/rainbow/2018/11/18-39348.htm",
    "url": "https://www.gayru.info/news/rainbow/2018/11/18-39348.htm",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ],
    "dead": "keep"
  },
  {
    "category": "러시아어",
    "title": "«Падение Ельцина с моста»: Комикс о (полу)реальном событии - Enter",
    "url": "https://entermedia.io/weekend/padenie-eltsina-s-mosta-komiks-o-polu-realnom-sobytii/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "옐친"
    ]
  },
  {
    "category": "영어",
    "title": "In conclusion, the two co-authors of “Prison and Freedom” have some different views on Misha-Slava relationship(perhaps there... – @khodorkovskaya on Tumblr",
    "url": "https://www.tumblr.com/khodorkovskaya/149462125930/alleydetour-in-conclusion-the-two-co-authors?source=share",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "호도르콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Фото - Google Drive",
    "url": "https://drive.google.com/drive/folders/1Y1E3K2dlSQUpITGrW7pz8xOUDjCMREWr",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "사이트"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дворец для Путина",
    "url": "https://palace.navalny.com/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "나발니"
    ]
  },
  {
    "category": "러시아어",
    "title": "https://vk.com/video227911657_456239023?list=68402a035307f3586d",
    "url": "https://vk.com/video227911657_456239023?list=68402a035307f3586d",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "영상·음악"
    ]
  },
  {
    "category": "러시아어",
    "title": "одежда егора",
    "url": "https://vk.com/topic-181642_39006366",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "영어",
    "title": "Mikhail Khodorkovsky: How Do You Slay a Dragon? - Mikhail Khodorkovsky",
    "url": "https://khodorkovsky.com/resources/mikhail-khodorkovsky-how-do-you-slay-a-dragon/",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "호도르콥스키"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курёхин (интервью) // \"Новый смысл\", 9 июля 2012 года: ed_limonov — LiveJournal",
    "url": "https://ed-limonov.livejournal.com/625350.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Эдуард Лимонов об антиутопии Оруэлла: halfaman — LiveJournal",
    "url": "https://halfaman.livejournal.com/990305.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Национал-большевизм: конец темы",
    "url": "https://kprf.ru/projects/left/internal/31237.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "К годовщине смерти Курёхина вспомнил прекрасный кадр, буквально…: pamupe_cc — LiveJournal",
    "url": "https://pamupe-cc.livejournal.com/821848.html",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "게시물",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Из жизни будущего списка Forbes. Как Березовский и Авен с Путиным встречались",
    "url": "https://www.forbes.ru/milliardery/351909-iz-zhizni-budushchego-spiska-forbes-kak-berezovskiy-i-aven-s-putinym-vstrechalis",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "푸틴",
      "베레좁스키",
      "아벤"
    ]
  },
  {
    "category": "러시아어",
    "title": "Почему крайне правые считают Сороса злодеем и при чем тут \"еврейский заговор\"? - BBC News Русская служба",
    "url": "https://www-bbc-com.cdn.ampproject.org/v/s/www.bbc.com/russian/features-49623563.amp?amp_gsa=1&amp_js_v=a9&usqp=mq331AQIUAKwASCAAgM%3D#amp_tf=%EC%B6%9C%EC%B2%98%3A%20%251%24s&aoh=17430105713286&referrer=https%3A%2F%2Fwww.google.com&ampshare=https%3A%2F%2Fwww.bbc.com%2Frussian%2Ffeatures-49623563",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사",
      "조지 소로스"
    ]
  },
  {
    "category": "영어",
    "title": "The Finkelstein Formula",
    "url": "https://web.archive.org/web/20221028114132/https://truestoryaward.org/story/230",
    "date": "2026-12-18",
    "summary": "",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "ВТОРОЕ ПРИШЕСТВИЕ БЕСОВ ИЗ ШИЗОИДНОГО ПОДПОЛЬЯ",
    "url": "https://flb.ru/6/4305.html",
    "date": "2026-12-19",
    "summary": "작성자: ЧЕЛНОКОВ АЛЕКСЕЙ\n날짜: 2020/12/21",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Я приду, но только с Дугиным»: как Сергей Курехин стал ведущим лучшей радиопередачи 1990-х",
    "url": "https://knife.media/radio-kuryokhin/",
    "date": "2026-12-19",
    "summary": "작성자: Довлетбий Тхагапсо\n날짜: 5 декабря 2020",
    "tags": [
      "기사",
      "쿠료힌",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Юрий Мамлеев. Шатуны // Мамлеев Ю. В. Собрание сочинений.",
    "url": "https://rvb.ru/20vek/mamleev/01prose/1novels/1shatuny/01.htm",
    "date": "2026-12-19",
    "summary": "",
    "tags": [
      "책·논문",
      "마믈레예프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Что выгодно \"Менатепу\", то выгодно России",
    "url": "https://www.compromat.ru/page_20055.htm",
    "date": "2026-12-19",
    "summary": "작성자: © \"Столица\", №16 (126)\n날짜: 1993",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Менатеп\" был создан на партийные деньги, а крышу ему предоставил Квантришвили",
    "url": "https://www.compromat.ru/page_9957.htm",
    "date": "2026-12-19",
    "summary": "작성자: © Из \"Базы данных СБ Группы \"Мост\"\n날짜: 1997",
    "tags": [
      "기사",
      "크반트리시빌리"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курехин и пределы романтизма - 2",
    "url": "https://proza.ru/2008/07/15/283",
    "date": "2026-12-19",
    "summary": "작성자: Петр Лебедев\n날짜: 2008",
    "tags": [
      "게시물",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Возможно, я самый серьезный человек в мире — после Ленина»",
    "url": "https://daily.afisha.ru/archive/volna/archive/kuryokhin_usa/",
    "date": "2026-12-19",
    "summary": "작성자: Александр Кушнир\n날짜: 22 июня 2012",
    "tags": [
      "기사",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей Курехин: «Все, что я говорю, — чистая правда»",
    "url": "https://www.colta.ru/articles/music_modern/17133-sergey-kurehin-vse-chto-ya-govoryu-chistaya-pravda",
    "date": "2026-12-19",
    "summary": "작성자: Андрей Бухарин, Татьяна Байдакова\n날짜: 23 ЯНВАРЯ 2018",
    "tags": [
      "기사",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Путем немыслимой свободы",
    "url": "https://www.colta.ru/articles/society/11639-putem-nemyslimoy-svobody",
    "date": "2026-12-19",
    "summary": "작성자: Денис Куренов\n날짜: 5 ИЮЛЯ 2016",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Алексей Юрчак. Критическая эстетика в период распада империи: «метод Пригова» и «метод Курехина»",
    "url": "https://syg.ma/@daria-pasichnik/alieksiei-iurchak-kritichieskaia-estietika-v-pieriod-raspada-impierii-mietod-prighova-i-mietod-kuriekhina",
    "date": "2026-12-19",
    "summary": "작성자: Daria Pasichnik\n날짜: 2015/09/08",
    "tags": [
      "책·논문",
      "유르착",
      "프리고프",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Сергей КУРЁХИН: «Национал-большевизм – это свежий ветер и подвижничество»",
    "url": "https://jvania.ru/sergej-kuryohin-naczional-bolshevizm-eto-svezhij-veter-i-podvizhnichestvo/",
    "date": "2026-12-19",
    "summary": "작성자: Дмитрий Жвания\n날짜: 05/1995",
    "tags": [
      "기사",
      "쿠료힌"
    ]
  },
  {
    "category": "러시아어",
    "title": "Курехин. Шкипер о Капитане. Отрывок из книги",
    "url": "https://snob.ru/selected/entry/54272/",
    "date": "2026-12-19",
    "summary": "작성자: Александр Кан\n날짜: 02/11/2012",
    "tags": [
      "기사",
      "쿠료힌",
      "알렉산드르 칸"
    ]
  },
  {
    "category": "러시아어",
    "title": "КНИГА МЁРТВЫХ 2. Двадцать восьмой текст (вторая часть)",
    "url": "https://ed-limonov.livejournal.com/350587.html",
    "date": "2026-12-19",
    "summary": "작성자: Эдуард Лимонов\n날짜: 11th-Jun-2010",
    "tags": [
      "책·논문",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Дело Летова",
    "url": "https://grob-hroniki.org/article/1996/art_1996-03-xxb.html",
    "date": "2026-12-19",
    "summary": "작성자: Дмитрий Невелев\n날짜: 1996.03.xx",
    "tags": [
      "기사",
      "예고르 레토프"
    ]
  },
  {
    "category": "러시아어",
    "title": "ПО БЕЛОМУ СВЕТУ В МЫШЕЛОВКУ",
    "url": "https://cyberleninka.ru/article/n/po-belomu-svetu-v-myshelovku-drugie-pyat-zavetnyh-obrazov-simvolov-sibirskogo-ekzistentsialnogo-panka",
    "date": "2026-12-19",
    "summary": "작성자: Д. О. СТУПНИКОВ\n날짜: 2021",
    "tags": [
      "책·논문"
    ]
  },
  {
    "category": "러시아어",
    "title": "из воспоминаний о Янке. Леонид Федоров (АУКЦЫОН)",
    "url": "https://pasha-popolam.livejournal.com/391317.html",
    "date": "2026-12-19",
    "summary": "작성자: Леонид Федоров\n날짜: 1998/06/05",
    "tags": [
      "게시물",
      "얀카 댜길레바",
      "레오니트 표도로프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Курт и Контрас",
    "url": "https://ru-grob.livejournal.com/490523.html",
    "date": "2026-12-19",
    "summary": "작성자: С.С. и Д.Роттен\n날짜: 1992",
    "tags": [
      "게시물"
    ]
  },
  {
    "category": "러시아어",
    "title": "Ярослав Могутин: \"Я всё тот же шестнадцатилетний подросток\"",
    "url": "https://www.svoboda.org/a/30513769.html",
    "date": "2026-12-19",
    "summary": "작성자: Дмитрий Волчек\n날짜: 31 марта 2020",
    "tags": [
      "기사",
      "모구틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Месть дамского портного",
    "url": "https://www.svoboda.org/a/27407752.html",
    "date": "2026-12-19",
    "summary": "작성자: Максим Кантор\n날짜: 05 декабря 2015",
    "tags": [
      "기사",
      "막심 칸토르"
    ]
  },
  {
    "category": "러시아어",
    "title": "Гранаты на вас не жалко",
    "url": "https://seance.ru/articles/granaty-ne-zhalko/",
    "date": "2026-12-19",
    "summary": "작성자: Михаил Трофименков\n날짜: 25/05/2016",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Как я была нацболом",
    "url": "https://www.kp.ru/daily/22591/18951/",
    "date": "2026-12-19",
    "summary": "날짜: 17 июля 2002",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "Яшин попросил прокуратуру проверить Суркова на причастность к \"поганой пленочке\"",
    "url": "https://m.lenta.ru/news/2010/04/26/yashin/",
    "date": "2026-12-19",
    "summary": "날짜: 26 апреля 2010",
    "tags": [
      "기사",
      "수르코프",
      "일리야 야신"
    ]
  },
  {
    "category": "러시아어",
    "title": "Good bye, golden boy. Первые мысли об уходе Суркова",
    "url": "https://surkov.info/statya-dugina-o-surkove/",
    "date": "2026-12-19",
    "summary": "작성자: Александр Дугин\n날짜: 5th Январь 2012",
    "tags": [
      "기사",
      "수르코프",
      "두긴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Владислав Сурков объявил о формировании в России двухпартийной системы: прогнозы и последствия",
    "url": "https://www.yabloko.ru/Publ/2006/2006_08/060818_svob_reznik.html",
    "date": "2026-12-19",
    "summary": "작성자: Виктор Резунков\n날짜: 16 августа 2006",
    "tags": [
      "기사",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Они все еще и поэты",
    "url": "https://www.svoboda.org/amp/oni-vse-esche-i-poety/32614453.html",
    "date": "2026-12-19",
    "summary": "작성자: Елена Рыковцева\n날짜: 28 сентября 2023",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "ПАРАДИГМА СВАСТИКИ",
    "url": "https://grob-hroniki.org/article/2001/art_2001-04-xxa.html",
    "date": "2026-12-19",
    "summary": "작성자: Сергей Жариков\n날짜: апрель 2001",
    "tags": [
      "기사",
      "자리코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Интервью: «Путин укрепляет государство, а не себя»",
    "url": "https://surkov.info/intervyu-putin-ukreplyaet-gosudarstvo-a-ne-sebya/#more-383",
    "date": "2026-12-19",
    "summary": "작성자: Елена ОВЧАРЕНКО\n날짜: 29th Сентябрь 2004",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "МАНИФЕСТ \"НОВЫХ МАГОВ\"",
    "url": "http://old.guelman.ru/slava/manifest/istochniki/kur-dug.htm",
    "date": "2026-12-19",
    "summary": "작성자: Дугин & Курехин",
    "tags": [
      "책·논문",
      "두긴",
      "쿠료힌"
    ]
  },
  {
    "category": "영어",
    "title": "A U.S. Play Depicted Khodorkovsky’s Rise, Fall, And Clash With Putin. The Tycoon’s Wife Has Sued For Libel.",
    "url": "https://www.rferl.org/a/a-u-s-play-depicted-khodorkovsky-s-rise-fall-and-clash-with-putin-the-tycoon-s-wife-has-sued-for-libel-/30307540.html",
    "date": "2026-12-19",
    "summary": "작성자: Mike Eckel\n날짜: December 04, 2019",
    "tags": [
      "기사",
      "호도르콥스키",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Гражданин кантона Ури",
    "url": "https://www.compromat.ru/page_24835.htm",
    "date": "2026-12-19",
    "summary": "작성자: Елена Трегубова\n날짜: 2003",
    "tags": [
      "기사",
      "트레구보바"
    ]
  },
  {
    "category": "러시아어",
    "title": "\"Его посадили...\"",
    "url": "https://www.compromat.ru/page_24837.htm",
    "date": "2026-12-19",
    "summary": "작성자: Елена Трегубова\n날짜: 2003",
    "tags": [
      "기사",
      "트레구보바"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Кто-то мне на ногу давил, а другой половиной лица улыбался Путину». Шевчук о разговоре с Путиным в 2010 году",
    "url": "https://tvrain.tv/teleshow/notes/shevchuk_rasskazal_o_razgovore_s_putinym-452252/",
    "date": "2026-12-19",
    "summary": "날짜: 07.12.2017",
    "tags": [
      "기사",
      "셰프추크",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "«Впечатление, что Шевчук вывел из себя Путина»",
    "url": "https://www.forbes.ru/ekonomika/vlast/50459-vpechatlenie-chto-shevchuk-vyvel-iz-sebya-putina",
    "date": "2026-12-19",
    "summary": "작성자: Ольга Романова\n날짜: 31 мая 2010",
    "tags": [
      "기사",
      "셰프추크",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Голубое братство НБП",
    "url": "https://web.archive.org/web/20240523083517/https://www.compromat.ru/page_10697.htm",
    "date": "2026-12-19",
    "summary": "날짜: 08.07.2002",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "ПЛАНЕТА НЕЗАСНУВШИХ МЕДВЕДЕЙ. Беседа с Юрием Мамлеевым в связи с французским изданием романа «Шатуны»",
    "url": "http://radashkevich.info/publicistika/publicistika_205.html",
    "date": "2026-12-19",
    "summary": "작성자: АЛЕКСАНДР РАДАШКЕВИЧ\n날짜: 5 сентября 1986",
    "tags": [
      "기사",
      "마믈레예프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Россия: сверхнесовпадение",
    "url": "https://www.colta.ru/articles/society/4222-rossiya-sverhnesovpadenie",
    "date": "2026-12-19",
    "summary": "작성자: Михаил Куртов\n날짜: 12 АВГУСТА 2014",
    "tags": [
      "기사"
    ]
  },
  {
    "category": "러시아어",
    "title": "ДОЛГОЕ ГОСУДАРСТВО ПУТИНА",
    "url": "https://www.ng.ru/ideas/2019-02-11/5_7503_surkov.html",
    "date": "2026-12-19",
    "summary": "작성자: Владислав Сурков\n날짜: 11.02.2019",
    "tags": [
      "기사",
      "수르코프",
      "푸틴"
    ]
  },
  {
    "category": "러시아어",
    "title": "Борис Гребенщиков рассказал правду о встрече рок-музыкантов с Сурковым",
    "url": "https://newdaynews.ru/center/23121.html",
    "date": "2026-12-19",
    "summary": "날짜: 15 апреля 2005",
    "tags": [
      "기사",
      "그레벤시코프",
      "수르코프"
    ]
  },
  {
    "category": "러시아어",
    "title": "ЧЕЛОВЕК КОРОТКОЙ ВОЛИ",
    "url": "https://zavtra.ru/blogs/2002-05-2141",
    "date": "2026-12-19",
    "summary": "작성자: Эдуард Лимонов\n날짜: 21 мая 2002",
    "tags": [
      "기사",
      "리모노프"
    ]
  },
  {
    "category": "러시아어",
    "title": "Людмила НАРУСОВА: «Это мое политическое завещание»",
    "url": "https://novayagazeta.ru/articles/2012/11/08/52265-lyudmila-narusova-171-eto-moe-politicheskoe-zaveschanie-187",
    "date": "2026-12-19",
    "summary": "작성자: Елена Масюк\n날짜: 9 ноября 2012",
    "tags": [
      "기사",
      "나루소바"
    ]
  }
];
