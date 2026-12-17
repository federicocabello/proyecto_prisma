import { useState } from "react";
import { Link } from "react-router-dom";

import DemoNotice from "../components/DemoNotice";

const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

const menuItems = [
  { id: "panel", label: "Panel del taller" },
  { id: "ordenes", label: "Órdenes de trabajo" },
  { id: "presupuestos", label: "Presupuestos" },
  { id: "vehiculos", label: "Vehículos y clientes" },
  { id: "repuestos", label: "Repuestos" },
  { id: "caja", label: "Caja" },
];

const stages = [
  "Recibido",
  "Diagnóstico",
  "Esperando aprobación",
  "En reparación",
  "Listo para retirar",
  "Entregado",
];

const mechanics = ["Martín", "Diego", "Lucas"];

const initialVehicles = [
  { plate: "AE 412 KD", model: "Volkswagen Gol Trend 2017", owner: "Jorge Funes", phone: "11 5432 8811", km: 98400 },
  { plate: "AC 905 RT", model: "Toyota Hilux 2018", owner: "Transportes Ruiz", phone: "11 6120 4455", km: 187200 },
  { plate: "AF 233 MN", model: "Fiat Cronos 2021", owner: "Valeria Paz", phone: "11 4890 3302", km: 41500 },
  { plate: "OKB 118", model: "Renault Kangoo 2014", owner: "Panadería Don Luis", phone: "11 3377 9020", km: 212300 },
  { plate: "AD 771 PL", model: "Chevrolet Onix 2019", owner: "Ramiro Sosa", phone: "11 2208 6614", km: 76900 },
];

const initialHistory = [
  { plate: "AE 412 KD", date: "03/2026", work: "Embrague completo", amount: 385000 },
  { plate: "AE 412 KD", date: "09/2025", work: "Tren delantero: bujes y extremos", amount: 142000 },
  { plate: "AC 905 RT", date: "06/2026", work: "Inyectores y filtro de gasoil", amount: 510000 },
  { plate: "OKB 118", date: "08/2026", work: "Bomba de agua y correa", amount: 198000 },
];

const initialOrders = [
  {
    id: "OT-1042", plate: "AC 905 RT", issue: "Ruido en tren delantero al doblar", mechanic: "Martín",
    stage: "En reparación", promised: "Hoy 18:00", total: 264000, paid: false, notified: false,
    items: [
      { desc: "Homocinética lado izquierdo", qty: 1, price: 148000, type: "Repuesto" },
      { desc: "Mano de obra", qty: 1, price: 116000, type: "Mano de obra" },
    ],
  },
  {
    id: "OT-1043", plate: "AF 233 MN", issue: "Pierde líquido de frenos", mechanic: "Diego",
    stage: "Esperando aprobación", promised: "Mañana", total: 96500, paid: false, notified: false,
    items: [
      { desc: "Cilindro de rueda trasero", qty: 2, price: 21500, type: "Repuesto" },
      { desc: "Líquido de frenos DOT4", qty: 1, price: 9500, type: "Repuesto" },
      { desc: "Mano de obra y purgado", qty: 1, price: 44000, type: "Mano de obra" },
    ],
  },
  {
    id: "OT-1044", plate: "OKB 118", issue: "No arranca en frío", mechanic: "Lucas",
    stage: "Diagnóstico", promised: "Viernes", total: 0, paid: false, notified: false, items: [],
  },
  {
    id: "OT-1040", plate: "AD 771 PL", issue: "Cambio de pastillas y discos", mechanic: "Diego",
    stage: "Listo para retirar", promised: "Hoy", total: 187000, paid: false, notified: true,
    items: [
      { desc: "Kit discos + pastillas delanteras", qty: 1, price: 131000, type: "Repuesto" },
      { desc: "Mano de obra", qty: 1, price: 56000, type: "Mano de obra" },
    ],
  },
  {
    id: "OT-1038", plate: "AE 412 KD", issue: "Revisión de suspensión", mechanic: "Martín",
    stage: "Entregado", promised: "Ayer", total: 58000, paid: true, notified: true,
    items: [{ desc: "Mano de obra revisión", qty: 1, price: 58000, type: "Mano de obra" }],
  },
];

