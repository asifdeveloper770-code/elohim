import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Sobre — Igreja Batista Elohim Adonai" },
      { name: "description", content: "Conheça a história e a liderança da Igreja Batista Elohim Adonai." },
      { property: "og:title", content: "Sobre — Elohim Adonai" },
      { property: "og:description", content: "Nossa história e liderança." },
    ],
  }),
  component: About,
});

const timeline = [
  { year: "2005", pt: "Fundação da igreja com um pequeno grupo de famílias.", en: "Church founded by a small group of families." },
  { year: "2012", pt: "Inauguração do novo templo e início dos cursos bíblicos.", en: "New sanctuary opens and biblical courses begin." },
  { year: "2020", pt: "Expansão dos ministérios online e ações sociais.", en: "Expansion of online ministries and outreach." },
  { year: "2026", pt: "Uma igreja viva, pregando o Evangelho a todas as nações.", en: "A living church, preaching the Gospel to all nations." },
];

function About() {
  const { t, lang } = useI18n();
  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-4 md:px-8 py-20">
        <h1 className="font-display text-6xl text-gradient-fire text-center">{t("about.title")}</h1>
        <p className="mt-6 text-lg text-center text-muted-foreground max-w-2xl mx-auto">{t("about.intro")}</p>

        <ol className="mt-16 relative border-l-2 border-primary/30 pl-8 space-y-10">
          {timeline.map((e) => (
            <li key={e.year} className="relative">
              <span className="absolute -left-[42px] flex h-8 w-8 items-center justify-center rounded-full bg-gradient-fire text-xs font-bold text-white shadow-warm">
                ✦
              </span>
              <div className="font-display text-3xl text-primary">{e.year}</div>
              <p className="mt-1 text-foreground/80">{lang === "pt" ? e.pt : e.en}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4 md:px-8 pb-24">
        <h2 className="font-display text-5xl text-center">{t("about.leadership")}</h2>
        <div className="mt-10 flex justify-center">
          <div className="max-w-sm rounded-2xl bg-card p-8 text-center shadow-card">
            <div className="mx-auto h-32 w-32 rounded-full bg-gradient-fire flex items-center justify-center text-5xl text-white font-display shadow-warm">
              A
            </div>
            <h3 className="mt-5 font-display text-3xl">{t("about.pastor.name")}</h3>
            <p className="text-sm uppercase tracking-widest text-primary mt-1">{t("about.pastor.role")}</p>
            <p className="mt-4 text-sm text-muted-foreground">{t("about.pastor.bio")}</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
