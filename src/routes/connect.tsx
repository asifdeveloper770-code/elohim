import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Lock } from "lucide-react";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Agenda & Orações — Elohim Adonai" },
      { name: "description", content: "Confira nossa agenda semanal e envie pedidos de oração." },
      { property: "og:title", content: "Agenda & Orações" },
      { property: "og:description", content: "Cultos, encontros e pedidos de oração." },
    ],
  }),
  component: Connect,
});

const schedule = [
  { day: { pt: "Domingo", en: "Sunday" }, events: [{ time: "10:00", pt: "Culto Matinal", en: "Morning Service" }, { time: "19:00", pt: "Culto de Celebração", en: "Celebration Service" }] },
  { day: { pt: "Terça", en: "Tuesday" }, events: [{ time: "20:00", pt: "Estudo Bíblico", en: "Bible Study" }] },
  { day: { pt: "Quinta", en: "Thursday" }, events: [{ time: "20:00", pt: "Culto de Oração", en: "Prayer Service" }] },
  { day: { pt: "Sábado", en: "Saturday" }, events: [{ time: "19:00", pt: "Jovens", en: "Youth Night" }] },
];

function Connect() {
  const { t, lang } = useI18n();
  const [form, setForm] = useState({ name: "", request: "", confidential: true });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.request.trim()) {
      toast.error(lang === "pt" ? "Escreva seu pedido" : "Write your request");
      return;
    }
    toast.success(t("connect.toast"));
    setForm({ name: "", request: "", confidential: true });
  };

  return (
    <Layout>
      <section className="mx-auto max-w-6xl px-4 md:px-8 py-20">
        <h1 className="font-display text-6xl text-gradient-fire text-center">{t("connect.title")}</h1>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl mb-6">{t("connect.agenda")}</h2>
            <div className="rounded-2xl bg-card shadow-card overflow-hidden">
              {schedule.map((s, i) => (
                <div key={i} className="grid grid-cols-[100px_1fr] border-b border-border last:border-0">
                  <div className="bg-gradient-fire text-white p-4 font-display text-xl">{s.day[lang]}</div>
                  <div className="p-4 space-y-2">
                    {s.events.map((ev, j) => (
                      <div key={j} className="flex items-center justify-between text-sm">
                        <span className="font-medium">{ev[lang]}</span>
                        <span className="font-mono text-primary">{ev.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl mb-6">{t("connect.prayer")}</h2>
            <form onSubmit={submit} className="rounded-2xl bg-card p-6 shadow-card space-y-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock size={14} /> {lang === "pt" ? "Seu pedido é tratado com respeito e sigilo." : "Your request is handled with respect and confidentiality."}
              </div>
              <div>
                <Label>{t("connect.form.name")}</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
              </div>
              <div>
                <Label>{t("connect.form.request")}</Label>
                <Textarea rows={5} value={form.request} onChange={(e) => setForm({ ...form, request: e.target.value })} maxLength={1000} required />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="conf" checked={form.confidential} onCheckedChange={(v) => setForm({ ...form, confidential: !!v })} />
                <Label htmlFor="conf" className="cursor-pointer">{t("connect.form.confidential")}</Label>
              </div>
              <Button type="submit" size="lg" className="w-full bg-gradient-fire text-white border-0 shadow-warm hover:opacity-90">
                {t("connect.form.submit")}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
