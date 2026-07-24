import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import logoAsset from "@/assets/logo.asset.json";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/courses", label: t("nav.courses") },
    { to: "/connect", label: t("nav.connect") },
    { to: "/give", label: t("nav.give") },
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-card" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Elohim Adonai" className="h-12 w-12 rounded-full object-cover" />
          <div className="hidden sm:block">
            <div className="font-display text-lg leading-none">Elohim Adonai</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Baptist Church</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full border border-border bg-background/60 p-0.5 text-xs font-semibold">
            <button
              onClick={() => setLang("pt")}
              className={`rounded-full px-2.5 py-1 transition-all ${lang === "pt" ? "bg-gradient-fire text-white" : "text-foreground/70"}`}
            >
              PT
            </button>
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 transition-all ${lang === "en" ? "bg-gradient-fire text-white" : "text-foreground/70"}`}
            >
              EN
            </button>
          </div>
          <Button asChild size="sm" className="hidden sm:inline-flex bg-gradient-fire text-white hover:opacity-90 border-0">
            <Link to="/give">{t("nav.donate")}</Link>
          </Button>
          <button
            className="lg:hidden p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
