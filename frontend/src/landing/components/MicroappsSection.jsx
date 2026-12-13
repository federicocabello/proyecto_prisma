import { Link } from "react-router-dom";
const microapps = [
  {
    icon: "📅",
    title: "Turnos online",
    description:
      "Tus clientes eligen día y horario desde el celular, y vos recibís la reserva al instante.",
  },
  {
    icon: "🛒",
    title: "Catálogo con pedidos",
    description:
      "Mostrá tus productos con fotos y precios, y recibí los pedidos armados por WhatsApp.",
  },
  {
    icon: "🧾",
    title: "Presupuestos rápidos",
    description:
      "Calculá y enviá presupuestos en el momento, con tus precios ya cargados.",
  },
  {
    icon: "⭐",
    title: "Clientes que vuelven",
    description:
      "Tarjeta de puntos, beneficios o recordatorios para que tus clientes vuelvan a comprar.",
  },
];

function MicroappsSection() {
  return (
    <section id="microapps" className="bg-[#07111F] px-5 py-20 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-bold text-[#00D38E]">
            Microapps
          </p>

          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
            Creamos microapps para resolver una tarea puntual de tu negocio.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Son aplicaciones chicas y rápidas, pensadas para una sola necesidad.
            Tus clientes las usan desde el celular sin descargar nada y vos las
            manejás de forma simple.
          </p>

          <div className="mt-8 rounded-3xl border border-[#00D38E]/30 bg-[#00D38E]/10 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#00D38E] text-2xl">
                🚀
              </div>

              <div>
                <span className="inline-flex rounded-full bg-[#00D38E] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#07111F]">
                  Ideal para empezar
                </span>

                <p className="mt-4 text-xl font-black text-white">
                  Digitalizá una parte del negocio sin armar un sistema completo.
                </p>

                <p className="mt-2 leading-7 text-slate-300">
                  Empezás con lo que más necesitás hoy y, cuando el negocio
                  crece, le sumamos funciones o la conectamos con tu sistema.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {microapps.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-[#00D38E]/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00D38E]/10 text-3xl">
                  {item.icon}
                </div>

                <h3 className="mt-4 text-xl font-black text-white">
                  {item.title}
                </h3>

                <p className="mt-2 leading-7 text-slate-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              to="/demo/turnos"
              className="block rounded-2xl border border-[#00D38E]/50 px-6 py-4 text-center font-black text-[#00D38E] hover:bg-[#00D38E]/10"
            >
              Probar la demo de turnos
            </Link>
            <a
              href="#contacto"
              className="block rounded-2xl bg-[#00D38E] px-6 py-4 text-center font-black text-[#07111F] hover:bg-emerald-300"
            >
              Quiero una microapp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MicroappsSection;
