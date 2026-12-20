export type Language = "ru" | "rs" | "en";

export interface Translations {
  ru: Record<string, any>;
  rs: Record<string, any>;
  en: Record<string, any>;
}

export const translations: Translations = {
  ru: {
    brand: {
      name: "Булка"
    },
    nav: {
      appearance: "Внешность",
      habits: "Привычки",
      skills: "Навыки",
      health: "Здоровье",
      conditions: "Условия",
      faq: "Вопросы",
      contact: "Контакты",
      gallery: "Фото"
    },
    cta: {
      adopt: "Хочу познакомиться",
      adopt_aria: "Перейти к разделу с контактами Лены",
      learn_more: "Узнать обо мне больше",
      sticky: "Хочу забрать"
    },
    ui: {
      appearance: {
        specs_title: "Параметры",
        kg_value: "22",
        kg_unit: "кг",
        kg_label: "вес",
        cm_value: "50",
        cm_unit: "см",
        cm_label: "в холке",
        sex_value: "Девочка",
        sex_label: "пол",
        kg: "22 кг",
        cm_withers: "50 см в холке",
        ears: "Уши как у корги",
        tail: "Хвостик крючком как у лайки",
        face: "Морда как у акиту-ину",
        face_sub: "бабушка явно тусовалась с благородными собаками"
      },
      habits: {
        bathroom_title: "Туалет",
        walks_title: "Прогулки",
        behavior_title: "Поведение",
        car_title: "В машине",
        home_title: "Дома",
        food_title: "Еда",
        cats_title: "Жизнь с котами"
      },
      skills: {
        commands_title: "Команды, которые я знаю",
        cmd_sit: "Сидеть",
        cmd_lie: "Лежать",
        cmd_place: "Место",
        cmd_come: "Ко мне",
        cmd_paw: "Дай лапу",
        cmd_ball: "Мячик",
        cmd_no: "Нельзя"
      },
      conditions: {
        adoption_title: "Куда меня отдадут",
        support_title: "Поддержка и связь",
        bonus_title: "Бонус"
      },
      health_card: {
        prefix: "№"
      },
      cardiology: {
        alt: "Кардиологический отчёт от Dr. Filip Božinovski",
        caption: "Кардиология: dirofilaria immitis Stg II, лечится"
      },
      strip: {
        title: "Ещё кадры",
        subtitle: "Подвигайте мышкой влево–вправо или просто смотрите.",
        aria: "Ещё фотографии Булки"
      },
      game: {
        title: "День Булки",
        subtitle: "Маленькая интерактивная история. Каждое утро — новый выбор."
      },
      footer_made: {
        // {LENA} and {ALEX} are placeholders replaced with anchor links in JSX.
        template: "Сделано {LENA} и {ALEX} с любовью к Булке",
        lena: "Леной",
        alex: "Алексом"
      },
      contact: {
        location_title: "Локация",
        location_address1: "Vukov Spomenik",
        location_address2: "возле Super Vero Zira",
        location_city: "Belgrade, Serbia",
        contacts_title: "Связаться с Леной",
        prefilled_message: "Привет! Я по поводу Булки."
      }
    },
    contact_links: {
      telegram: "@larichkina_b",
      telegram_url: "https://t.me/larichkina_b",
      whatsapp: "WhatsApp",
      whatsapp_url: "https://wa.me/qr/BT5L6JR632BHC1",
      instagram: "@lari4kina_babich",
      instagram_url:
      "https://www.instagram.com/lari4kina_babich?igsh=bTVhMjZrMWR2aXhm",
      phone: "+381 61 633 35 71",
      phone_url: "tel:+381616333571"
    },
    hero: {
      title: "Привет! Я собака Булка",
      intro: `Мне где-то 1–2 года, но это не точно. Ветеринар уверен, что я больше не буду расти — вот она я: финальная версия, 22 кг красоты.`,
      story: `Меня нашла девочка **Лена** из России, когда я попрошайничала в ресторане Александр Ски Стажа в Бановом брдо. Я чувствовала себя очень плохо из-за того, что на мне сидело больше **70 клещей**, поэтому Лена решила забрать меня и помочь мне.`,
      current: `Сейчас Лена меня починила, отмыла, научила **всяким премудростям** и ищет мне своих людей. Лена плакала, когда делала этот сайт, потому что хочет меня оставить, но вынуждена каждый год уезжать из Белграда на всю зиму из-за проблем с воздухом. А ей хочется, чтобы **у меня каждый день были свои люди рядом ❤️**`,
      question: "Почитайте про меня. Вдруг вы и есть мои люди?"
    },
    media: {
      hero_alt: "Я смотрю на своё отражение в зеркале лифта",
      hero_caption: "В лифте: ловлю себя в зеркале",
      story_alt: "Я на лавочке с двумя людьми и маленькой лохматой собакой",
      story_caption: "С чужими собаками без драм — даже с этим лохматым",
      appearance_alt: "Меня гладят по голове, я зажмурилась от удовольствия",
      appearance_caption: "Когда чешут за ухом — я в дзене",
      habits_alt: "Я лежу на ковре с косточкой возле постели",
      habits_caption: "Будни: косточка, ковёр, тёплый пол",
      skills_alt: "Я сижу на ковре перед телевизором",
      skills_caption: "Сижу. Жду команду «дай лапу»",
      health1_alt: "Мой рентген: позвоночник и пуля у него",
      health1_caption: "Рентген живота. Пуля у позвоночника — она же не мешает",
      health2_alt: "Мой рентген: задняя лапа",
      health2_caption: "Рентген лапы. Старая травма видна",
      conditions_alt: "Я у ветеринара, Лена меня обнимает",
      conditions_caption: "У ветеринара. Лена в роли скорой помощи",
      contact_alt: "Я с Леной во дворе под деревьями",
      contact_caption: "Двор у Вукова споменика. Можем встретиться здесь",
      strip: {
        home_alt: "Я лежу дома, кошки сидят у окна на подоконнике",
        home_caption: "Кошки по своим делам, я — по своим",
        vet_alt: "Я лежу на ковре в гостях, на заднем плане телевизор",
        vet_caption: "Команды я учу. Иногда даже выполняю",
        park_alt: "Я в парке с другой собакой и двумя людьми",
        park_caption: "В парке с друзьями",
        car_walk_alt: "Я с Леной у машины, уже тяну поводок в сторону дел",
        car_walk_caption: "Машины меня не пугают. Я деловая, иду по маршруту",
        car_alt: "Я с Леной в машине, Лена улыбается на селфи",
        car_caption: "Едем в машине. Меня не укачивает — суперспособность"
      },
      photoset: {
        walk_alt: "Лена ведёт меня по аллее парка",
        walk_caption: "Утренний парк — мой. Лена просто держит поводок",
        portrait_alt: "Я смотрю в камеру",
        portrait_caption: "Да, я красивая. Спасибо, что заметили",
        rug_alt: "Я лежу на ковре в квартире",
        rug_caption: "Это мой ковёр. Прописано в конституции",
        ball_alt: "Я с теннисным мячиком",
        ball_caption: "Мячик. На случай, если вдруг захочется поиграть",
        paw_alt: "Я даю лапу",
        paw_caption: "«Дай лапу» — единственная команда, с которой я полностью согласна",
        balcony_sun_alt: "Я лежу на балконе на солнышке",
        balcony_sun_caption: "Балкон, солнце, я. Классика",
        lick_alt: "Я сижу и облизываюсь на балконе",
        lick_caption: "Только что съела что-то вкусное. Не спрашивайте",
        scratch_alt: "Меня чешут за ухом, я зажмурилась от удовольствия",
        scratch_caption: "Лучшее изобретение человечества. Не ракеты",
        belly_alt: "Я лежу на спине, мне делают массаж живота",
        belly_caption: "Массаж живота по расписанию. Жёвка — бонус",
        hug_alt: "Лена обнимает меня в парке и смеётся",
        hug_caption: "Лена и я — взаимно",
        family_alt: "Семейное фото: Лена, парень, два кота и я",
        family_caption: "Все держат котов. Я лежу и наблюдаю этот театр",
        cat_balcony_alt: "Я нюхаю кота под столиком на балконе",
        cat_balcony_caption: "Живём вместе. Договорились"
      }
    },
    contact_section: {
      open_map: "Открыть на карте",
      reach_out: "Написать Лене",
      reach_out_aria: "Открыть мессенджер Telegram, чтобы написать Лене",
      reach_out_email: "Написать на почту",
      handle_label: "Telegram",
      email_label: "Email"
    },
    footer: {
      tagline: "Булка ищет своих людей",
      maker: "Лена собрала этот сайт, пока я руководила"
    },
    appearance: {
      title: "Внешность",
      description: `Я вешу 22 килограмма, а в холке 50 см высотой. У меня великолепные мягкие уши, как у корги, и хвостик крючком, как у лайки. А мордочка моя похожа на акиту-ину. В общем, моя бабушка явно тусовалась с какими-то благородными собаками.`
    },
    habits: {
      title: "Бытовые привычки",
      bathroom: `Я поняла, что нужно ходить в туалет на улицу на второй день проживания дома, и с тех пор никогда не писала дома.`,
      walks: `Со мной гуляют два раза в день: в 10 утра и в 10 вечера. Я больше люблю сидеть дома, поэтому рада сделать свои дела и пойти домой, но могу и составить компанию для вас на целый день и сходить с вами в банк, в салон красоты, в ресторан и в гости. Там я спокойно лягу возле вас и буду валяться.`,
      behavior: `Я не буду прыгать на других собак или драться с ними — не на помойке же я себя нашла. Могу гулять спокойно и на поводке, и без него: буду ходить вокруг вас и нюхать цветочки.`,
      car: `Я умею сама запрыгивать в машину и спокойно ехать на заднем сиденье. У меня суперспособность — меня никогда не укачивает!`,
      home: `Дома я в основном сплю. Лена не разрешает мне залезать на диван, что я, конечно, считаю дискриминацией. Если вдруг меня оставят одну на целый день, я продолжу спать. Не понимаю собак, которые боятся оставаться дома одни — наоборот же, круто, можно побыть в тишине.`,
      food: `Я ем сухой корм два раза в день. И вкусняшки. Я люблю собачий паштет и сыр.`,
      cats: `Сейчас я живу с двумя котами. Если честно, я их не замечаю: ну ходят и ходят мимо, мне-то что.`
    },
    skills: {
      title: "Навыки",
      intro: `За две недели дома я выучила много команд.`,
      explanation: `Не понимаю, чего тут сложного: просто делаешь, что тебя просят, а тебе потом дают вкусняшку.`
    },
    health: {
      title: "Здоровье",
      intro: "На улице мне досталось.",
      bullet1: `Во-первых, в меня когда-то выстрелил из пневматического пистолета плохой человек. У меня возле позвоночника застряла пуля. Она не вредит моему здоровью, и ее не нужно удалять, если она не начнет болеть.`,
      bullet2: `Во-вторых, очень давно я сломала заднюю лапку. Никто меня не лечил, поэтому она срослась неправильно, и иногда после часовой ходьбы я начинаю хромать. Доктор говорит, ничего страшного, это придает мне шарма!`,
      bullet3: `В-третьих, у меня в сердце живёт сердечный червь. Сейчас он на второй стадии — это самое начало, червяк меньше сантиметра, сердце по УЗИ и кардиограмме в полном порядке (см. отчёт ниже). Лена уже начала его выгонять: следующие полгода мы заходим к ветеринару раз в две недели, отдаём ему 4000 динаров и получаем укол с каплями. Так червь умрёт. Пока лечимся — мне нельзя бегать больше 5 минут, иначе кашляю.`,
      bullet4: `В-четвёртых, меня нельзя стерилизовать, пока мы не прогоним червя. Но если честно, мячик мне нравится больше, чем настырные кобели.`
    },
    conditions: {
      title: "Условия",
      adoption: `Лена говорит, отдаст меня и в квартиру, и в дом, но не разрешит никому держать меня на цепи.`,
      communication: `Ещё она говорит, что хотела бы общаться или вообще дружить с моими новыми людьми. И она заберёт меня обратно, если не срастётся.`,
      support: `Она будет помогать с оплатой моего лечения и стерилизации. А ещё она или наша подруга Ира будут забирать меня на передержку, когда вы решите поехать в путешествие. И ещё она может возить меня на своей машине к ветеринару, чтобы вы не платили за такси.`,
      perk: `Прикиньте, я сразу пристраиваюсь с двумя нянями и личным водителем. Нормально устроилась, да?`
    },
    contact: {
      title: "Как познакомиться со мной?",
      location: `Мы с Леной живём на Вуковом споменике, возле Суперверо Зира. Можете прийти с нами погулять, попить чаю. А если хотите, мы сами приедем к вам познакомиться!`
    },
    faq: {
      title: "Что меня обычно спрашивают",
      subtitle: "Не нашли свой вопрос? Спросите Лену напрямую — она быстрее меня печатает.",
      banner_title: "Если не сложится, Лена заберёт меня обратно.",
      banner_subtitle: "Без обид, без условий, без «попробуйте ещё месяц».",
      kids: {
        q: "А ты с детьми норм?",
        a: "Лена с детьми меня не проверяла, врать не буду. Но я не прыгаю, не кусаюсь, других собак на улице обхожу стороной — базовый набор есть. Хотите подстраховаться — приходите с ребёнком в гости, посмотрим вживую."
      },
      rental: {
        q: "Я снимаю квартиру, можно меня?",
        a: "Можно. Я тихая, вещи не порчу — Лена подтвердит. Если хозяин квартиры просит депозит за собаку — Лена готова поговорить с ним и помочь объяснить, что я не та собака, ради которой переклеивают обои."
      },
      monthly_cost: {
        q: "Сколько я буду тратить в месяц?",
        a: "Корм и плановый визит к ветеринару — после того как добьём червя. Червя я долечиваю на Лене, вас это не касается. Короче, по деньгам я как любая средняя собака — никаких сюрпризов «вот вам ещё одна болячка»."
      },
      guarantee: {
        q: "А что если не сложится?",
        a: "Лена забирает меня обратно. Бесплатно, без обид, без условий."
      },
      other_pets: {
        q: "С другими собаками / котами?",
        a: "С двумя котами живу прямо сейчас и почти не замечаю: ходят и ходят мимо, мне-то что. С другими собаками не лезу и не дерусь — если идёт навстречу настырный кобель, я просто отворачиваюсь. Не мой жанр."
      },
      health: {
        q: "А ты здоровая?",
        a: "Да, но есть нюансы. Сердечный червь — лечится, курс уже идёт. Пуля у позвоночника лежит и никому не мешает. Лапа кривая — добавляет шарма, по словам доктора. Подробности — в разделе «Здоровье», там всё честно: и про пулю, и про лапу, и про червя."
      },
      remote: {
        q: "Я не в Белграде. Можно дистанционно?",
        a: "Зависит, насколько далеко. Белград, Нови Сад и окрестности — нормально: Лена хочет иногда меня навещать, для этого ей надо до меня доезжать. По остальной EU — давайте созвонимся, что-нибудь придумаем. Другой континент, виза, перелёт через полмира — честно: вряд ли."
      },
      deadline: {
        q: "Когда нужно решить?",
        a: "Лена уезжает зимой, точная дата пока плавает. Никто не стоит над душой — но чем раньше определимся, тем спокойнее всем, в первую очередь мне."
      }
    }
  },
  rs: {
    brand: {
      name: "Bulka"
    },
    nav: {
      appearance: "Izgled",
      habits: "Navike",
      skills: "Veštine",
      health: "Zdravlje",
      conditions: "Uslovi",
      faq: "Pitanja",
      contact: "Kontakt",
      gallery: "Slike"
    },
    cta: {
      adopt: "Hoću da se upoznamo",
      adopt_aria: "Pređi na sekciju s Leninim kontaktima",
      learn_more: "Saznaj više o meni",
      sticky: "Hoću da je uzmem"
    },
    ui: {
      appearance: {
        specs_title: "Parametri",
        kg_value: "22",
        kg_unit: "kg",
        kg_label: "težina",
        cm_value: "50",
        cm_unit: "cm",
        cm_label: "u grebenu",
        sex_value: "Devojčica",
        sex_label: "pol",
        kg: "22 kg",
        cm_withers: "50 cm u grebenu",
        ears: "Uši kao kod korgija",
        tail: "Repić kuka kao kod lajke",
        face: "Njuška kao akita inu",
        face_sub: "baka se očito družila sa nekim plemenitim psima"
      },
      habits: {
        bathroom_title: "Toalet",
        walks_title: "Šetnje",
        behavior_title: "Ponašanje",
        car_title: "U autu",
        home_title: "Kod kuće",
        food_title: "Hrana",
        cats_title: "Život sa mačkama"
      },
      skills: {
        commands_title: "Komande koje znam",
        cmd_sit: "Sedi",
        cmd_lie: "Lezi",
        cmd_place: "Mesto",
        cmd_come: "Kod mene",
        cmd_paw: "Daj šapu",
        cmd_ball: "Lopta",
        cmd_no: "Ne sme"
      },
      conditions: {
        adoption_title: "Kome me daju",
        support_title: "Podrška i kontakt",
        bonus_title: "Bonus"
      },
      health_card: {
        prefix: "Br."
      },
      cardiology: {
        alt: "Kardiološki izveštaj Dr. Filipa Božinovskog",
        caption: "Kardiologija: dirofilaria immitis Stg II, leči se"
      },
      strip: {
        title: "Još kadrova",
        subtitle: "Pomerajte mišem levo–desno ili samo gledajte.",
        aria: "Još fotografija Bulke"
      },
      game: {
        title: "Bulkin dan",
        subtitle: "Mala interaktivna priča. Svako jutro — novi izbor."
      },
      footer_made: {
        template: "Napravili {LENA} i {ALEX} s ljubavlju prema Bulki",
        lena: "Lena",
        alex: "Aleks"
      },
      contact: {
        location_title: "Lokacija",
        location_address1: "Vukov Spomenik",
        location_address2: "pored Super Vera Zira",
        location_city: "Beograd, Srbija",
        contacts_title: "Piši Leni",
        prefilled_message: "Zdravo! Pišem zbog Bulke."
      }
    },
    contact_links: {
      telegram: "@larichkina_b",
      telegram_url: "https://t.me/larichkina_b",
      whatsapp: "WhatsApp",
      whatsapp_url: "https://wa.me/qr/BT5L6JR632BHC1",
      instagram: "@lari4kina_babich",
      instagram_url:
      "https://www.instagram.com/lari4kina_babich?igsh=bTVhMjZrMWR2aXhm",
      phone: "+381 61 633 35 71",
      phone_url: "tel:+381616333571"
    },
    hero: {
      title: "Zdravo! Ja sam Bulka, kuca.",
      intro: `Imam negde 1–2 godine, ali to nije sigurno. Veterinar je siguran da više neću rasti — evo me: finalna verzija, 22 kg lepote.`,
      story: `Našla me je devojka **Lena** iz Rusije, kada sam prosila u restoranu Aleksandar Ski Staza na Banovom brdu. Osećala sam se jako loše jer je na meni bilo više od **70 krpelja**, pa je Lena odlučila da me uzme i pomogne mi.`,
      current: `Sada me je Lena izlečila, naučila **svakojakim mudrostima** i traži mi moje ljude. Lena je plakala dok je pravila ovaj sajt, jer želi da me zadrži, ali mora svake godine da napušta Beograd na celu zimu zbog problema sa vazduhom. A želi da **uz mene svaki dan budu moji ljudi ❤️**`,
      question: "Pročitajte o meni. Možda ste baš vi moji ljudi?"
    },
    appearance: {
      title: "Izgled",
      description: `Težim 22 kilograma, a u grebenu sam 50 cm visoka. Imam prelepe mekane uši, kao korgi, i repić u obliku kuke, kao lajka. A njuškica mi liči na akita inua. Ukratko, moja baka se očigledno družila s nekim plemenitim psima.`
    },
    habits: {
      title: "Kućne navike",
      bathroom: `Shvatila sam da se u toalet ide napolje već drugog dana boravka u kući i od tada nikada nisam piškila kod kuće.`,
      walks: `Šetaju me dva puta dnevno: u 10 ujutru i u 10 uveče. Više volim da budem kod kuće, pa mi je drago da obavim svoje i vratim se, ali mogu i da vam pravim društvo ceo dan i da idem s vama u banku, kozmetički salon, restoran i u goste. Tamo ću mirno leći pored vas i izvaljati se.`,
      behavior: `Neću skakati na druge pse niti se tući s njima — nisam se valjda na đubrištu našla. Mogu mirno da šetam i na povocu i bez njega: hodaću oko vas i njuškati cvetiće.`,
      car: `Umem sama da uskočim u auto i mirno se vozim na zadnjem sedištu. Imam supermoć — nikada mi ne pozli u vožnji!`,
      home: `Kod kuće uglavnom spavam. Lena mi ne dozvoljava da se penjem na kauč, što ja, naravno, smatram diskriminacijom. Ako me slučajno ostave samu ceo dan, nastaviću da spavam. Ne razumem pse koji se plaše da ostanu sami kod kuće — naprotiv, super je, može da se uživa u tišini.`,
      food: `Jedem suvu hranu dva puta dnevno. I poslastice. Volim pseći paštet i sir.`,
      cats: `Trenutno živim s dva mačka. Iskreno, ne primećujem ih: pa hodaju tuda, šta me briga.`
    },
    skills: {
      title: "Veštine",
      intro: `Za dve nedelje kod kuće naučila sam mnogo komandi.`,
      explanation: `Ne razumem šta je tu teško: jednostavno radiš ono što te traže, a onda ti daju poslasticu.`
    },
    health: {
      title: "Zdravlje",
      intro: "Na ulici mi je palo.",
      bullet1: `Prvo, nekada je u mene pucao loš čovek iz vazdušnog pištolja. Pored kičme mi je zaglavljen metak. On mi ne šteti zdravlju i ne treba ga vaditi, osim ako ne počne da boli.`,
      bullet2: `Drugo, jako davno sam slomila zadnju šapicu. Niko me nije lečio, pa je srasla krivo, i ponekad posle sat vremena hodanja počnem da hramljem. Doktor kaže da nije strašno, to mi daje šarm!`,
      bullet3: `Treće, u srcu mi živi srčani crv. Trenutno je u drugoj fazi — to je tek početak, crvić je manji od centimetra, srce na UZ-u i EKG-u potpuno čisto (vidi izveštaj dole). Lena je već počela da ga tera napolje: narednih pola godine idemo kod veterinara jednom u dve nedelje, dajemo mu 4000 dinara i dobijam injekciju s kapima. Tako će crv umreti. Dok se lečim — ne smem da trčim duže od 5 minuta, inače kašljem.`,
      bullet4: `Četvrto, ne smem da se sterilišem dok ne isteramo crva. Ali iskreno, loptica mi se sviđa više nego nametljivi mužjaci.`
    },
    conditions: {
      title: "Uslovi",
      adoption: `Lena kaže da će me dati i u stan i u kuću, ali neće dozvoliti da me iko drži na lancu.`,
      communication: `Takođe kaže da bi volela da bude u kontaktu, pa i da se druži s mojim novim ljudima. I vratiće me, ako ne ispadne.`,
      support: `Pomagaće oko plaćanja mog lečenja i sterilizacije. A pored toga, ona ili naša drugarica Ira uzimaće me na čuvanje kada odlučite da putujete. I još može da me vozi svojim autom kod veterinara, da ne biste plaćali taksi.`,
      perk: `Zamislite, odmah se smeštam s dve dadilje i ličnim vozačem. Snašla se, a?`
    },
    contact: {
      title: "Kako da me upoznate?",
      location: `Lena i ja živimo na Vukovom spomeniku, pored Super Vera Zirа. Možete doći da se prošetate s nama, popijete kafu. A ako želite, mi ćemo doći kod vas da se upoznamo!`
    },
    faq: {
      title: "Šta me obično pitaju",
      subtitle: "Niste našli svoje pitanje? Pišite Leni direktno — ona kuca brže od mene.",
      banner_title: "Ako ne ispadne kako treba, Lena me uzima nazad.",
      banner_subtitle: "Bez ljutnje, bez uslova, bez «probajte još mesec dana».",
      kids: {
        q: "Jesi okej s decom?",
        a: "Lena me sa decom nije testirala, neću da lažem. Ali ne skačem, ne ujedam, druge pse na ulici zaobilazim — osnovni paket postoji. Hoćete da budete sigurni — dođite s detetom u goste, vidimo uživo."
      },
      rental: {
        q: "Ja sam u iznajmljenom stanu, sme li to?",
        a: "Sme. Tiha sam, stvari ne kvarim — Lena će potvrditi. Ako gazda traži depozit za psa — Lena je spremna da popriča s njim i pomogne da objasni da nisam pas zbog kog se prelepljuju tapete."
      },
      monthly_cost: {
        q: "Koliko ću trošiti mesečno?",
        a: "Hrana i redovan odlazak kod veterinara — pošto dovršimo crva. Crva dolečujem na Leninu, vas se to ne tiče. Ukratko, po novcu sam kao bilo koji prosečan pas — nikakvih iznenađenja tipa «evo vam još jedna bolest»."
      },
      guarantee: {
        q: "Šta ako ne ispadne?",
        a: "Lena me uzima nazad. Besplatno, bez ljutnje, bez uslova."
      },
      other_pets: {
        q: "Šta s drugim psima i mačkama?",
        a: "S dve mačke živim baš sad i skoro ih i ne primećujem: hodaju tuda i hodaju, meni šta. S drugim psima se ne kačim i ne tučem — ako naiđe nametljivi mužjak, jednostavno se okrenem. Nije moj žanr."
      },
      health: {
        q: "Jesi zdrava?",
        a: "Da, ali ima detalja. Srčani crv — leči se, terapija već ide. Metak kod kičme leži i nikome ne smeta. Šapa kriva — dodaje šarma, kaže doktor. Detalji su u sekciji «Zdravlje», tamo sve piše: i metak, i šapa, i crv."
      },
      remote: {
        q: "Nisam u Beogradu. Može na daljinu?",
        a: "Zavisi koliko daleko. Beograd, Novi Sad i okolina — okej: Lena želi povremeno da me obilazi, pa mora da me dohvati. Ostatak EU — da se čujemo, smislićemo nešto. Drugi kontinent, viza, let preko pola sveta — iskreno: teško."
      },
      deadline: {
        q: "Kad treba da se odlučim?",
        a: "Lena odlazi zimi, tačan datum još pluta. Niko vam ne stoji nad dušom — ali što se pre odlučimo, svima je mirnije, pre svega meni."
      }
    },
    media: {
      hero_alt: "Gledam svoj odraz u ogledalu lifta",
      hero_caption: "U liftu: pratim sebe u ogledalu",
      story_alt: "Ja na klupi sa dvoje ljudi i malim čupavim psom",
      story_caption: "Sa drugim psima bez drame — čak i sa ovim čupavkom",
      appearance_alt: "Miluju me po glavi, žmurim od zadovoljstva",
      appearance_caption: "Kad me češu iza uha — ja sam u zenu",
      habits_alt: "Ležim na tepihu sa kosti pored kreveta",
      habits_caption: "Svakodnevica: kost, tepih, topao pod",
      skills_alt: "Sedim na tepihu ispred televizora",
      skills_caption: "Sedim. Čekam komandu „daj šapu“",
      health1_alt: "Moj rendgen: kičma i metak pored nje",
      health1_caption: "Rendgen stomaka. Metak kod kičme — ne smeta",
      health2_alt: "Moj rendgen: zadnja šapica",
      health2_caption: "Rendgen šape. Stara povreda se vidi",
      conditions_alt: "Kod veterinara, Lena me grli",
      conditions_caption: "Kod veterinara. Lena u ulozi hitne pomoći",
      contact_alt: "Ja s Lenom u dvorištu pod drvećem",
      contact_caption: "Dvorište kod Vukovog spomenika. Možemo se sresti tu",
      strip: {
        home_alt: "Ležim kod kuće, mačke sede na prozorskoj dasci",
        home_caption: "Mačke za svojim poslom, ja — za svojim",
        vet_alt: "Ležim na tepihu u gostima, u pozadini televizor",
        vet_caption: "Komande učim. Ponekad ih i izvršim",
        park_alt: "Ja u parku sa još jednim psom i dvoje ljudi",
        park_caption: "U parku sa drugarima",
        car_walk_alt: "Ja sa Lenom pored auta, već vučem povodac ka obavezama",
        car_walk_caption: "Auti me ne plaše. Poslovna sam, idem svojom rutom",
        car_alt: "Ja sa Lenom u autu, Lena se smeje na selfiju",
        car_caption: "Vozimo se u autu. Mene ne hvata mučnina — supermoć"
      },
      photoset: {
        walk_alt: "Lena me vodi alejom parka",
        walk_caption: "Jutarnji park — moj. Lena samo drži povodac",
        portrait_alt: "Gledam u kameru",
        portrait_caption: "Da, lepa sam. Hvala što ste primetili",
        rug_alt: "Ležim na tepihu u stanu",
        rug_caption: "Ovo je moj tepih. Piše u ustavu",
        ball_alt: "Ja s teniskom lopticom",
        ball_caption: "Loptica tu stoji, za svaki slučaj",
        paw_alt: "Dajem šapu",
        paw_caption: "«Daj šapu» — jedina komanda s kojom se u potpunosti slažem",
        balcony_sun_alt: "Ležim na balkonu na suncu",
        balcony_sun_caption: "Balkon, sunce, ja. Klasika",
        lick_alt: "Sedim i ližem se na balkonu",
        lick_caption: "Upravo sam pojela nešto ukusno. Nemojte pitati",
        scratch_alt: "Češu me za uhom, zažmurila sam od zadovoljstva",
        scratch_caption: "Najveći izum čovečanstva. Ne rakete",
        belly_alt: "Ležim na leđima, masiraju mi stomak",
        belly_caption: "Masaža stomaka po rasporedu. Žvakalica — bonus",
        hug_alt: "Lena me grli u parku i smeje se",
        hug_caption: "Lena i ja — uzajamno",
        family_alt: "Porodična fotka: Lena, momak, dve mačke i ja",
        family_caption: "Svi drže mačke. Ja ležim i posmatram ovaj teatar",
        cat_balcony_alt: "Njušim mačku ispod stola na balkonu",
        cat_balcony_caption: "Živimo zajedno. Dogovorili smo se"
      }
    },
    contact_section: {
      open_map: "Otvori na mapi",
      reach_out: "Piši Leni",
      reach_out_aria: "Otvori Telegram da bi pisao/la Leni",
      reach_out_email: "Piši na email",
      handle_label: "Telegram",
      email_label: "Email"
    },
    footer: {
      tagline: "Bulka traži svoje ljude",
      maker: "Lena je napravila sajt dok sam ja nadgledala"
    }
  },
  en: {
    brand: {
      name: "Bulka"
    },
    nav: {
      appearance: "Appearance",
      habits: "Habits",
      skills: "Skills",
      health: "Health",
      conditions: "Conditions",
      faq: "FAQ",
      contact: "Contact",
      gallery: "Photos"
    },
    cta: {
      adopt: "Let's meet",
      adopt_aria: "Jump to Lena's contacts",
      learn_more: "Learn more about me",
      sticky: "Adopt me"
    },
    ui: {
      appearance: {
        specs_title: "Specs",
        kg_value: "22",
        kg_unit: "kg",
        kg_label: "weight",
        cm_value: "50",
        cm_unit: "cm",
        cm_label: "at withers",
        sex_value: "Girl",
        sex_label: "sex",
        kg: "22 kg",
        cm_withers: "50 cm at withers",
        ears: "Soft ears like a Corgi",
        tail: "Curly tail like a Husky",
        face: "Face like an Akita Inu",
        face_sub: "grandma clearly hung out with some noble dogs"
      },
      habits: {
        bathroom_title: "Bathroom",
        walks_title: "Walks",
        behavior_title: "Behavior",
        car_title: "In the car",
        home_title: "At home",
        food_title: "Food",
        cats_title: "Living with cats"
      },
      skills: {
        commands_title: "Commands I know",
        cmd_sit: "Sit",
        cmd_lie: "Lie down",
        cmd_place: "Place",
        cmd_come: "Come",
        cmd_paw: "Give paw",
        cmd_ball: "Ball",
        cmd_no: "No"
      },
      conditions: {
        adoption_title: "Who I go to",
        support_title: "Support and contact",
        bonus_title: "Bonus"
      },
      health_card: {
        prefix: "#"
      },
      cardiology: {
        alt: "Cardiology report from Dr. Filip Božinovski",
        caption: "Cardiology: dirofilaria immitis Stg II, in treatment"
      },
      strip: {
        title: "More frames",
        subtitle: "Move the mouse left/right, or just watch.",
        aria: "More photos of Bulka"
      },
      game: {
        title: "Bulka's day",
        subtitle: "A tiny interactive story. Each morning — a new choice."
      },
      footer_made: {
        template: "Made by {LENA} and {ALEX} with love for Bulka",
        lena: "Lena",
        alex: "Alex"
      },
      contact: {
        location_title: "Location",
        location_address1: "Vukov Spomenik",
        location_address2: "near Super Vero Zira",
        location_city: "Belgrade, Serbia",
        contacts_title: "Reach Lena",
        prefilled_message: "Hi! I'm reaching out about Bulka."
      }
    },
    contact_links: {
      telegram: "@larichkina_b",
      telegram_url: "https://t.me/larichkina_b",
      whatsapp: "WhatsApp",
      whatsapp_url: "https://wa.me/qr/BT5L6JR632BHC1",
      instagram: "@lari4kina_babich",
      instagram_url:
      "https://www.instagram.com/lari4kina_babich?igsh=bTVhMjZrMWR2aXhm",
      phone: "+381 61 633 35 71",
      phone_url: "tel:+381616333571"
    },
    hero: {
      title: "Hi! I'm Bulka the dog.",
      intro: `I'm somewhere around 1–2 years old, but that's not certain. The vet is sure I won't grow anymore — here I am: final form, 22 kg of good looks.`,
      story: `I was found by a girl named **Lena** from Russia, when I was begging at the Aleksandar Ski Staza restaurant in Banovo Brdo. I was feeling really terrible because I had more than **70 ticks** on me, so Lena decided to take me in and help me.`,
      current: `Now Lena has patched me up, taught me **all sorts of wisdom**, and is looking for my people. Lena cried while making this website, because she wants to keep me, but has to leave Belgrade every year for the entire winter due to air quality problems. And she wants **my people to be there with me every day ❤️**`,
      question: "Read about me. Maybe you're my people?"
    },
    appearance: {
      title: "Appearance",
      description: `I weigh 22 kilograms, and I'm 50 cm tall at the withers. I have magnificent soft ears like a corgi, and a curly tail like a husky. And my little face looks like an Akita Inu. All in all, my grandmother was clearly hanging out with some noble dogs.`
    },
    habits: {
      title: "Household habits",
      bathroom: `I figured out that you're supposed to go to the bathroom outside on my second day living at home, and since then I've never peed indoors.`,
      walks: `I get walked twice a day: at 10 in the morning and 10 at night. I prefer being at home, so I'm happy to do my business and head back, but I can also keep you company for the whole day and go with you to the bank, to the beauty salon, to a restaurant, or to visit friends. I'll quietly lie down next to you and sprawl out.`,
      behavior: `I won't jump on other dogs or fight with them — I didn't find myself in a dumpster, after all. I can walk calmly both on a leash and off: I'll walk around you and sniff the flowers.`,
      car: `I can jump into the car on my own and ride calmly in the back seat. I have a superpower — I never get carsick!`,
      home: `At home I mostly sleep. Lena doesn't let me climb on the couch, which I of course consider discrimination. If I happen to be left alone all day, I'll just keep sleeping. I don't understand dogs who are afraid to be home alone — quite the opposite, it's great, you can enjoy the silence.`,
      food: `I eat dry food twice a day. And treats. I love dog pâté and cheese.`,
      cats: `Right now I live with two cats. Honestly, I don't even notice them: they just walk around, what do I care.`
    },
    skills: {
      title: "Skills",
      intro: `In two weeks at home I learned a bunch of commands.`,
      explanation: `I don't get what's so hard about it: you just do what you're asked, and then you get a treat.`
    },
    health: {
      title: "Health",
      intro: "The streets weren't kind to me.",
      bullet1: `First, a bad person once shot me with an air pistol. There's a bullet lodged near my spine. It doesn't affect my health and doesn't need to be removed unless it starts to hurt.`,
      bullet2: `Second, a long time ago I broke my back leg. Nobody treated me, so it healed crookedly, and sometimes after an hour of walking I start to limp. The doctor says it's no big deal, it adds to my charm!`,
      bullet3: `Third, I have a heartworm living in my heart. It's at stage two right now — that's the very beginning, the worm is under one centimeter, and my heart is fully clean on ultrasound and ECG (see the report below). Lena has already started driving it out: for the next six months we visit the vet once every two weeks, pay 4000 dinars, and I get an injection plus drops. That's how the worm dies. While I'm in treatment I can't run more than 5 minutes — otherwise I cough.`,
      bullet4: `Fourth, I can't be spayed until we get rid of the worm. But honestly, I like the ball more than pushy male dogs anyway.`
    },
    conditions: {
      title: "Conditions",
      adoption: `Lena says she'll give me to both an apartment and a house, but she won't allow anyone to keep me on a chain.`,
      communication: `She also says she'd like to stay in touch, or even be friends, with my new people. And she'll take me back if it doesn't click.`,
      support: `She'll help pay for my treatment and spaying. And on top of that, either she or our friend Ira will take me for boarding whenever you decide to travel. And she can also drive me to the vet in her car, so you don't have to pay for a taxi.`,
      perk: `Imagine that, I'm coming as a package deal with two nannies and a personal driver. Not bad for a stray, right?`
    },
    contact: {
      title: "How to meet me?",
      location: `Lena and I live at Vukov Spomenik, near Super Vero Zira. You can come walk with us, have some tea. Or if you prefer, we'll come to you to meet!`
    },
    faq: {
      title: "Stuff people usually ask",
      subtitle: "Don't see your question? Ping Lena directly — she types faster than I do.",
      banner_title: "If it doesn't work out, Lena takes me back.",
      banner_subtitle: "No drama, no conditions, no \"give it another month.\"",
      kids: {
        q: "Are you okay with kids?",
        a: "Lena hasn't tested me with kids, I won't lie. But I don't jump, I don't bite, I steer clear of other dogs on the street — the basics are there. Want to play it safe? Come over with the kid, we'll see in person."
      },
      rental: {
        q: "I'm renting. Can I still adopt you?",
        a: "Yes. I'm quiet, I don't wreck things — Lena will vouch for me. If your landlord wants a pet deposit, Lena is happy to talk to them and help explain that I'm not the kind of dog that gets the wallpaper redone."
      },
      monthly_cost: {
        q: "How much will I spend on you per month?",
        a: "Food and a routine vet visit — once we're done with the heartworm. The worm is on Lena's tab, that's not your problem. Money-wise I'm a perfectly average dog — no surprise \"oh and one more illness\" bills."
      },
      guarantee: {
        q: "What if it doesn't work out?",
        a: "Lena takes me back. Free, no drama, no conditions."
      },
      other_pets: {
        q: "What about other dogs and cats?",
        a: "I live with two cats right now and barely notice them: they walk around, I carry on. I don't pick fights with other dogs — if some pushy male comes at me, I just turn away. Not my genre."
      },
      health: {
        q: "Are you healthy?",
        a: "Mostly yes, but there are nuances. The heartworm is being treated, the course is already running. The bullet by my spine just sits there bothering nobody. The crooked leg adds character, doctor's words. Full details are in the Health section — it's all there: the bullet, the leg, the worm."
      },
      remote: {
        q: "I'm not in Belgrade. Can we do this remotely?",
        a: "Depends on how far. Belgrade, Novi Sad and the surrounding area — fine: Lena wants to swing by and visit me sometimes, so she needs to be able to reach me. Rest of the EU — let's hop on a call, we'll figure something out. Another continent, visas, a flight halfway across the planet — straight up: probably not."
      },
      deadline: {
        q: "When do I need to decide?",
        a: "Lena leaves in winter, the exact date is still moving. Nobody's breathing down your neck — but the sooner we figure it out, the calmer it is for everyone, mostly me."
      }
    },
    media: {
      hero_alt: "I'm watching my reflection in the elevator mirror",
      hero_caption: "In the elevator: catching myself in the mirror",
      story_alt: "Me on a bench with two people and a small fluffy dog",
      story_caption: "No drama with other dogs — not even this fluffy one",
      appearance_alt: "Someone's petting my head, my eyes squeezed shut in bliss",
      appearance_caption: "When you scratch behind my ear — pure zen",
      habits_alt: "I'm lying on the rug with a bone next to the bed",
      habits_caption: "Daily life: bone, rug, warm floor",
      skills_alt: "I'm sitting on the rug in front of the TV",
      skills_caption: "Sitting. Waiting for the \"paw\" command",
      health1_alt: "My X-ray: spine and bullet next to it",
      health1_caption: "Belly X-ray. Bullet near the spine — doesn't bother me",
      health2_alt: "My X-ray: rear leg",
      health2_caption: "Leg X-ray. Old injury is visible",
      conditions_alt: "At the vet, Lena hugging me",
      conditions_caption: "At the vet. Lena playing emergency",
      contact_alt: "Me with Lena in a courtyard under the trees",
      contact_caption: "Courtyard at Vukov Spomenik. We can meet here",
      strip: {
        home_alt: "I'm lying at home, cats are sitting on the windowsill",
        home_caption: "Cats do their things, I do mine",
        vet_alt: "I'm lying on a rug at someone's place, TV in the background",
        vet_caption: "Learning commands. Sometimes I even follow them",
        park_alt: "Me in the park with another dog and two people",
        park_caption: "In the park with friends",
        car_walk_alt: "Me with Lena by the car, already pulling the leash toward business",
        car_walk_caption: "Cars don't scare me. I have places to be",
        car_alt: "Me with Lena in the car, Lena smiling on a selfie",
        car_caption: "Riding in the car. I don't get carsick — superpower"
      },
      photoset: {
        walk_alt: "Lena walking me down a park path",
        walk_caption: "Morning park — mine. Lena just holds the leash",
        portrait_alt: "Looking at the camera",
        portrait_caption: "Yes, I'm pretty. Thanks for noticing",
        rug_alt: "Lying on the rug at home",
        rug_caption: "This is my rug. It's in the constitution",
        ball_alt: "Me with a tennis ball",
        ball_caption: "Ball's right there, just in case",
        paw_alt: "Giving my paw",
        paw_caption: "'Paw' is the only command I fully agree with",
        balcony_sun_alt: "Lying on the balcony in the sun",
        balcony_sun_caption: "Balcony, sun, me. Classic",
        lick_alt: "Sitting on the balcony, licking my lips",
        lick_caption: "Just ate something good. Don't ask",
        scratch_alt: "Getting my ear scratched, eyes squeezed shut in bliss",
        scratch_caption: "Humanity's greatest invention. Not rockets",
        belly_alt: "On my back getting a belly rub",
        belly_caption: "Belly rub on schedule. Chew treat as a bonus",
        hug_alt: "Lena hugging me in the park, laughing",
        hug_caption: "Lena and me — mutual",
        family_alt: "Family photo: Lena, a guy, two cats, and me",
        family_caption: "Everyone's holding cats. I lie here and watch the show",
        cat_balcony_alt: "Sniffing a cat under the table on the balcony",
        cat_balcony_caption: "We live together. We worked it out"
      }
    },
    contact_section: {
      open_map: "Open in Maps",
      reach_out: "Message Lena",
      reach_out_aria: "Open Telegram to message Lena",
      reach_out_email: "Send an email",
      handle_label: "Telegram",
      email_label: "Email"
    },
    footer: {
      tagline: "Bulka's looking for her people",
      maker: "Lena built this site while I supervised"
    }
  }
};

export function getTranslation(language: Language, key: string): string {
  const keys = key.split(".");
  let value: any = translations[language];

  for (const k of keys) {
    value = value[k];
    if (value === undefined) {
      console.warn(`Translation missing for ${language}.${key}`);
      return key;
    }
  }

  return value;
}
