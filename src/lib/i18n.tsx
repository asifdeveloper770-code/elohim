import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "pt" | "en";

type Dict = Record<string, { pt: string; en: string }>;

export const dict = {
  "nav.home": { pt: "Início", en: "Home" },
  "nav.about": { pt: "Sobre", en: "About" },
  "nav.courses": { pt: "Cursos", en: "Courses" },
  "nav.connect": { pt: "Conecte-se", en: "Connect" },
  "nav.give": { pt: "Ofertar", en: "Give" },
  "nav.donate": { pt: "Doar", en: "Donate" },

  "hero.tagline": { pt: "Pregai o Evangelho", en: "Preach the Gospel" },
  "hero.subtitle": {
    pt: "Igreja Batista Elohim Adonai — uma comunidade de fé, esperança e restauração.",
    en: "Elohim Adonai Baptist Church — a community of faith, hope and restoration.",
  },
  "hero.cta.visit": { pt: "Visite-nos", en: "Visit Us" },
  "hero.cta.watch": { pt: "Assista Online", en: "Watch Online" },

  "welcome.title": { pt: "Bem-vindo à nossa casa", en: "Welcome to our house" },
  "welcome.body": {
    pt: "Somos uma igreja centrada em Cristo, dedicada a proclamar o Evangelho, formar discípulos e servir à comunidade com amor.",
    en: "We are a Christ-centered church devoted to proclaiming the Gospel, making disciples and serving our community with love.",
  },

  "cards.schedule.title": { pt: "Agenda Semanal", en: "Weekly Schedule" },
  "cards.schedule.desc": { pt: "Cultos, células e encontros.", en: "Services, groups and gatherings." },
  "cards.courses.title": { pt: "Inscrição em Cursos", en: "Course Registration" },
  "cards.courses.desc": { pt: "Cresça no conhecimento da Palavra.", en: "Grow in the knowledge of the Word." },
  "cards.prayer.title": { pt: "Pedidos de Oração", en: "Prayer Requests" },
  "cards.prayer.desc": { pt: "Estamos com você. Ore conosco.", en: "We stand with you. Pray with us." },

  "about.title": { pt: "História da Igreja", en: "Our Story" },
  "about.intro": {
    pt: "Desde a nossa fundação, temos caminhado pela graça de Deus, servindo famílias e transformando vidas.",
    en: "Since our founding, we have walked by God's grace, serving families and transforming lives.",
  },
  "about.leadership": { pt: "Liderança", en: "Leadership" },
  "about.pastor.name": { pt: "Pastor Aluizio Filho", en: "Pastor Aluizio Filho" },
  "about.pastor.role": { pt: "Pastor Titular", en: "Senior Pastor" },
  "about.pastor.bio": {
    pt: "Ministro consagrado ao ensino da Palavra e ao cuidado do rebanho de Cristo.",
    en: "A minister devoted to teaching the Word and shepherding Christ's flock.",
  },

  "courses.title": { pt: "Nossos Cursos", en: "Our Courses" },
  "courses.subtitle": {
    pt: "Formação bíblica prática para toda a família.",
    en: "Practical biblical training for the whole family.",
  },
  "courses.register": { pt: "Inscreva-se", en: "Register" },
  "courses.form.name": { pt: "Nome completo", en: "Full name" },
  "courses.form.email": { pt: "E-mail", en: "Email" },
  "courses.form.phone": { pt: "Telefone", en: "Phone" },
  "courses.form.course": { pt: "Selecione um curso", en: "Select a course" },
  "courses.form.submit": { pt: "Enviar Inscrição", en: "Submit Registration" },
  "courses.toast": { pt: "Inscrição recebida! Entraremos em contato.", en: "Registration received! We'll be in touch." },

  "connect.title": { pt: "Agenda & Orações", en: "Schedule & Prayer" },
  "connect.agenda": { pt: "Agenda Semanal", en: "Weekly Agenda" },
  "connect.prayer": { pt: "Pedido de Oração", en: "Prayer Request" },
  "connect.form.name": { pt: "Nome (opcional)", en: "Name (optional)" },
  "connect.form.request": { pt: "Seu pedido", en: "Your request" },
  "connect.form.confidential": { pt: "Manter confidencial", en: "Keep confidential" },
  "connect.form.submit": { pt: "Enviar Pedido", en: "Send Request" },
  "connect.toast": { pt: "Recebemos seu pedido. Estamos orando.", en: "We received your request. We are praying." },

  "give.title": { pt: "Dízimos e Ofertas", en: "Tithes & Offerings" },
  "give.subtitle": {
    pt: "“Cada um contribua segundo propôs no seu coração.” — 2 Cor 9:7",
    en: "\"Each one must give as he has decided in his heart.\" — 2 Cor 9:7",
  },
  "give.amount": { pt: "Escolha um valor", en: "Choose an amount" },
  "give.custom": { pt: "Outro valor", en: "Custom amount" },
  "give.method": { pt: "Forma de pagamento", en: "Payment method" },
  "give.donate": { pt: "Contribuir Agora", en: "Give Now" },
  "give.toast": { pt: "Obrigado pela sua generosidade!", en: "Thank you for your generosity!" },

  "footer.rights": { pt: "Todos os direitos reservados.", en: "All rights reserved." },
} satisfies Dict;

type Key = keyof typeof dict;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "pt",
  setLang: () => {},
  t: (k) => k,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const t = (k: Key) => dict[k][lang];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
