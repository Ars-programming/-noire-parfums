import type { NoteId } from "./notes";
import type { Product } from "@/types/product";

type CatalogProduct = Product & {
  notes: { top: NoteId[]; heart: NoteId[]; base: NoteId[] };
};

const edp = (small: number, large: number) => [
  { ml: 50, price: small },
  { ml: 100, price: large },
];

export const products: CatalogProduct[] = [
  {
    slug: "velours-noir",
    name: "Velours Noir",
    collection: "nocturnes",
    family: "amber",
    concentration: "edp",
    sizes: edp(215, 310),
    notes: {
      top: ["plum", "pink-pepper"],
      heart: ["rose", "incense"],
      base: ["labdanum", "vanilla", "patchouli"],
    },
    intensity: 4,
    shape: "column",
    palette: {
      liquid: "#5b2a2a",
      liquidDeep: "#2b1214",
      backdrop: "#2c2420",
      backdropDeep: "#0f0c0b",
      cap: "#16120f",
    },
    year: 2021,
    featured: true,
    copy: {
      en: {
        tagline: "Black velvet, dark plum, a trail of incense.",
        description:
          "A deep amber built on ripe plum and a dark Turkish rose, wrapped in labdanum and soft vanilla. Warm, enveloping and quietly dramatic.",
        story:
          "Velours Noir began with a swatch of black velvet held up to candlelight: the way the fabric drinks the light and gives back only a glow. We wanted that texture in scent.",
        mood: "Evening, winter, close embraces",
      },
      ru: {
        tagline: "Чёрный бархат, тёмная слива, шлейф ладана.",
        description:
          "Глубокая амбра на основе спелой сливы и тёмной турецкой розы, окутанная лабданумом и мягкой ванилью. Тёплый, обволакивающий и сдержанно драматичный аромат.",
        story:
          "Velours Noir начался с лоскута чёрного бархата при свете свечи: ткань поглощает свет и отдаёт лишь мягкое сияние. Мы хотели передать эту фактуру в аромате.",
        mood: "Вечер, зима, близкие объятия",
      },
    },
  },
  {
    slug: "encre-sacree",
    name: "Encre Sacrée",
    collection: "nocturnes",
    family: "woody",
    concentration: "edp",
    sizes: edp(225, 320),
    notes: {
      top: ["black-pepper", "cardamom"],
      heart: ["ink", "incense", "iris"],
      base: ["oud", "cedar", "myrrh"],
    },
    intensity: 4,
    shape: "monolith",
    palette: {
      liquid: "#2f3340",
      liquidDeep: "#13151c",
      backdrop: "#1f2126",
      backdropDeep: "#0b0c0e",
      cap: "#0d0d0d",
    },
    year: 2022,
    isNew: false,
    copy: {
      en: {
        tagline: "Ink on old paper, incense in a stone chapel.",
        description:
          "A meditative woody fragrance where an ink accord meets frankincense and powdery iris, grounded by cedar and a measured touch of oud.",
        story:
          "Inspired by illuminated manuscripts: iron-gall ink, vellum and the incense that lingers in a scriptorium long after the monks have gone.",
        mood: "Focus, quiet evenings, reading",
      },
      ru: {
        tagline: "Чернила на старой бумаге, ладан в каменной часовне.",
        description:
          "Медитативный древесный аромат: аккорд чернил встречается с ладаном и пудровым ирисом, а кедр и сдержанный уд создают основу.",
        story:
          "Вдохновлён средневековыми рукописями: железо-галловые чернила, пергамент и ладан, который остаётся в скриптории ещё долго после ухода монахов.",
        mood: "Сосредоточенность, тихие вечера, чтение",
      },
    },
  },
  {
    slug: "the-d-ombre",
    name: "Thé d'Ombre",
    collection: "nocturnes",
    family: "aromatic",
    concentration: "edp",
    sizes: edp(195, 285),
    notes: {
      top: ["bergamot", "black-tea"],
      heart: ["davana", "tobacco"],
      base: ["birch-tar", "benzoin", "musk"],
    },
    intensity: 3,
    shape: "flask",
    palette: {
      liquid: "#7a4a24",
      liquidDeep: "#3d2312",
      backdrop: "#4a3a2c",
      backdropDeep: "#1d1611",
      cap: "#1a1714",
    },
    year: 2023,
    isNew: true,
    copy: {
      en: {
        tagline: "Smoked tea by a dying fire.",
        description:
          "Lapsang-style smoked tea brightened by bergamot, with honeyed davana, dry tobacco leaf and a whisper of birch tar on a soft benzoin base.",
        story:
          "A late-night ritual in a mountain house: a pot of smoky tea, the last embers, a wool blanket that smells faintly of woodsmoke.",
        mood: "Autumn, solitude, conversations",
      },
      ru: {
        tagline: "Копчёный чай у догорающего камина.",
        description:
          "Копчёный чай в духе лапсанга, оживлённый бергамотом, с медовой даваной, сухим табачным листом и лёгким берёзовым дёгтем на мягкой базе бензоина.",
        story:
          "Ночной ритуал в горном доме: чайник дымного чая, последние угли, шерстяной плед с лёгким запахом костра.",
        mood: "Осень, уединение, долгие разговоры",
      },
    },
  },
  {
    slug: "rose-obscure",
    name: "Rose Obscure",
    collection: "nocturnes",
    family: "floral",
    concentration: "edp",
    sizes: edp(220, 315),
    notes: {
      top: ["saffron", "pink-pepper"],
      heart: ["rose", "violet"],
      base: ["oud", "patchouli", "amber"],
    },
    intensity: 4,
    shape: "column",
    palette: {
      liquid: "#7b2433",
      liquidDeep: "#3a0f18",
      backdrop: "#3a2026",
      backdropDeep: "#140a0d",
      cap: "#1a1012",
    },
    year: 2020,
    copy: {
      en: {
        tagline: "A rose seen by moonlight.",
        description:
          "Saffron-spiced Turkish rose deepened with violet leaf, patchouli and a velvety oud. Romantic, but never sweet.",
        story:
          "Roses change colour at night: red turns almost black. Rose Obscure is the flower in that hour, when its scent is strongest and its colour disappears.",
        mood: "Night, romance, celebrations",
      },
      ru: {
        tagline: "Роза в лунном свете.",
        description:
          "Турецкая роза с шафраном, углублённая листом фиалки, пачули и бархатистым удом. Романтичный, но никогда не сладкий аромат.",
        story:
          "Ночью розы меняют цвет: красный становится почти чёрным. Rose Obscure — это цветок в тот час, когда его аромат сильнее всего, а цвет исчезает.",
        mood: "Ночь, романтика, торжества",
      },
    },
  },
  {
    slug: "cedre-nu",
    name: "Cèdre Nu",
    collection: "matiere-brute",
    family: "woody",
    concentration: "edp",
    sizes: edp(195, 285),
    notes: {
      top: ["bergamot", "cardamom"],
      heart: ["cedar", "clary-sage"],
      base: ["cedar", "guaiac", "ambrette"],
    },
    intensity: 3,
    shape: "monolith",
    palette: {
      liquid: "#c7a46b",
      liquidDeep: "#8a6a3c",
      backdrop: "#d8ccb9",
      backdropDeep: "#a99780",
      cap: "#2a241e",
    },
    year: 2019,
    featured: true,
    copy: {
      en: {
        tagline: "Freshly planed cedar, nothing else.",
        description:
          "Atlas cedar at its purest: dry, pencil-shaving clean and gently creamy, lifted by cardamom and clary sage and warmed by guaiac and ambrette.",
        story:
          "Created in a cabinetmaker's workshop, where the air is always full of fine cedar dust. A fragrance that smells like honest work.",
        mood: "Every day, clarity, craft",
      },
      ru: {
        tagline: "Свежеструганный кедр и ничего лишнего.",
        description:
          "Атласский кедр в чистом виде: сухой, чистый, как карандашная стружка, и слегка сливочный, с кардамоном и шалфеем, согретый гваяком и амбреттой.",
        story:
          "Аромат родился в мастерской краснодеревщика, где воздух всегда наполнен тонкой кедровой пылью. Он пахнет честной работой.",
        mood: "Каждый день, ясность, ремесло",
      },
    },
  },
  {
    slug: "vetiver-de-cendre",
    name: "Vétiver de Cendre",
    collection: "matiere-brute",
    family: "woody",
    concentration: "edp",
    sizes: edp(205, 295),
    notes: {
      top: ["bitter-orange", "black-pepper"],
      heart: ["vetiver", "iris"],
      base: ["vetiver", "incense", "moss"],
    },
    intensity: 3,
    shape: "column",
    palette: {
      liquid: "#9a9363",
      liquidDeep: "#5a5636",
      backdrop: "#c9c5b4",
      backdropDeep: "#8f8b77",
      cap: "#26241f",
    },
    year: 2021,
    copy: {
      en: {
        tagline: "Vetiver roots, cool ash, wet stone.",
        description:
          "Haitian vetiver made smoky and mineral with incense and oakmoss, brightened by bitter orange and softened by a veil of iris.",
        story:
          "The morning after a bonfire on the beach: cold ash, damp earth and the green, rooty smell of grasses pulled from the dunes.",
        mood: "Mornings, the city, understatement",
      },
      ru: {
        tagline: "Корни ветивера, прохладный пепел, мокрый камень.",
        description:
          "Гаитянский ветивер, дымный и минеральный благодаря ладану и дубовому мху, оживлённый горьким апельсином и смягчённый вуалью ириса.",
        story:
          "Утро после костра на пляже: холодный пепел, влажная земля и зелёный, корневой запах трав, вырванных из дюн.",
        mood: "Утро, город, сдержанность",
      },
    },
  },
  {
    slug: "cuir-de-lune",
    name: "Cuir de Lune",
    collection: "matiere-brute",
    family: "leather",
    concentration: "edp",
    sizes: edp(230, 330),
    notes: {
      top: ["saffron", "bergamot"],
      heart: ["leather", "iris"],
      base: ["birch-tar", "sandalwood", "musk"],
    },
    intensity: 4,
    shape: "flask",
    palette: {
      liquid: "#a0673a",
      liquidDeep: "#5a3318",
      backdrop: "#bfa587",
      backdropDeep: "#7d6449",
      cap: "#1c1712",
    },
    year: 2022,
    featured: true,
    copy: {
      en: {
        tagline: "Pale suede, silver light.",
        description:
          "A soft, luminous leather: saffron and bergamot open onto supple suede and iris, settling into sandalwood with a faint, smoky trace of birch.",
        story:
          "The inside of a vintage glove: pale suede, the warmth of a hand, a memory of the night it was last worn.",
        mood: "Elegance, travel, evenings out",
      },
      ru: {
        tagline: "Светлая замша, серебряный свет.",
        description:
          "Мягкая, светящаяся кожа: шафран и бергамот раскрываются гладкой замшей и ирисом, переходя в сандал с лёгким дымным следом берёзы.",
        story:
          "Внутренняя сторона винтажной перчатки: светлая замша, тепло руки, воспоминание о вечере, когда её надевали в последний раз.",
        mood: "Элегантность, путешествия, выходы в свет",
      },
    },
  },
  {
    slug: "patchouli-27",
    name: "Patchouli 27",
    collection: "matiere-brute",
    family: "woody",
    concentration: "edp",
    sizes: edp(210, 300),
    notes: {
      top: ["pink-pepper", "bitter-orange"],
      heart: ["patchouli", "cardamom"],
      base: ["patchouli", "benzoin", "tonka"],
    },
    intensity: 4,
    shape: "monolith",
    palette: {
      liquid: "#6b4a2b",
      liquidDeep: "#33220f",
      backdrop: "#a48b6e",
      backdropDeep: "#5f4b36",
      cap: "#1b1612",
    },
    year: 2018,
    copy: {
      en: {
        tagline: "Earth, cocoa and dark wood.",
        description:
          "A modern patchouli, cleaned of its hippie past: earthy and cocoa-dark, lifted by pink pepper and cardamom, with a smooth benzoin and tonka finish.",
        story:
          "Named after the 27th trial of the formula, the one where patchouli finally stopped shouting and started to speak.",
        mood: "Confidence, autumn, any hour",
      },
      ru: {
        tagline: "Земля, какао и тёмное дерево.",
        description:
          "Современные пачули без налёта хиппи: землистые, с оттенком какао, оживлённые розовым перцем и кардамоном, с мягким финалом бензоина и тонки.",
        story:
          "Назван в честь 27-й версии формулы — той, в которой пачули наконец перестали кричать и начали говорить.",
        mood: "Уверенность, осень, любое время",
      },
    },
  },
  {
    slug: "neroli-blanc",
    name: "Néroli Blanc",
    collection: "jardins-invisibles",
    family: "citrus",
    concentration: "edp",
    sizes: edp(190, 275),
    notes: {
      top: ["neroli", "bergamot", "yuzu"],
      heart: ["orange-blossom", "jasmine"],
      base: ["musk", "ambrette"],
    },
    intensity: 2,
    shape: "column",
    palette: {
      liquid: "#efe3b8",
      liquidDeep: "#d4c48a",
      backdrop: "#efebe1",
      backdropDeep: "#cfc8b6",
      cap: "#e8e1d3",
    },
    year: 2020,
    featured: true,
    copy: {
      en: {
        tagline: "White linen drying in a Mediterranean garden.",
        description:
          "Sparkling neroli, bergamot and yuzu over orange blossom and a breath of jasmine, resting on clean white musk and ambrette. Effortless and bright.",
        story:
          "A courtyard in late May: bitter orange trees in bloom, white sheets on the line, the sun already warm at nine in the morning.",
        mood: "Spring, summer, daylight",
      },
      ru: {
        tagline: "Белый лён, сохнущий в средиземноморском саду.",
        description:
          "Искрящиеся нероли, бергамот и юдзу поверх цветов апельсина и лёгкого жасмина на чистом белом мускусе и амбретте. Лёгкий и светлый аромат.",
        story:
          "Внутренний дворик в конце мая: цветущие горькие апельсины, белые простыни на верёвке, солнце, которое греет уже в девять утра.",
        mood: "Весна, лето, дневной свет",
      },
    },
  },
  {
    slug: "figue-eternelle",
    name: "Figue Éternelle",
    collection: "jardins-invisibles",
    family: "aromatic",
    concentration: "edp",
    sizes: edp(200, 290),
    notes: {
      top: ["fig-leaf", "bergamot"],
      heart: ["violet", "clary-sage"],
      base: ["cedar", "sandalwood", "musk"],
    },
    intensity: 2,
    shape: "flask",
    palette: {
      liquid: "#c9cf9e",
      liquidDeep: "#8e9466",
      backdrop: "#dfe0d0",
      backdropDeep: "#a9ad93",
      cap: "#2a2b24",
    },
    year: 2021,
    copy: {
      en: {
        tagline: "Shade beneath a fig tree at noon.",
        description:
          "Green, milky fig leaf and violet leaf over creamy sandalwood and cedar. Fresh at first, then soft, sunlit and skin-like.",
        story:
          "Every family has a tree. Ours was an old fig at the end of the garden, where summer afternoons were spent in its green, sticky shade.",
        mood: "Summer, ease, weekends",
      },
      ru: {
        tagline: "Тень под инжиром в полдень.",
        description:
          "Зелёный, молочный лист инжира и лист фиалки на сливочном сандале и кедре. Свежий в начале, затем мягкий, солнечный, похожий на запах кожи.",
        story:
          "В каждой семье есть своё дерево. Нашим был старый инжир в конце сада, в зелёной, липкой тени которого проходили летние дни.",
        mood: "Лето, лёгкость, выходные",
      },
    },
  },
  {
    slug: "sel-d-iris",
    name: "Sel d'Iris",
    collection: "jardins-invisibles",
    family: "floral",
    concentration: "edp",
    sizes: edp(225, 320),
    notes: {
      top: ["sea-salt", "aldehydes"],
      heart: ["iris", "violet"],
      base: ["ambergris", "musk", "cedar"],
    },
    intensity: 2,
    shape: "monolith",
    palette: {
      liquid: "#d8d3e0",
      liquidDeep: "#a39cb3",
      backdrop: "#e6e5e3",
      backdropDeep: "#b9b7b5",
      cap: "#c9c4bc",
    },
    year: 2023,
    isNew: true,
    copy: {
      en: {
        tagline: "Powdery iris carried on a sea breeze.",
        description:
          "Cool iris butter and violet meet sea salt and sparkling aldehydes, drying down to a luminous ambergris accord and soft musk.",
        story:
          "Iris grows wild along the cliffs of Brittany. We imagined its powdery scent mixing with salt spray on a grey, bright afternoon.",
        mood: "Calm, coastline, all seasons",
      },
      ru: {
        tagline: "Пудровый ирис на морском ветру.",
        description:
          "Прохладное масло ириса и фиалка встречаются с морской солью и искрящимися альдегидами, переходя в светящийся аккорд амбергриса и мягкий мускус.",
        story:
          "На скалах Бретани растёт дикий ирис. Мы представили, как его пудровый аромат смешивается с морскими брызгами в серый, но светлый день.",
        mood: "Спокойствие, побережье, любое время года",
      },
    },
  },
  {
    slug: "tubereuse-de-minuit",
    name: "Tubéreuse de Minuit",
    collection: "jardins-invisibles",
    family: "floral",
    concentration: "edp",
    sizes: edp(235, 335),
    notes: {
      top: ["bergamot", "cardamom"],
      heart: ["tuberose", "jasmine", "orange-blossom"],
      base: ["sandalwood", "vanilla", "musk"],
    },
    intensity: 4,
    shape: "column",
    palette: {
      liquid: "#ead7bf",
      liquidDeep: "#c3a585",
      backdrop: "#e9e0d4",
      backdropDeep: "#bba996",
      cap: "#1e1b18",
    },
    year: 2022,
    copy: {
      en: {
        tagline: "Tuberose, opening after dark.",
        description:
          "A creamy, solar tuberose with jasmine and orange blossom, made modern with cardamom and settled on sandalwood and vanilla.",
        story:
          "Tuberose releases its strongest scent at night. We built this fragrance around that hour, when the garden belongs to the flowers alone.",
        mood: "Night, warmth, seduction",
      },
      ru: {
        tagline: "Тубероза, раскрывающаяся в темноте.",
        description:
          "Сливочная, солнечная тубероза с жасмином и цветами апельсина, осовремененная кардамоном и уложенная на сандал и ваниль.",
        story:
          "Тубероза сильнее всего пахнет ночью. Мы построили аромат вокруг этого часа, когда сад принадлежит только цветам.",
        mood: "Ночь, тепло, соблазн",
      },
    },
  },
  {
    slug: "oud-lumiere",
    name: "Oud Lumière",
    collection: "absolus",
    family: "amber",
    concentration: "extrait",
    sizes: [
      { ml: 30, price: 260 },
      { ml: 75, price: 420 },
    ],
    notes: {
      top: ["saffron", "bergamot"],
      heart: ["oud", "rose"],
      base: ["amber", "sandalwood", "honey"],
    },
    intensity: 5,
    shape: "monolith",
    palette: {
      liquid: "#a8691e",
      liquidDeep: "#5a330a",
      backdrop: "#3a2d20",
      backdropDeep: "#130e09",
      cap: "#b08d57",
    },
    year: 2023,
    featured: true,
    isNew: true,
    copy: {
      en: {
        tagline: "Oud, lit from within.",
        description:
          "A golden oud extrait: saffron and rose illuminate a refined, clean oud, resting on amber, sandalwood and a thread of wild honey.",
        story:
          "Oud is often worn as a shadow. We wanted to show its light: the warm, honeyed glow of a resin held up to the sun.",
        mood: "Ceremony, winter, signature",
      },
      ru: {
        tagline: "Уд, освещённый изнутри.",
        description:
          "Золотой экстракт уда: шафран и роза освещают изысканный, чистый уд на основе амбры, сандала и нити дикого мёда.",
        story:
          "Уд часто носят как тень. Мы хотели показать его свет — тёплое медовое сияние смолы, поднесённой к солнцу.",
        mood: "Торжество, зима, аромат-подпись",
      },
    },
  },
  {
    slug: "ambre-silencieux",
    name: "Ambre Silencieux",
    collection: "absolus",
    family: "amber",
    concentration: "extrait",
    sizes: [
      { ml: 30, price: 240 },
      { ml: 75, price: 395 },
    ],
    notes: {
      top: ["cardamom", "bitter-orange"],
      heart: ["labdanum", "benzoin", "incense"],
      base: ["vanilla", "tonka", "ambergris"],
    },
    intensity: 5,
    shape: "column",
    palette: {
      liquid: "#9a5a22",
      liquidDeep: "#4f2a0c",
      backdrop: "#45362a",
      backdropDeep: "#18120d",
      cap: "#b08d57",
    },
    year: 2024,
    isNew: true,
    copy: {
      en: {
        tagline: "Amber that speaks in a whisper.",
        description:
          "A dense, resinous amber extrait of labdanum, benzoin and incense, warmed by vanilla and tonka and lifted by bitter orange. Deep but never loud.",
        story:
          "We spent two years removing notes from this formula until only the warmth was left. What remains is amber without any noise.",
        mood: "Intimacy, cold days, quiet luxury",
      },
      ru: {
        tagline: "Амбра, которая говорит шёпотом.",
        description:
          "Плотный, смолистый экстракт амбры из лабданума, бензоина и ладана, согретый ванилью и тонкой и оживлённый горьким апельсином. Глубокий, но никогда не громкий.",
        story:
          "Два года мы убирали ноты из этой формулы, пока не осталось только тепло. Получилась амбра без единого лишнего звука.",
        mood: "Близость, холодные дни, тихая роскошь",
      },
    },
  },
];
