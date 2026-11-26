export const aboutDict = {
  ru: {
    eyebrowLabel: "Обо мне",
    name: "Дмитрий",
    role: "AI Creative Generalist · Visual Storyteller",
    bio: [
      "Я AI Creative Generalist с опытом работы в рекламе, анимации и кинопроизводстве. Участвую в создании визуального контента для коммерческих и медийных проектов, используя генеративный AI и LLM на разных этапах производства.",
      "За моими плечами — работа над анимационными проектами, рекламными кампаниями, digital-продакшеном и бренд-фильмами. Этот опыт позволяет мне работать с разными форматами и творческими задачами, адаптируя возможности AI под требования конкретного проекта.",
      "Мне близок подход, в котором технологии становятся полноценной частью творческого производства, а главным остаётся качество конечного визуального результата.",
      "Генерация: Kling, Seedance, Veo, Google Flow, ChatGPT Images, Nano Banana.\nМонтаж и цвет: DaVinci Resolve, Remotion, Figma.",
    ],
    ctaContact: "Перейти к контакту",
    services: {
      "01": { label: "AI Video", desc: "Кинематографичные ролики, реклама, AI-анимация" },
      "02": { label: "Visual Production", desc: "Промпт-инжиниринг, генерация, брендовый визуал" },
      "03": { label: "Motion & Editing", desc: "Монтаж, цвет, Remotion-анимация" },
      "04": { label: "Branding", desc: "Айдентика, brand kit, упаковка" },
    } as Record<string, { label: string; desc: string }>,
    toolsHeading: "Инструменты",
  },
  en: {
    eyebrowLabel: "About",
    name: "Dmitry",
    role: "AI Creative Generalist · Visual Storyteller",
    bio: [
      "I am an AI Creative Generalist with experience in advertising, animation and film production. I work on visual content for commercial and media projects, using generative AI and LLMs at different stages of production.",
      "My background includes animation projects, ad campaigns, digital production and brand films. That experience lets me take on different formats and creative tasks, adapting what AI can do to what a specific project needs.",
      "I believe in an approach where technology is a full part of creative production, and the quality of the final visual result is what matters most.",
      "Generation: Kling, Seedance, Veo, Google Flow, ChatGPT Images, Nano Banana.\nEdit and color: DaVinci Resolve, Remotion, Figma.",
    ],
    ctaContact: "Go to contact",
    services: {
      "01": { label: "AI Video", desc: "Cinematic clips, ads, AI animation" },
      "02": { label: "Visual Production", desc: "Prompt engineering, generation, brand visuals" },
      "03": { label: "Motion & Editing", desc: "Editing, color, Remotion animation" },
      "04": { label: "Branding", desc: "Identity, brand kit, packaging" },
    } as Record<string, { label: string; desc: string }>,
    toolsHeading: "Tools",
  },
} as const
