import type { Collection } from "@/types/product";

export const collections: Collection[] = [
  {
    slug: "nocturnes",
    name: "Les Nocturnes",
    palette: { backdrop: "#2a2622", backdropDeep: "#0e0d0b", liquid: "#6b3f2a" },
    copy: {
      en: {
        title: "Les Nocturnes",
        summary: "Fragrances for the hours after midnight.",
        description:
          "Smoke, dark fruit and resin. Les Nocturnes is our study of the night: the quiet after a dinner, candlelight on a lacquered table, the scent that stays on a coat until morning.",
      },
      ru: {
        title: "Les Nocturnes",
        summary: "Ароматы для часов после полуночи.",
        description:
          "Дым, тёмные плоды и смолы. Les Nocturnes — наше исследование ночи: тишина после ужина, свет свечи на лакированном столе, аромат, который остаётся на пальто до самого утра.",
      },
    },
  },
  {
    slug: "matiere-brute",
    name: "Matière Brute",
    palette: { backdrop: "#d9cdbb", backdropDeep: "#a8977f", liquid: "#b08a5a" },
    copy: {
      en: {
        title: "Matière Brute",
        summary: "Raw materials, honestly composed.",
        description:
          "Each fragrance in Matière Brute is built around a single noble material: cedar, vetiver, suede. Few notes, high concentrations, nothing hidden.",
      },
      ru: {
        title: "Matière Brute",
        summary: "Сырьё в честной композиции.",
        description:
          "Каждый аромат Matière Brute построен вокруг одного благородного материала: кедра, ветивера, замши. Мало нот, высокая концентрация, ничего лишнего.",
      },
    },
  },
  {
    slug: "jardins-invisibles",
    name: "Jardins Invisibles",
    palette: { backdrop: "#e7e4d8", backdropDeep: "#bfc2ad", liquid: "#d9c98f" },
    copy: {
      en: {
        title: "Jardins Invisibles",
        summary: "Gardens remembered rather than seen.",
        description:
          "Florals and greens rendered with air and light. Jardins Invisibles captures the impression of a garden: petals after rain, crushed leaves, a breeze from the sea.",
      },
      ru: {
        title: "Jardins Invisibles",
        summary: "Сады, которые помнишь, а не видишь.",
        description:
          "Цветочные и зелёные ароматы, наполненные воздухом и светом. Jardins Invisibles передаёт ощущение сада: лепестки после дождя, растёртые листья, ветер с моря.",
      },
    },
  },
  {
    slug: "absolus",
    name: "Les Absolus",
    palette: { backdrop: "#3b2e22", backdropDeep: "#17120d", liquid: "#8c5a25" },
    copy: {
      en: {
        title: "Les Absolus",
        summary: "Extraits de parfum at their most concentrated.",
        description:
          "Our rarest materials at extrait concentration, finished by hand in numbered flacons. Les Absolus are made in small batches and wear close to the skin for a full day.",
      },
      ru: {
        title: "Les Absolus",
        summary: "Экстракты духов максимальной концентрации.",
        description:
          "Самые редкие материалы в концентрации экстракта, разлитые вручную в нумерованные флаконы. Les Absolus создаются малыми партиями и звучат близко к коже весь день.",
      },
    },
  },
];