const initialParts = [
  { id: 1, name: "Pastillas de freno delanteras (Gol / Onix)", stock: 6, min: 4, price: 38000 },
  { id: 2, name: "Homocinética lado rueda", stock: 1, min: 2, price: 148000 },
  { id: 3, name: "Cilindro de rueda trasero", stock: 4, min: 2, price: 21500 },
  { id: 4, name: "Líquido de frenos DOT4 500 ml", stock: 9, min: 5, price: 9500 },
  { id: 5, name: "Correa de distribución (Kangoo 1.6)", stock: 0, min: 1, price: 74000 },
  { id: 6, name: "Bujía de encendido", stock: 16, min: 8, price: 7800 },
];

const stageColor = {
  Recibido: "bg-slate-100 text-slate-700",
  "Diagnóstico": "bg-sky-100 text-sky-800",
  "Esperando aprobación": "bg-amber-100 text-amber-800",
  "En reparación": "bg-violet-100 text-violet-800",
  "Listo para retirar": "bg-emerald-100 text-emerald-800",
  Entregado: "bg-slate-200 text-slate-600",
};

function orderTotal(items) {
  return items.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function TallerDemo() {
  const [activeSection, setActiveSection] = useState("panel");
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [orders, setOrders] = useState(initialOrders);
  const [parts, setParts] = useState(initialParts);
  const [history, setHistory] = useState(initialHistory);
  const [selectedOrder, setSelectedOrder] = useState("OT-1043");

  const vehicleOf = (plate) => vehicles.find((vehicle) => vehicle.plate === plate);

  const updateOrder = (id, changes) => {
    setOrders((current) => current.map((order) => (order.id === id ? { ...order, ...changes } : order)));
  };

  const deliverOrder = (order) => {
    updateOrder(order.id, { stage: "Entregado", paid: true });
    setHistory((current) => [
      { plate: order.plate, date: "Hoy", work: order.issue, amount: order.total },
      ...current,
    ]);
  };

  const openQuote = (id) => {
    setSelectedOrder(id);
    setActiveSection("presupuestos");
  };

  const shared = { orders, vehicleOf, updateOrder, deliverOrder, openQuote };

  return (
    <main className="min-h-screen bg-slate-100">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 overflow-y-auto border-r border-slate-200 bg-[#07111F] p-6 pb-36 text-white lg:block">
        <Link to="/" className="cursor-pointer block">
          <h1 className="text-2xl font-black">Proyecto Prisma</h1>
          <p className="mt-1 text-sm text-slate-400">Demo Taller Mecánico</p>
        </Link>

        <nav className="mt-8 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`cursor-pointer block w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeSection === item.id
                  ? "bg-[#00D38E] text-[#07111F]"
                  : "text-slate-300 hover:bg-white/10 hover:text-[#00D38E]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/10 p-4">
          <p className="text-sm font-bold text-[#00D38E]">Demo activa</p>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            Datos de ejemplo: autos en el taller, presupuestos, repuestos y caja.
          </p>
        </div>
      </aside>

      <section className="lg:ml-72">
        <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
          <MobileTop />
          <TallerHeader />
          <DemoNotice />

          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`cursor-pointer shrink-0 rounded-full px-4 py-2 text-sm font-bold ${
                  activeSection === item.id ? "bg-slate-950 text-white" : "bg-white text-slate-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <TallerStats orders={orders} parts={parts} />

          {activeSection === "panel" && (
            <>
              <div className="mt-8">
                <NewOrder vehicles={vehicles} setVehicles={setVehicles} orders={orders} setOrders={setOrders} />
              </div>
              <div className="mt-8">
                <OrdersBoard {...shared} />
              </div>
            </>
          )}

          {activeSection === "ordenes" && (
            <div className="mt-8">
              <OrdersBoard {...shared} full />
            </div>
          )}

          {activeSection === "presupuestos" && (
            <div className="mt-8">
              <QuoteBuilder
                orders={orders}
                parts={parts}
                setParts={setParts}
                vehicleOf={vehicleOf}
                updateOrder={updateOrder}
                selectedOrder={selectedOrder}
                setSelectedOrder={setSelectedOrder}
              />
            </div>
          )}

          {activeSection === "vehiculos" && (
            <div className="mt-8">
              <VehiclesList vehicles={vehicles} orders={orders} history={history} />
            </div>
          )}

          {activeSection === "repuestos" && (
            <div className="mt-8">
              <PartsList parts={parts} setParts={setParts} />
            </div>
          )}

          {activeSection === "caja" && (
            <div className="mt-8">
              <CashBox orders={orders} vehicleOf={vehicleOf} deliverOrder={deliverOrder} />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function MobileTop() {
  return (
    <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
      <div className="min-w-0">
        <h1 className="break-words text-xl font-black text-slate-950">Demo Taller Mecánico</h1>
        <p className="text-sm text-slate-500">Proyecto Prisma</p>
      </div>
      <Link to="/" className="cursor-pointer shrink-0 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white">
        Volver
      </Link>
    </div>
  );
}

function TallerHeader() {
  const whatsappMessage = encodeURIComponent(
    "Hola Federico, vi el demo del taller mecánico y quiero un sistema así para mi taller."
  );

  return (
    <header className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold text-[#00D38E]">Sistema demo</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 md:text-4xl">Taller Prisma</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Recibí el auto, armá el presupuesto, mandalo por WhatsApp y seguí cada orden de trabajo hasta que el cliente lo retira.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="cursor-pointer rounded-2xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">
            Volver a inicio
          </Link>
          <a
            href={`https://wa.me/5492604659499?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="cursor-pointer rounded-2xl bg-[#00D38E] px-5 py-3 text-sm font-bold text-[#07111F] shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-300"
          >
            Quiero este sistema
          </a>
        </div>
      </div>
    </header>
  );
}

function TallerStats({ orders, parts }) {
  const inShop = orders.filter((order) => order.stage !== "Entregado").length;
  const waiting = orders.filter((order) => order.stage === "Esperando aprobación").length;
  const ready = orders.filter((order) => order.stage === "Listo para retirar").length;
  const lowParts = parts.filter((part) => part.stock < part.min).length;

  const stats = [
    { label: "Autos en el taller", value: inShop, detail: `${orders.length} órdenes cargadas` },
    { label: "Presupuestos sin respuesta", value: waiting, detail: "Esperando OK del cliente" },
    { label: "Listos para retirar", value: ready, detail: "Avisar y cobrar" },
    { label: "Repuestos bajos", value: lowParts, detail: "Por debajo del mínimo" },
  ];

  return (
    <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
          <p className="mt-3 break-words text-3xl font-black text-slate-950">{stat.value}</p>
          <p className="mt-2 text-sm text-[#00D38E]">{stat.detail}</p>
        </article>
      ))}
    </section>
  );
}

