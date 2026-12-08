const problems = [
  {
    icon: "📅",
    title: "Pierdo turnos o se me pisan",
    description:
      "Agenda online, recordatorios y reservas por WhatsApp sin estar pendiente del celular.",
    solution: "Turnero · Sistema con agenda · Asistente de WhatsApp",
    link: { href: "#demos", label: "Ver demo de barbería" },
  },
  {
    icon: "📦",
    title: "No sé bien cuánto vendo ni qué me falta",
    description:
      "Ventas, caja, stock, fiados y proveedores en una pantalla, con reportes del día y del mes.",
    solution: "Sistema de gestión para tu rubro",
    link: { href: "#demos", label: "Ver demo de ferretería" },
  },
  {
    icon: "💬",
    title: "Me escriben y no llego a contestar",
    description:
      "Un asistente que responde tu WhatsApp a cualquier hora, toma los datos y te pasa la consulta cuando hace falta.",
    solution: "Asistente con IA para WhatsApp, redes o tu web",
    link: { href: "#chatbot", label: "Ver cómo responde" },
  },
  {
    icon: "📍",
    title: "No me encuentran en internet",
    description:
      "Una página clara con tus servicios, horarios y ubicación, alta en Google y botón directo a WhatsApp.",
    solution: "Página web para tu negocio",
    link: { href: "#planes", label: "Ver qué incluye" },
  },
];

function ProblemsSection() {
  return (
    <section id="problemas" className="bg-slate-50 px-5 py-20 text-slate-900 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="font-bold text-[#00A874]">Qué resolvemos</p>
          <h2 className="mt-3 text-3xl font-black md:text-5xl">
            ¿Qué te está pasando hoy?
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Elegí lo que más se parece a tu día a día. Nosotros nos ocupamos de la parte técnica.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <article
              key={problem.title}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#00D38E] hover:shadow-xl hover:shadow-[#00D38E]/10"
            >
              <span className="text-3xl" aria-hidden="true">{problem.icon}</span>
              <h3 className="mt-4 text-xl font-black text-slate-950">{problem.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">{problem.description}</p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Lo resolvemos con
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">{problem.solution}</p>
              </div>

              <a
                href={problem.link.href}
                className="mt-4 text-sm font-black text-[#00A874] hover:text-[#00D38E]"
              >
                {problem.link.label} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProblemsSection;
