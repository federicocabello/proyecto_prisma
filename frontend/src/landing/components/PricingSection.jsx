const plans = [
  {
    name: "Asistente o microapp",
    price: "Desde $49.000",
    period: "/ mes",
    description:
      "Para empezar resolviendo una sola cosa: responder consultas, tomar turnos, recibir pedidos o armar presupuestos.",
    badge: "Para empezar",
    featured: false,
    features: [
      "Agente que responde consultas y toma datos",
      "O una microapp: turnos, catálogo con pedidos o presupuestos",
      "Respuestas y diseño adaptados al negocio",
      "Derivación a una persona cuando sea necesario",
      "Configuración inicial incluida",
      "Atención personalizada mensual",
    ],
  },
  {
    name: "Página web",
    price: "$99.000",
    period: "/ mes",
    description:
      "Una página clara y profesional, con un asistente IA que responde las consultas de tus clientes.",
    badge: "Tu negocio en internet",
    regalo: "Creamos o actualizamos tu perfil de negocio en Google Maps",
    featured: false,
    features: [
      "Asistente IA incluido para responder consultas",
      "Dominio o subdominio incluido",
      "Hosting y configuración inicial",
      "Diseño adaptado a tu negocio",
      "Secciones para servicios, horarios y ubicación",
      "Alta del negocio en Google",
      "Botón directo a WhatsApp o redes",
      "Mantenimiento mensual incluido",
    ],
  },
  {
    name: "Sistema completo",
    price: "$149.000",
    period: "/ mes",
    description:
      "El sistema de tu negocio con agentes automatizados para administrar todo y atender consultas en un solo lugar.",
    badge: "Completo",
    regalo: "Creamos o actualizamos tu perfil de negocio en Google Maps",
    featured: true,
    features: [
      "Sistema web personalizado para tu rubro",
      "Panel administrativo privado",
      "Hosting, base de datos y acceso",
      "Agentes automatizados para WhatsApp o canales digitales",
      "Integración entre consultas y sistema",
      "Soporte y mantenimiento prioritario",
      "Atención personalizada mensual",
    ],
  },
];

function PricingSection() {
  return (
    <section id="planes" className="bg-white px-5 py-20 text-slate-900 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="font-bold text-[#00D38E]">
            Planes de desarrollo
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-5xl">
            Elegí qué herramienta querés sumar a tu negocio.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Desarrollamos agentes, microapps, páginas web y sistemas completos,
            con configuración, soporte y mantenimiento incluidos.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#00D38E]/30 bg-[#00D38E]/10 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-600">
                Prueba gratis
              </p>

              <h3 className="mt-2 text-2xl font-black text-slate-950">
                Probá una versión funcional antes de contratar
              </h3>

              <p className="mt-2 max-w-3xl leading-7 text-slate-600">
                Vemos tu caso, preparamos una demo y te mostramos cómo podría
                funcionar en tu negocio.
              </p>
            </div>

            <a
              href="#contacto"
              className="rounded-2xl bg-[#00D38E] px-6 py-3 text-center font-black text-[#07111F] hover:bg-emerald-300"
            >
              Solicitar prueba
            </a>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex h-full flex-col rounded-3xl border p-6 transition hover:-translate-y-2 ${plan.featured
                  ? "border-2 border-[#00D38E] bg-[#07111F] text-white shadow-2xl shadow-[#00D38E]/30 ring-4 ring-[#00D38E]/15 lg:-my-4 lg:py-10"
                  : "border-slate-200 bg-slate-50 text-slate-950 hover:border-[#00D38E]/60"
                }`}
            >
              {plan.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#00D38E] px-5 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#07111F] shadow-lg shadow-[#00D38E]/40">
                  ⭐ Recomendado
                </span>
              )}

              <span
                className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-black ${plan.featured
                    ? "bg-[#00D38E] text-[#07111F]"
                    : "bg-[#00D38E]/15 text-emerald-700"
                  }`}
              >
                {plan.badge}
              </span>

              <h3 className="mt-5 text-2xl font-black">
                {plan.name}
              </h3>

              <p
                className={`mt-3 min-h-18 text-sm leading-6 ${plan.featured ? "text-slate-300" : "text-slate-600"
                  }`}
              >
                {plan.description}
              </p>

              <div className="mt-6 flex items-end gap-1">
                <p className="text-4xl font-black">
                  {plan.price}
                </p>

                <p
                  className={`pb-1 text-sm font-semibold ${plan.featured ? "text-slate-400" : "text-slate-500"
                    }`}
                >
                  {plan.period}
                </p>
              </div>

              <div
                className={`mt-6 h-px ${plan.featured ? "bg-white/10" : "bg-slate-200"
                  }`}
              />

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00D38E] text-xs font-black text-[#07111F]">
                      ✓
                    </span>

                    <span
                      className={plan.featured ? "text-slate-200" : "text-slate-700"}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {plan.regalo && (
                <div
                  className={`mt-5 flex gap-3 rounded-2xl border p-3 text-sm leading-6 ${plan.featured
                    ? "border-amber-300/30 bg-amber-400/10 text-amber-100"
                    : "border-amber-300 bg-amber-50 text-amber-900"
                    }`}
                >
                  <span className="text-lg leading-6" aria-hidden="true">🎁</span>
                  <p>
                    <span className="font-black">De regalo: </span>
                    {plan.regalo}
                  </p>
                </div>
              )}

              <div className="mt-auto pt-7">
                <a
                  href="#contacto"
                  className={`block rounded-2xl px-5 py-3 text-center text-sm font-black transition ${plan.featured
                      ? "bg-[#00D38E] text-[#07111F] hover:bg-emerald-300"
                      : "bg-slate-950 text-white hover:bg-[#00D38E] hover:text-[#07111F]"
                    }`}
                >
                  Consultar este plan
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <div className="max-w-3xl">
            <p className="font-bold text-[#00D38E]">
              Adicionales disponibles
            </p>

            <h3 className="mt-3 text-2xl font-black text-slate-950 md:text-3xl">
              Funciones extra para sistemas más completos.
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              Algunos negocios necesitan funciones especiales según su público, zona o
              forma de trabajo. Estos adicionales se cotizan según el alcance del
              proyecto.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-2xl">🌎</p>
              <h4 className="mt-3 font-black text-slate-950">
                Sistema multiidioma
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Ideal para negocios que atienden clientes en español, inglés u otros
                idiomas.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-2xl">🌗</p>
              <h4 className="mt-3 font-black text-slate-950">
                Tema claro / oscuro
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Permite que el usuario cambie la apariencia del sistema según su
                preferencia.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-2xl">⚙️</p>
              <h4 className="mt-3 font-black text-slate-950">
                Módulos personalizados
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Lector de códigos de barra, generación de facturas, PDFs,
                reportes, integraciones o funciones propias del negocio.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <p className="text-2xl">📱</p>
              <h4 className="mt-3 font-black text-slate-950">
                Manejo de redes sociales
              </h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Nos encargamos de tus redes como community manager: publicaciones,
                reels, historias y respuesta a los mensajes de tus clientes.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default PricingSection;
