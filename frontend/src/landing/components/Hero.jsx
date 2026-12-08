function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#07111F] px-5 py-20 md:px-6 md:py-28"
    >
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#00D38E]/20 blur-3xl" />
      <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex rounded-full border border-[#00D38E]/30 bg-[#00D38E]/10 px-4 py-2 text-sm font-semibold text-[#00D38E]">
            Para comercios y pymes · San Rafael, Mendoza
          </span>

          <h1 className="relative mt-7 max-w-3xl pr-12 text-4xl font-black leading-tight tracking-tight text-white sm:pr-20 sm:text-5xl md:pr-28 md:text-6xl">
            Ordenamos tu negocio y te ayudamos a <span className="text-[#00D38E]">vender más</span>
            <span className="rocket-profit" aria-hidden="true">
              <span className="rocket-profit__trail" />
              <span className="rocket-profit__spark rocket-profit__spark--one" />
              <span className="rocket-profit__spark rocket-profit__spark--two" />
              <span className="rocket-profit__icon">🚀</span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Turnos, ventas, stock y consultas en un solo lugar. Primero vemos cómo trabajás, después armamos la herramienta justa para tu negocio y te acompañamos todos los meses.
          </p>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <a
              href="#contacto"
              className="rounded-2xl bg-[#00D38E] px-7 py-4 text-center font-bold text-[#07111F] shadow-xl shadow-[#00D38E]/20 transition hover:scale-105 hover:bg-emerald-300"
            >
              Contame qué necesitás
            </a>

            <a
              href="#demos"
              className="rounded-2xl border border-white/15 px-7 py-4 text-center font-bold text-white transition hover:border-[#00D38E]/60 hover:bg-white/5"
            >
              Ver demos por rubro
            </a>
          </div>

        </div>

        <div className="animate-float-soft">
          <div className="animate-pulse-glow rounded-4xl border border-[#00D38E]/20 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="rounded-3xl bg-[#0B1628] p-5">
              <div className="mb-4 flex sm:mb-6 items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">
                    Vista previa
                  </p>
                  <h3 className="text-2xl font-black text-white">
                    Panel inteligente
                  </h3>
                </div>

                <span className="rounded-full bg-[#00D38E]/10 px-3 py-1 text-xs font-bold text-[#00D38E]">
                  Online
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
                  <p className="text-xs text-slate-400 sm:text-sm">Clientes</p>
                  <p className="mt-2 text-xl font-black sm:text-3xl text-white">128</p>
                  <p className="mt-1 text-[10px] text-[#00D38E] sm:text-xs">+12 este mes</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
                  <p className="text-xs text-slate-400 sm:text-sm">Citas</p>
                  <p className="mt-2 text-xl font-black sm:text-3xl text-white">24</p>
                  <p className="mt-1 text-[10px] text-[#00D38E] sm:text-xs">Agenda activa</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
                  <p className="text-xs text-slate-400 sm:text-sm">Ventas</p>
                  <p className="mt-2 text-xl font-black sm:text-3xl text-white">$3.2k</p>
                  <p className="mt-1 text-[10px] text-[#00D38E] sm:text-xs">Control diario</p>
                </div>
              </div>

              <div className="mt-5 hidden rounded-2xl border border-white/10 bg-white/5 p-4 sm:block">
                <p className="mb-4 text-sm font-bold text-white">
                  Herramientas que podemos desarrollar
                </p>

                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    "Sistemas para gestionar tu negocio",
                    "Páginas web profesionales",
                    "Agentes IA para responder consultas",
                    "Control de clientes, empleados y tareas",
                    "Reportes, análisis y métricas",
                    "Inventario y facturación automática",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl bg-[#07111F] px-3 py-2 text-sm text-slate-300"
                    >
                      <span className="mr-2 text-[#00D38E]">●</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-[#00D38E] p-4 sm:mt-5 text-[#07111F]">
                <p className="text-sm font-bold">
                  Objetivo:
                </p>
                <p className="mt-1 text-sm font-medium">
                  Más control y mayores ganancias, todo con herramientas modernas y ajustadas a tu negocio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
