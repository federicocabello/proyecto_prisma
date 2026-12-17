// Título, descripción y vista previa de cada página.
// Lo usan dos lugares:
// - vite.config.js, al compilar: genera dist/demo/<rubro>.html con estos datos ya escritos,
//   para que Google y las vistas previas de WhatsApp/Instagram los lean sin ejecutar JavaScript.
// - SeoRuta (App.jsx), al navegar dentro de la web: cambia el título de la pestaña.

export const SITIO = "https://proyectoprisma.com.ar";
export const IMAGEN = `${SITIO}/logo_prisma_soluciones.jpg`;

export const SEO = {
  "/": {
    title: "Proyecto Prisma • Soluciones para negocios",
    description:
      "Desarrollo de sistemas, páginas web, aplicaciones y agentes automatizados, más asesoría comercial y marketing para negocios. 100% online.",
    ogTitle: "Proyecto Prisma",
    ogDescription:
      "Sistemas, páginas web, aplicaciones y agentes automatizados para tu negocio. Asesoría comercial y marketing. 100% online.",
  },
  "/demo/ferreteria": {
    title: "Sistema para ferretería: stock, ventas y presupuestos | Proyecto Prisma",
    description:
      "Probá la demo: buscá productos, vendé en el mostrador, controlá el stock, armá presupuestos y llevá proveedores y caja. Sistema online para ferreterías.",
  },
  "/demo/pintureria": {
    title: "Sistema para pinturería: mezclas, presupuestos y stock | Proyecto Prisma",
    description:
      "Probá la demo: colores y mezclas, presupuestos, ventas, productos faltantes y proveedores. Sistema online para pinturerías.",
  },
  "/demo/kiosco": {
    title: "Sistema para kiosco con código de barras y caja | Proyecto Prisma",
    description:
      "Probá la demo: venta rápida con lector de código de barras, control de caja, stock, fiados y proveedores. Sistema online para kioscos.",
  },
  "/demo/barberia": {
    title: "Sistema de turnos y clientes para barbería | Proyecto Prisma",
    description:
      "Probá la demo: agenda de turnos, clientes, servicios, barberos e ingresos del día. Sistema online para barberías.",
  },
  "/demo/clinica": {
    title: "Sistema para consultorios: agenda y pacientes | Proyecto Prisma",
    description:
      "Probá la demo: agenda médica, fichas de pacientes, citas, documentos pendientes, pagos y reportes. Sistema online para consultorios y clínicas.",
  },
  "/demo/turnos": {
    title: "Turnos online para peluquería, estética y barbería | Proyecto Prisma",
    description:
      "Probá la demo: tus clientes reservan solos desde el celular y vos ves la agenda al instante. Microapp de turnos para peluquerías, estética y barberías.",
  },
  "/demo/rentas": {
    title: "Sistema para administrar alquileres e inquilinos | Proyecto Prisma",
    description:
      "Probá la demo: propiedades, inquilinos, contratos, cobros mensuales, depósitos y mantenimientos en un solo lugar. Sistema online para alquileres.",
  },
  "/demo/taller": {
    title: "Sistema para taller mecánico: presupuestos y órdenes | Proyecto Prisma",
    description:
      "Probá la demo: recibí el auto por patente, armá el presupuesto, mandalo por WhatsApp y seguí cada orden de trabajo hasta la entrega.",
  },
  "/demo/rotiseria": {
    title: "Sistema para rotisería: pedidos sin comisión de apps | Proyecto Prisma",
    description:
      "Probá la demo: tus clientes piden desde tu propio catálogo, sin comisión de apps. Pedidos en cocina y reparto, menú del día, viandas y caja.",
  },
};

export function datosSeo(ruta) {
  const base = SEO[ruta] ?? SEO["/"];
  const url = `${SITIO}${ruta === "/" || !SEO[ruta] ? "/" : ruta}`;
  return {
    title: base.title,
    description: base.description,
    ogTitle: base.ogTitle ?? base.title.replace(/ \| Proyecto Prisma$/, ""),
    ogDescription: base.ogDescription ?? base.description,
    url,
  };
}
