const plans = [
  {
    stage: "Para empezar",
    name: "Una solución puntual",
    description: "Para resolver una sola cosa: turnos, pedidos o consultas.",
    price: "Desde $49.000",
    period: "/ mes",
    featured: false,
    features: [
      "Asistente de WhatsApp que responde y toma datos",
      "O una microapp: turnero, catálogo con pedido o presupuestador",
      "Configuración inicial incluida",
      "Atención personalizada mensual",
    ],
    pending: "Precio de las microapps a definir",
    cta: "Consultar",
  },
  {
    stage: "Más solicitado",
    name: "Ordenar el negocio",
    description: "El sistema de tu rubro para manejar todo en un solo lugar.",
    price: "$99.000",
    period: "/ mes",
    featured: true,
    features: [
      "Sistema web adaptado a tu negocio",
      "Clientes, turnos, ventas, stock y reportes",
      "Panel privado, hosting y base de datos",
      "Soporte y mantenimiento",
      "Atención personalizada mensual",
    ],
    cta: "Quiero este plan",
  },
  {
    stage: "Completo",
    name: "Ordenar y atender",
    description: "El sistema más el asistente que responde y carga las consultas.",
    price: "$139.000",
    period: "/ mes",
    featured: false,
    features: [
      "Todo lo de \"Ordenar el negocio\"",
      "Asistente para WhatsApp o canales digitales",
      "Consultas conectadas con el sistema",
      "Soporte prioritario",
    ],
    cta: "Consultar",
  },
  {
    stage: "A medida",
    name: "Prisma Pro",
    description: "Para negocios más grandes o con necesidades especiales.",
    price: "A medida",
    period: "",
    featured: false,
    features: [
      "Módulos e integraciones especiales",
      "Varios usuarios y permisos",
      "Automatizaciones avanzadas",
      "Marketing, métricas y reportes",
    ],
    cta: "Hablemos",
  },
];

const extras = [
  { icon: "🌐", title: "Página web", text: "Dominio, hosting, alta en Google, botón a WhatsApp y mantenimiento. Sola: $89.000 / mes." },
  { icon: "🌎", title: "Multiidioma", text: "Para negocios que atienden en español, inglés u otros idiomas." },
  { icon: "🌗", title: "Tema claro / oscuro", text: "Que cada usuario elija cómo ver el sistema." },
  { icon: "⚙️", title: "Módulos especiales", text: "Lector de código de barras, facturas, PDFs, reportes e integraciones." },
];

const whatsapp = (plan) =>
  `https://wa.me/5492604659499?text=${encodeURIComponent(`Hola Federico, quiero consultar por el plan "${plan}" de Proyecto Prisma.`)}`;

function PricingSection() {
  return (
    <section id="planes" className="bg-[#07111F] px-5 py-20 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="font-bold text-[#00D38E]">Planes</p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-5xl">
            Empezá por lo que más te urge.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            Todos incluyen configuración, soporte y atención personalizada. Si después necesitás más, pasás al siguiente sin empezar de cero.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-3xl border p-6 transition hover:-translate-y-1 ${plan.featured
                ? "border-[#00D38E] bg-white text-slate-950 shadow-2xl shadow-[#00D38E]/10"
                : "border-white/10 bg-white/5 text-white hover:border-[#00D38E]/40"
                }`}
            >
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-black ${plan.featured ? "bg-[#00D38E] text-[#07111F]" : "bg-[#00D38E]/10 text-[#00D38E]"}`}>
                {plan.stage}
              </span>
              <h3 className="mt-4 text-2xl font-black">{plan.name}</h3>
              <p className={`mt-2 text-sm leading-6 ${plan.featured ? "text-slate-600" : "text-slate-400"}`}>
                {plan.description}
              </p>

              <p className="mt-6 text-3xl font-black">
                {plan.price}{" "}
                <span className={`text-sm font-semibold ${plan.featured ? "text-slate-500" : "text-slate-400"}`}>{plan.period}</span>
              </p>

              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="font-black text-[#00D38E]">✓</span>
                    <span className={plan.featured ? "text-slate-700" : "text-slate-300"}>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.pending && (
                <p className="mt-4 rounded-lg bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800">
                  {plan.pending}
                </p>
              )}

              <a
                href={whatsapp(plan.name)}
                target="_blank"
                rel="noreferrer"
                className={`mt-6 block rounded-2xl px-5 py-3 text-center text-sm font-black transition ${plan.featured
                  ? "bg-slate-950 text-white hover:bg-[#00D38E] hover:text-[#07111F]"
                  : "bg-[#00D38E] text-[#07111F] hover:bg-emerald-300"
                  }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>

        <div id="webs" className="mt-10 rounded-3xl border border-dashed border-[#00D38E]/40 p-6 md:p-8">
          <p className="font-bold text-[#00D38E]">Sumale a cualquier plan</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((extra) => (
              <div key={extra.title}>
                <p className="text-2xl" aria-hidden="true">{extra.icon}</p>
                <h3 className="mt-2 font-black text-white">{extra.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">{extra.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
