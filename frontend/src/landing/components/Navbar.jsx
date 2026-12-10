import { useEffect, useState } from "react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#demos", label: "Demos" },
  { href: "#microapps", label: "Microapps" },
  { href: "#chatbot", label: "Agentes IA" },
  { href: "#estrategia", label: "Asesoría comercial" },
  { href: "#planes", label: "Precios" },
  { href: "#contacto", label: "Contacto" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111F]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-6">
        <a href="#inicio" onClick={close} className="cursor-pointer flex items-center gap-3">
          <img
            src="/icono_prisma.png"
            alt=""
            className="logo-prisma-motion h-10 w-10"
          />

          <div>
            <p className="text-lg font-bold text-white md:text-2xl">
              Proyecto Prisma
            </p>
            <p className="text-xs text-slate-400 md:text-sm">
              Soluciones para negocios
            </p>
          </div>
        </a>

        <div className="hidden gap-6 text-sm font-medium text-slate-300 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="cursor-pointer hover:text-[#00D38E]">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#planes"
            className="cursor-pointer hidden rounded-full bg-[#00D38E] px-5 py-2.5 text-sm font-bold text-[#07111F] shadow-lg shadow-[#00D38E]/20 transition hover:scale-105 hover:bg-emerald-300 sm:inline-flex"
          >
            7 días gratis
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white transition hover:border-[#00D38E]/60 lg:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${open ? "top-[7px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-white/10 bg-[#07111F] px-5 pb-5 lg:hidden">
          <div className="flex flex-col py-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="cursor-pointer border-b border-white/5 py-3.5 text-base font-semibold text-slate-200 hover:text-[#00D38E]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#planes"
            onClick={close}
            className="mt-3 block rounded-2xl bg-[#00D38E] px-5 py-3.5 text-center font-bold text-[#07111F]"
          >
            Probalo 7 días gratis
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