const inputClass =
  "rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold outline-none focus:border-[#00D38E]";

function NewOrder({ vehicles, setVehicles, orders, setOrders }) {
  const [form, setForm] = useState({ plate: "", model: "", owner: "", phone: "", issue: "", mechanic: "Martín", promised: "Mañana" });
  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const known = vehicles.find((vehicle) => vehicle.plate === form.plate.trim().toUpperCase());

  const save = (event) => {
    event.preventDefault();
    const plate = form.plate.trim().toUpperCase();
    if (!plate || !form.issue.trim()) return;

    if (!known) {
      setVehicles((current) => [
        { plate, model: form.model || "Sin modelo", owner: form.owner || "Cliente nuevo", phone: form.phone || "Sin teléfono", km: 0 },
        ...current,
      ]);
    }

    const next = Math.max(...orders.map((order) => Number(order.id.split("-")[1]))) + 1;
    setOrders((current) => [
      { id: `OT-${next}`, plate, issue: form.issue.trim(), mechanic: form.mechanic, stage: "Recibido", promised: form.promised, total: 0, paid: false, notified: false, items: [] },
      ...current,
    ]);
    setForm({ plate: "", model: "", owner: "", phone: "", issue: "", mechanic: "Martín", promised: "Mañana" });
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-slate-950">Recibir un auto</h3>
        <p className="mt-1 text-sm text-slate-500">
          Escribí la patente: si el auto ya vino, el sistema trae el dueño y el historial. Probá con AE 412 KD.
        </p>
      </div>

      <form onSubmit={save} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-6">
        <input value={form.plate} onChange={(event) => updateForm("plate", event.target.value)} placeholder="Patente" className={`${inputClass} uppercase`} />
        {known ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm lg:col-span-3">
            <p className="font-black text-emerald-800">{known.model}</p>
            <p className="text-emerald-700">{known.owner} · {known.phone}</p>
          </div>
        ) : (
          <>
            <input value={form.model} onChange={(event) => updateForm("model", event.target.value)} placeholder="Marca y modelo" className={inputClass} />
            <input value={form.owner} onChange={(event) => updateForm("owner", event.target.value)} placeholder="Dueño" className={inputClass} />
            <input value={form.phone} onChange={(event) => updateForm("phone", event.target.value)} placeholder="WhatsApp" className={inputClass} />
          </>
        )}
        <select value={form.mechanic} onChange={(event) => updateForm("mechanic", event.target.value)} className={inputClass}>
          {mechanics.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select value={form.promised} onChange={(event) => updateForm("promised", event.target.value)} className={inputClass}>
          <option>Hoy</option>
          <option>Mañana</option>
          <option>Viernes</option>
          <option>Próxima semana</option>
        </select>
        <input value={form.issue} onChange={(event) => updateForm("issue", event.target.value)} placeholder="¿Qué le pasa al auto? (lo que cuenta el cliente)" className={`${inputClass} lg:col-span-4`} />
        <button className="cursor-pointer rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F] lg:col-span-2">
          Abrir orden de trabajo
        </button>
      </form>
    </section>
  );
}

