import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { BookOpen, GraduationCap, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Cursos — Igreja Batista Elohim Adonai" },
      { name: "description", content: "Inscreva-se em nossos cursos bíblicos e ministeriais." },
      { property: "og:title", content: "Cursos — Elohim Adonai" },
      { property: "og:description", content: "Formação bíblica prática para toda a família." },
    ],
  }),
  component: Courses,
});

const courses = [
  { id: "bible", icon: BookOpen, pt: "Bíblia em 1 Ano", en: "Bible in 1 Year", ptDesc: "Leia toda a Escritura em comunidade.", enDesc: "Read all of Scripture in community." },
  { id: "disc", icon: GraduationCap, pt: "Discipulado", en: "Discipleship", ptDesc: "Fundamentos da vida cristã.", enDesc: "Foundations of the Christian life." },
  { id: "lead", icon: Users, pt: "Liderança Cristã", en: "Christian Leadership", ptDesc: "Sirva com propósito e sabedoria.", enDesc: "Serve with purpose and wisdom." },
  { id: "worship", icon: Sparkles, pt: "Escola de Louvor", en: "Worship School", ptDesc: "Adoração com excelência.", enDesc: "Worship with excellence." },
];

function Courses() {
  const { t, lang } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.course) {
      toast.error(lang === "pt" ? "Preencha todos os campos" : "Fill all fields");
      return;
    }
    toast.success(t("courses.toast"));
    setForm({ name: "", email: "", phone: "", course: "" });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 md:px-8 py-20">
        <h1 className="font-display text-6xl text-gradient-fire text-center">{t("courses.title")}</h1>
        <p className="mt-6 text-center text-muted-foreground max-w-2xl mx-auto">{t("courses.subtitle")}</p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {courses.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                onClick={() => { setForm((f) => ({ ...f, course: c.id })); document.getElementById("register")?.scrollIntoView({ behavior: "smooth" }); }}
                className="group rounded-2xl bg-card p-6 text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-warm"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-fire text-white shadow-warm">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-display text-2xl">{lang === "pt" ? c.pt : c.en}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{lang === "pt" ? c.ptDesc : c.enDesc}</p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-primary group-hover:underline">
                  {t("courses.register")} →
                </div>
              </button>
            );
          })}
        </div>

        <form id="register" onSubmit={submit} className="mt-20 mx-auto max-w-2xl rounded-2xl bg-card p-8 shadow-card space-y-5">
          <h2 className="font-display text-4xl text-center">{t("courses.register")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>{t("courses.form.name")}</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} required />
            </div>
            <div>
              <Label>{t("courses.form.email")}</Label>
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} required />
            </div>
          </div>
          <div>
            <Label>{t("courses.form.phone")}</Label>
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={30} />
          </div>
          <div>
            <Label>{t("courses.form.course")}</Label>
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              required
            >
              <option value="">—</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{lang === "pt" ? c.pt : c.en}</option>
              ))}
            </select>
          </div>
          <Button type="submit" size="lg" className="w-full bg-gradient-fire text-white border-0 shadow-warm hover:opacity-90">
            {t("courses.form.submit")}
          </Button>
        </form>
      </section>
    </Layout>
  );
}
