import { useState, useEffect } from "react";
import crestAsset from "@/assets/logo.png.asset.json";
const crest = crestAsset.url;

const links = [
  { href: "#problema", label: "O Problema" },
  { href: "#atuacao", label: "Como Atuamos" },
  { href: "#equipe", label: "Equipe" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
];

const WHATSAPP_URL = "https://wa.me/5562993185972";

export function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-navy-deep/85 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 h-24 grid grid-cols-[1fr_auto_1fr] items-center gap-6">
        <div className="hidden lg:flex gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-ice/80 justify-start">
          {links.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <a href="#topo" className="flex flex-col items-center gap-1 justify-self-center">
          <img src={crest} alt="Ramos de Lima" className="h-12 w-auto" />
          <span className="hidden md:block mono text-[8px] tracking-[0.35em] uppercase text-gold/80">
            Ramos de Lima · Advocacia
          </span>
        </a>
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.2em] text-ice/80 justify-end">
          {links.slice(3).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1ebe5c] transition-all shadow-[0_8px_24px_-8px_rgba(37,211,102,0.6)]"
          >
            <span className="size-1.5 bg-white" />
            Falar com Advogada
          </a>
        </div>
        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-ice mono text-xs font-bold uppercase tracking-widest justify-self-end col-start-3"
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-navy-deep border-t border-gold/10 px-6 py-8 space-y-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm uppercase tracking-widest font-semibold text-ice hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="block bg-[#25D366] text-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-center"
          >
            Falar com Advogada
          </a>
        </div>
      )}
    </nav>
  );
}

export { WHATSAPP_URL };