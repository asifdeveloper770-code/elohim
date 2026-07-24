import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { CreditCard, Smartphone, Wallet } from "lucide-react";

export const Route = createFileRoute("/give")({
  head: () => ({
    meta: [
      { title: "Dízimos e Ofertas — Elohim Adonai" },
      { name: "description", content: "Contribua com dízimos e ofertas para a obra do Reino." },
      { property: "og:title", content: "Dízimos e Ofertas" },
      { property: "og:description", content: "Contribua com Pix, cartão ou PayPal." },
    ],
  }),
  component: Give,
});

const presets = [50, 100, 200, 500];

function Give() {
  const { t, lang } = useI18n();
  const [amount, setAmount] = useState<number | "">(100);
  const [custom, setCustom] = useState("");
  const [method, setMethod] = useState<"pix" | "card" | "paypal">("pix");

  const submit = () => {
    const value = amount || Number(custom);
    if (!value || value <= 0) {
      toast.error(lang === "pt" ? "Escolha um valor válido" : "Choose a valid amount");
      return;
    }
    toast.success(t("give.toast") + ` (R$ ${value} via ${method.toUpperCase()})`);
  };

  const methods = [
    { id: "pix" as const, icon: Smartphone, label: "Pix" },
    { id: "card" as const, icon: CreditCard, label: lang === "pt" ? "Cartão" : "Card" },
    { id: "paypal" as const, icon: Wallet, label: "PayPal" },
  ];

  return (
    <Layout>
      <section className="mx-auto max-w-3xl px-4 md:px-8 py-20">
        <h1 className="font-display text-6xl text-gradient-fire text-center">{t("give.title")}</h1>
        <p className="mt-4 text-center italic text-muted-foreground">{t("give.subtitle")}</p>

        <div className="mt-12 rounded-3xl bg-card p-8 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t("give.amount")}</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {presets.map((v) => (
              <button
                key={v}
                onClick={() => { setAmount(v); setCustom(""); }}
                className={`rounded-xl border-2 p-4 font-display text-2xl transition-all ${
                  amount === v && !custom
                    ? "border-transparent bg-gradient-fire text-white shadow-warm scale-105"
                    : "border-border hover:border-primary"
                }`}
              >
                R${v}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <Input
              type="number"
              placeholder={t("give.custom")}
              value={custom}
              onChange={(e) => { setCustom(e.target.value); setAmount(""); }}
              min={1}
              className="text-lg"
            />
          </div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-primary">{t("give.method")}</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {methods.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`rounded-xl border-2 p-4 flex flex-col items-center gap-2 transition-all ${
                    method === m.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  }`}
                >
                  <Icon size={24} className="text-primary" />
                  <span className="text-sm font-semibold">{m.label}</span>
                </button>
              );
            })}
          </div>

          <Button
            onClick={submit}
            size="lg"
            className="mt-8 w-full bg-gradient-fire text-white border-0 shadow-warm hover:opacity-90 text-lg py-6"
          >
            {t("give.donate")}
          </Button>
        </div>
      </section>
    </Layout>
  );
}
