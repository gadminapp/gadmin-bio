export const languages = {
  en: "English",
  es: "Español",
};

export const defaultLang = "en";

export const ui = {
  en: {
    "footer.privacy": "Privacy",
    "footer.terms": "Terms",
    "footer.contact": "Contact",

    "bio.seo.title": "Gadmin — Growth agency: Studio, Sell and Conty",
    "bio.seo.description":
      "Gadmin is the agency that makes your business sell more. Studio builds your website, content, ads and custom software. Sell closes WhatsApp sales 24 hours a day. Conty turns every inflow and outflow into a clear decision.",
    "bio.seo.keywords":
      "gadmin, gadmin studio, gadmin sell, gadmin conty, growth agency, websites, ads, custom software, whatsapp sales, finances, smes, business owner",
    "bio.headline": "We make your business sell more",
    "bio.tagline":
      "Technology is the means. We build what you need, handle your sales and organize your money.",
    "bio.ecosystem.title": "The Gadmin teams",
    "bio.studio.name": "Studio",
    "bio.studio.badge": "Custom",
    "bio.studio.tagline":
      "Websites, content, ads and custom software so people find you and buy.",
    "bio.sell.name": "Sell",
    "bio.sell.badge": "24/7",
    "bio.sell.tagline":
      "We answer, follow up, and close sales on WhatsApp at any hour.",
    "bio.conty.name": "Conty",
    "bio.conty.badge": "Finance",
    "bio.conty.tagline":
      "Every cent in and out, measured and turned into next week's decision.",
    "bio.ecosystem.sync": "Studio, Sell, Conty, or all three",
    "bio.links.studio": "I want a custom solution",
    "bio.links.sell": "I want Sell on my WhatsApp",
    "bio.links.conty": "I want clarity on my money",
    "bio.links.gadmin": "I want my business to grow",
    "bio.links.email": "contacto@gadmin.app",
    "bio.links.tiktok": "Go to TikTok",
    "bio.links.instagram": "Go to Instagram",
  },

  es: {
    "footer.privacy": "Privacidad",
    "footer.terms": "Términos",
    "footer.contact": "Contacto",

    "bio.seo.title": "Gadmin — Agencia de crecimiento: Studio, Sell y Conty",
    "bio.seo.description":
      "Gadmin es la agencia que hace que tu negocio venda más. Studio crea tu web, tu contenido, tus anuncios y el software a medida. Sell cierra ventas en WhatsApp las 24 horas. Conty ordena cada ingreso y cada gasto para que decidas con claridad.",
    "bio.seo.keywords":
      "gadmin, gadmin studio, gadmin sell, gadmin conty, agencia de crecimiento, sitios web, anuncios, software a medida, whatsapp, ventas, finanzas, pymes, dueño de negocio",
    "bio.headline": "Hacemos que tu negocio venda más",
    "bio.tagline":
      "La tecnología es el medio. Construimos lo que necesitas, atendemos tus ventas y ordenamos tu dinero.",
    "bio.ecosystem.title": "Los equipos de Gadmin",
    "bio.studio.name": "Studio",
    "bio.studio.badge": "A medida",
    "bio.studio.tagline":
      "Web, contenido, anuncios y software a medida para que te encuentren y te compren.",
    "bio.sell.name": "Sell",
    "bio.sell.badge": "24/7",
    "bio.sell.tagline":
      "Respondemos, damos seguimiento y cerramos ventas en WhatsApp a cualquier hora.",
    "bio.conty.name": "Conty",
    "bio.conty.badge": "Finanzas",
    "bio.conty.tagline":
      "Cada ingreso y cada gasto, medidos y convertidos en la decisión de la semana.",
    "bio.ecosystem.sync": "Studio, Sell, Conty o los tres",
    "bio.links.studio": "Quiero una solución a medida",
    "bio.links.sell": "Quiero que Sell atienda mi WhatsApp",
    "bio.links.conty": "Quiero claridad sobre mi dinero",
    "bio.links.gadmin": "Quiero que mi negocio crezca",
    "bio.links.email": "contacto@gadmin.app",
    "bio.links.tiktok": "Ir a TikTok",
    "bio.links.instagram": "Ir a Instagram",
  },
} as const;

export type Lang = keyof typeof ui;
export type TranslationKey = keyof typeof ui.en;