function OrdersBoard({ orders, vehicleOf, updateOrder, openQuote, full = false }) {
  const visibleStages = full ? stages : stages.filter((stage) => stage !== "Entregado");

  const advance = (order) => {
    const index = stages.indexOf(order.stage);
    if (order.stage === "Diagnóstico") {
      openQuote(order.id);
      return;
    }
    if (index < stages.length - 2) updateOrder(order.id, { stage: stages[index + 1] });
  };

  const nextLabel = {
    Recibido: "Pasar a diagnóstico",
    "Diagnóstico": "Armar presupuesto",
    "Esperando aprobación": "Ver presupuesto",
    "En reparación": "Marcar listo",
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-slate-950">Órdenes de trabajo</h3>
        <p className="mt-1 text-sm text-slate-500">Cada auto en su etapa. Todo el equipo ve lo mismo.</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {visibleStages.map((stage) => {
          const list = orders.filter((order) => order.stage === stage);
          return (
            <div key={stage} className="w-72 shrink-0 rounded-2xl bg-slate-50 p-3">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-black text-slate-700">{stage}</p>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-500">{list.length}</span>
              </div>
              <div className="space-y-3">
                {list.length === 0 && <p className="rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-400">Sin autos acá.</p>}
                {list.map((order) => {
                  const vehicle = vehicleOf(order.plate);
                  return (
                    <article key={order.id} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-md border-2 border-slate-900 px-1.5 font-mono text-xs font-black tracking-wider text-slate-900">{order.plate}</span>
                        <span className="text-xs font-bold text-slate-400">{order.id}</span>
                      </div>
                      <p className="mt-2 text-sm font-bold text-slate-900">{vehicle?.model}</p>
                      <p className="mt-1 text-sm leading-5 text-slate-600">{order.issue}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        <span className="rounded-full bg-slate-100 px-2 py-1 font-bold text-slate-600">🔧 {order.mechanic}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-1 font-bold text-slate-600">⏱ {order.promised}</span>
                        {order.total > 0 && <span className="rounded-full bg-emerald-50 px-2 py-1 font-bold text-emerald-700">{currency.format(order.total)}</span>}
                      </div>
                      {nextLabel[order.stage] && (
                        <button
                          type="button"
                          onClick={() => (order.stage === "Esperando aprobación" ? openQuote(order.id) : advance(order))}
                          className="cursor-pointer mt-3 w-full rounded-lg bg-slate-950 px-3 py-2 text-xs font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F]"
                        >
                          {nextLabel[order.stage]}
                        </button>
                      )}
                      {order.stage === "Listo para retirar" && (
                        <p className={`mt-3 rounded-lg px-3 py-2 text-xs font-bold ${order.notified ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
                          {order.notified ? "✓ Cliente avisado. Cobrar en Caja." : "Falta avisar al cliente (en Caja)."}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function QuoteBuilder({ orders, parts, setParts, vehicleOf, updateOrder, selectedOrder, setSelectedOrder }) {
  const editable = orders.filter((order) => ["Recibido", "Diagnóstico", "Esperando aprobación"].includes(order.stage));
  const order = editable.find((item) => item.id === selectedOrder) ?? editable[0];
  const [line, setLine] = useState({ partId: "", desc: "", qty: 1, price: "" });
  const [sent, setSent] = useState(null);

  if (!order) {
    return (
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-slate-600">No hay autos esperando presupuesto. Recibí uno desde el panel.</p>
      </section>
    );
  }

  const vehicle = vehicleOf(order.plate);

  const setItems = (items) => updateOrder(order.id, { items, total: orderTotal(items) });

  const addLine = (event) => {
    event.preventDefault();
    const part = parts.find((item) => String(item.id) === line.partId);
    const desc = part ? part.name : line.desc.trim();
    const price = part ? part.price : Number(line.price || 0);
    if (!desc || !price) return;
    setItems([...order.items, { desc, qty: Number(line.qty || 1), price, type: part ? "Repuesto" : "Mano de obra" }]);
    setLine({ partId: "", desc: "", qty: 1, price: "" });
  };

  const message = `Hola ${vehicle?.owner}, te paso el presupuesto del ${vehicle?.model} (${order.plate}):\n${order.items
    .map((item) => `• ${item.desc}${item.qty > 1 ? ` x${item.qty}` : ""}: ${currency.format(item.qty * item.price)}`)
    .join("\n")}\nTotal: ${currency.format(order.total)}\n¿Lo hacemos? Respondé SÍ y arrancamos.`;

  const send = () => {
    updateOrder(order.id, { stage: "Esperando aprobación" });
    setSent(order.id);
  };

  const approve = () => {
    order.items
      .filter((item) => item.type === "Repuesto")
      .forEach((item) => {
        setParts((current) => current.map((part) => (part.name === item.desc ? { ...part, stock: Math.max(0, part.stock - item.qty) } : part)));
      });
    updateOrder(order.id, { stage: "En reparación" });
    setSent(null);
  };

  return (
    <section className="grid gap-6 xl:grid-cols-5">
      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6 xl:col-span-3">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-black text-slate-950">Presupuesto</h3>
            <p className="mt-1 text-sm text-slate-500">Sumá repuestos del stock o mano de obra. El total se calcula solo.</p>
          </div>
          <select value={order.id} onChange={(event) => { setSelectedOrder(event.target.value); setSent(null); }} className={inputClass}>
            {editable.map((item) => (
              <option key={item.id} value={item.id}>{item.id} · {item.plate}</option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border-2 border-slate-900 bg-white px-2 font-mono text-sm font-black tracking-wider">{order.plate}</span>
            <p className="font-bold text-slate-900">{vehicle?.model}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${stageColor[order.stage]}`}>{order.stage}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">Motivo: {order.issue}</p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Detalle</th>
                <th className="py-2">Tipo</th>
                <th className="py-2 text-right">Cant.</th>
                <th className="py-2 text-right">Subtotal</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={`${item.desc}-${index}`} className="border-b border-slate-100">
                  <td className="py-2 font-semibold text-slate-900">{item.desc}</td>
                  <td className="py-2 text-slate-500">{item.type}</td>
                  <td className="py-2 text-right">{item.qty}</td>
                  <td className="py-2 text-right font-bold">{currency.format(item.qty * item.price)}</td>
                  <td className="py-2 text-right">
                    <button type="button" onClick={() => setItems(order.items.filter((_, i) => i !== index))} className="cursor-pointer text-xs font-bold text-slate-400 hover:text-red-600">
                      Quitar
                    </button>
                  </td>
                </tr>
              ))}
              {order.items.length === 0 && (
                <tr><td colSpan={5} className="py-4 text-slate-400">Todavía no hay nada cargado.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <form onSubmit={addLine} className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-6">
          <select value={line.partId} onChange={(event) => setLine((current) => ({ ...current, partId: event.target.value }))} className={`${inputClass} md:col-span-3`}>
            <option value="">Mano de obra u otro (escribir)</option>
            {parts.map((part) => (
              <option key={part.id} value={part.id}>{part.name} · {currency.format(part.price)} · stock {part.stock}</option>
            ))}
          </select>
          {line.partId ? (
            <div className="md:col-span-2" />
          ) : (
            <>
              <input value={line.desc} onChange={(event) => setLine((current) => ({ ...current, desc: event.target.value }))} placeholder="Ej: Mano de obra" className={inputClass} />
              <input type="number" min="0" value={line.price} onChange={(event) => setLine((current) => ({ ...current, price: event.target.value }))} placeholder="Precio" className={inputClass} />
            </>
          )}
          <input type="number" min="1" value={line.qty} onChange={(event) => setLine((current) => ({ ...current, qty: event.target.value }))} className={inputClass} />
          <button className="cursor-pointer rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F] md:col-span-6 md:w-fit">
            Agregar al presupuesto
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#07111F] p-5 text-white">
          <p className="font-bold">Total</p>
          <p className="text-3xl font-black text-[#00D38E]">{currency.format(order.total)}</p>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6 xl:col-span-2">
        <h3 className="text-xl font-black text-slate-950">Mensaje para el cliente</h3>
        <p className="mt-1 text-sm text-slate-500">Se arma solo con el presupuesto. En el sistema real sale por WhatsApp con un toque.</p>

        <div className="mt-4 rounded-2xl bg-[#e7f8ef] p-4">
          <div className="rounded-2xl rounded-tr-sm bg-[#d4f5df] p-3 text-sm leading-6 text-slate-800 shadow-sm">
            {order.items.length ? message.split("\n").map((row, index) => <p key={index}>{row}</p>) : <p className="text-slate-500">Cargá al menos un ítem para ver el mensaje.</p>}
          </div>
          {sent === order.id && (
            <div className="mt-3 ml-auto w-fit rounded-2xl rounded-tl-sm bg-white p-3 text-sm text-slate-800 shadow-sm">
              Dale, hacelo nomás 👍
            </div>
          )}
        </div>

        <div className="mt-4 grid gap-3">
          <button
            type="button"
            disabled={!order.items.length}
            onClick={send}
            className="cursor-pointer rounded-2xl bg-[#00D38E] px-5 py-3 text-sm font-bold text-[#07111F] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Enviar presupuesto (simulado)
          </button>
          {order.stage === "Esperando aprobación" && (
            <button type="button" onClick={approve} className="cursor-pointer rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">
              El cliente aprobó: pasar a reparación
            </button>
          )}
          <p className="text-xs leading-5 text-slate-500">
            Al aprobar, los repuestos del presupuesto se descuentan del stock.
          </p>
        </div>
      </div>
    </section>
  );
}

function VehiclesList({ vehicles, orders, history }) {
  const [query, setQuery] = useState("");
  const filtered = vehicles.filter((vehicle) =>
    `${vehicle.plate} ${vehicle.model} ${vehicle.owner}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-2xl font-black text-slate-950">Vehículos y clientes</h3>
          <p className="mt-1 text-sm text-slate-500">Buscá por patente, modelo o dueño y mirá todo lo que se le hizo.</p>
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar patente o cliente" className={`${inputClass} sm:w-72`} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((vehicle) => {
          const past = history.filter((item) => item.plate === vehicle.plate);
          const open = orders.filter((order) => order.plate === vehicle.plate && order.stage !== "Entregado");
          return (
            <article key={vehicle.plate} className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="rounded-md border-2 border-slate-900 px-2 font-mono text-sm font-black tracking-wider">{vehicle.plate}</span>
                  <p className="mt-2 font-black text-slate-950">{vehicle.model}</p>
                  <p className="text-sm text-slate-500">{vehicle.owner} · {vehicle.phone}</p>
                </div>
                <p className="shrink-0 text-right text-xs font-bold text-slate-500">{vehicle.km ? `${vehicle.km.toLocaleString("es-AR")} km` : "km sin cargar"}</p>
              </div>
              {open.length > 0 && (
                <p className="mt-3 rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800">
                  En el taller: {open.map((order) => `${order.id} (${order.stage})`).join(", ")}
                </p>
              )}
              <div className="mt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Historial</p>
                {past.length === 0 && <p className="mt-1 text-sm text-slate-400">Primera vez en el taller.</p>}
                <ul className="mt-1 space-y-1">
                  {past.map((item, index) => (
                    <li key={index} className="flex justify-between gap-3 text-sm">
                      <span className="text-slate-700"><b>{item.date}</b> · {item.work}</span>
                      <span className="shrink-0 font-bold text-slate-900">{currency.format(item.amount)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function PartsList({ parts, setParts }) {
  const [ordered, setOrdered] = useState([]);

  const restock = (id) => {
    setParts((current) => current.map((part) => (part.id === id ? { ...part, stock: part.stock + part.min * 2 } : part)));
    setOrdered((current) => current.filter((item) => item !== id));
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-slate-950">Repuestos en stock</h3>
        <p className="mt-1 text-sm text-slate-500">Se descuentan solos cuando el cliente aprueba un presupuesto.</p>
      </div>
      <div className="grid gap-3">
        {parts.map((part) => {
          const low = part.stock < part.min;
          const isOrdered = ordered.includes(part.id);
          return (
            <article key={part.id} className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${low ? "border-amber-200 bg-amber-50" : "border-slate-200"}`}>
              <div>
                <p className="font-bold text-slate-950">{part.name}</p>
                <p className="text-sm text-slate-500">{currency.format(part.price)} · mínimo {part.min}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className={`text-2xl font-black ${low ? "text-amber-700" : "text-slate-950"}`}>{part.stock}</p>
                {low && !isOrdered && (
                  <button type="button" onClick={() => setOrdered((current) => [...current, part.id])} className="cursor-pointer rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F]">
                    Pedir al proveedor
                  </button>
                )}
                {isOrdered && (
                  <button type="button" onClick={() => restock(part.id)} className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-white">
                    Pedido · marcar recibido
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CashBox({ orders, vehicleOf, deliverOrder }) {
  const [notifiedNow, setNotifiedNow] = useState([]);
  const ready = orders.filter((order) => order.stage === "Listo para retirar");
  const delivered = orders.filter((order) => order.stage === "Entregado");
  const collected = delivered.filter((order) => order.paid).reduce((sum, order) => sum + order.total, 0);
  const toCollect = ready.reduce((sum, order) => sum + order.total, 0);
  const pendingApproval = orders.filter((order) => order.stage === "Esperando aprobación").reduce((sum, order) => sum + order.total, 0);

  return (
    <section className="grid gap-6 xl:grid-cols-3">
      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6 xl:col-span-2">
        <h3 className="text-2xl font-black text-slate-950">Listos para retirar</h3>
        <p className="mt-1 text-sm text-slate-500">Avisale al cliente y cobrá cuando lo retira.</p>
        <div className="mt-5 grid gap-3">
          {ready.length === 0 && <p className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm text-slate-400">No hay autos listos ahora.</p>}
          {ready.map((order) => {
            const vehicle = vehicleOf(order.plate);
            const notified = order.notified || notifiedNow.includes(order.id);
            return (
              <article key={order.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-black text-slate-950">{order.plate} · {vehicle?.model}</p>
                    <p className="text-sm text-slate-500">{vehicle?.owner} · {order.issue}</p>
                  </div>
                  <p className="text-2xl font-black text-slate-950">{currency.format(order.total)}</p>
                </div>
                {notified ? (
                  <p className="mt-3 rounded-lg bg-[#d4f5df] px-3 py-2 text-sm text-slate-800">
                    “Hola {vehicle?.owner}, tu {vehicle?.model} ya está listo. Podés pasar a retirarlo. Total: {currency.format(order.total)}.”
                  </p>
                ) : null}
                <div className="mt-3 flex flex-wrap gap-2">
                  {!notified && (
                    <button type="button" onClick={() => setNotifiedNow((current) => [...current, order.id])} className="cursor-pointer rounded-xl bg-[#00D38E] px-4 py-2 text-sm font-bold text-[#07111F] hover:bg-emerald-300">
                      Avisar por WhatsApp (simulado)
                    </button>
                  )}
                  <button type="button" onClick={() => deliverOrder(order)} className="cursor-pointer rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800">
                    Cobrado y entregado
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <InfoCard label="Cobrado" value={currency.format(collected)} detail={`${delivered.length} autos entregados`} />
        <InfoCard label="Para cobrar al retirar" value={currency.format(toCollect)} detail={`${ready.length} autos listos`} />
        <InfoCard label="Presupuestos sin respuesta" value={currency.format(pendingApproval)} detail="Plata que espera un sí del cliente" />
      </div>
    </section>
  );
}

function InfoCard({ label, value, detail }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 break-words text-3xl font-black text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-[#00D38E]">{detail}</p>
    </article>
  );
}

export default TallerDemo;
