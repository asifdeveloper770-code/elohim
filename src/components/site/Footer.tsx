import { useI18n } from "@/lib/i18n";
import logoAsset from "@/assets/logo.asset.json";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border bg-[#111] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 grid gap-8 md:grid-cols-3">
        <div className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Logo" className="h-14 w-14 rounded-full" />
          <div>
            <div className="font-display text-xl text-white">Elohim Adonai</div>
            <div className="text-[11px] uppercase tracking-widest text-white/60">Baptist Church</div>
          </div>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white mb-2">Contato</p>
          <p>contato@elohimadonai.org</p>
          <p>+55 (00) 0000-0000</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white mb-2">Endereço</p>
          <p>Rua da Fé, 123 — Brasil</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Igreja Batista Elohim Adonai — {t("footer.rights")}
      </div>
    </footer>
  );
}
