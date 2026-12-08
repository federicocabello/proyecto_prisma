const steps = [
  {
    title: "Vemos tu caso",
    description:
      "Charlamos sobre cómo vendés, cómo atendés y dónde se te va el tiempo. Con eso te decimos qué herramienta te conviene, aunque sea la más simple.",
    tag: "Diagnóstico sin costo",
  },
  {
    title: "Lo armamos y lo probás",
    description:
      "Preparamos una versión funcionando con tu rubro. La usás, nos decís qué cambiar y la dejamos lista, con todo configurado.",
    tag: "Probás antes de contratar",
  },
  {
    title: "Te acompañamos cada mes",
    description:
      "Mantenimiento, soporte y una mirada a tus números: qué se vende, qué consultas entran y qué conviene mejorar.",
    tag: "Asesoría comercial incluida",
  },
];

function HowWeWorkSection() {
  return (
    <section id="como" className="bg-[#07111F] px-5 py-20 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="font-bold text-[#00D38E]">Cómo trabajamos</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
            No te vendemos un programa. <span className="text-[#00D38E]">Te acompañamos.</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            La asesoría comercial está en todo el proceso: antes, para elegir bien, y después, para que la herramienta te deje más plata.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:border-[#00D38E]/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00D38E] text-xl font-black text-[#07111F]">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-black text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{step.description}</p>
              <p className="mt-5 text-sm font-bold text-[#00D38E]">{step.tag}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowWeWorkSection;
