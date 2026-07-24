import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Calendar, BookOpen, HeartHandshake, ArrowRight, Flame } from "lucide-react";
import logoAsset from "@/assets/logo.jpeg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const cards = [
    { to: "/connect", icon: Calendar, title: t("cards.schedule.title"), desc: t("cards.schedule.desc") },
    { to: "/courses", icon: BookOpen, title: t("cards.courses.title"), desc: t("cards.courses.desc") },
    { to: "/connect", icon: HeartHandshake, title: t("cards.prayer.title"), desc: t("cards.prayer.desc") },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero text-white -mt-20 pt-20">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#F29C38] blur-3xl" />
          <div className="absolute top-40 -left-40 h-96 w-96 rounded-full bg-[#E65100] blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 md:px-8 py-24 md:py-36 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em]">
              <Flame size={14} className="text-[#F29C38]" />
              Igreja Batista Elohim Adonai
            </div>
            <h1 className="mt-6 font-display text-6xl md:text-8xl leading-[0.95] text-gradient-fire">
              {t("hero.tagline")}
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white/80">{t("hero.subtitle")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gradient-fire text-white border-0 shadow-warm hover:opacity-90">
                <Link to="/about">{t("hero.cta.visit")} <ArrowRight size={16} className="ml-1" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10">
                <Link to="/connect">{t("hero.cta.watch")}</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-fire blur-3xl opacity-40" />
              <img src={logoAsset} alt="Elohim Adonai" className="relative w-72 md:w-96 rounded-3xl shadow-warm" />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto max-w-5xl px-4 md:px-8 py-20 text-center">
        <h2 className="font-display text-5xl md:text-6xl text-gradient-fire">{t("welcome.title")}</h2>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">{t("welcome.body")}</p>
      </section>

      {/* Quick cards */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 pb-24 grid gap-6 md:grid-cols-3">
        {cards.map(({ to, icon: Icon, title, desc }) => (
          <Link
            key={title}
            to={to}
            className="group relative overflow-hidden rounded-2xl bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-warm"
          >
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-fire scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-fire text-white shadow-warm">
              <Icon size={26} />
            </div>
            <h3 className="mt-5 font-display text-3xl">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              <span>→</span>
            </div>
          </Link>
        ))}
      </section>
    </Layout>
  );
}
