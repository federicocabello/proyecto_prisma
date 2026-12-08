// Las respuestas marcadas con pending: true todavía no están definidas por Federico.
// Antes de publicar esta versión hay que completarlas o sacar esas preguntas.
const faqs = [
  {
    q: "¿Necesito saber de computación?",
    a: "No. Lo dejamos configurado y te mostramos cómo usarlo. Si algo no sale, nos escribís.",
  },
  {
    q: "¿Funciona en el celular?",
    a: "Sí. Todo funciona desde el navegador, en el celular o en la computadora, sin instalar nada.",
  },
  {
    q: "¿Puedo probarlo antes de pagar?",
    a: "Sí. Vemos tu caso, preparamos una versión con tu rubro y la probás antes de contratar.",
  },
  {
    q: "¿Cuánto tarda en estar listo?",
    a: "A definir: plazos aproximados para cada plan.",
    pending: true,
  },
  {
    q: "¿Puedo dar de baja cuando quiera?",
    a: "A definir: permanencia mínima, aviso previo y qué pasa con los datos.",
    pending: true,
  },
  {
    q: "¿Qué pasa con la información de mi negocio?",
    a: "A definir: de quién son los datos, copias de seguridad y si se pueden exportar.",
    pending: true,
  },
];

function FaqSection() {
  return (
    <section id="preguntas" className="bg-slate-50 px-5 py-20 text-slate-900 md:px-6 md:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="font-bold text-[#00A874]">Preguntas frecuentes</p>
        <h2 className="mt-3 text-3xl font-black md:text-5xl">Lo que nos suelen preguntar.</h2>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.q}
              open={index === 0}
              className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 open:border-[#00D38E]/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-slate-950">
                {faq.q}
                <span className="text-xl text-[#00A874] transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className={`mt-3 leading-7 ${faq.pending ? "rounded-lg bg-amber-100 px-3 py-2 font-semibold text-amber-800" : "text-slate-600"}`}>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
