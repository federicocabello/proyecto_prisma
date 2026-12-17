import { useState } from "react";
import { Link } from "react-router-dom";

import DemoNotice from "../components/DemoNotice";

const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

const APP_COMMISSION = 0.28;

const menuItems = [
  { id: "pedidos", label: "Pedidos" },
  { id: "cliente", label: "Lo que ve el cliente" },
  { id: "menu", label: "Menú del día" },
  { id: "viandas", label: "Viandas semanales" },
  { id: "caja", label: "Caja" },
];

const stages = ["Nuevo", "En cocina", "Listo", "En camino", "Entregado"];

const initialDishes = [
  { id: 1, name: "Pollo al spiedo entero", category: "Principales", price: 16500, available: true },
  { id: 2, name: "Medio pollo con papas", category: "Principales", price: 11800, available: true },
  { id: 3, name: "Milanesa napolitana con puré", category: "Principales", price: 10900, available: true },
  { id: 4, name: "Tarta de jamón y queso", category: "Principales", price: 8200, available: true },
  { id: 5, name: "Canelones de verdura (porción)", category: "Principales", price: 9400, available: false },
  { id: 6, name: "Empanadas de carne (docena)", category: "Empanadas", price: 15600, available: true },
  { id: 7, name: "Empanadas de jamón y queso (docena)", category: "Empanadas", price: 14800, available: true },
  { id: 8, name: "Papas fritas", category: "Guarniciones", price: 4900, available: true },
  { id: 9, name: "Ensalada mixta", category: "Guarniciones", price: 3800, available: true },
  { id: 10, name: "Flan casero con dulce de leche", category: "Postres", price: 3500, available: true },
];

const initialOrders = [
  { id: 231, customer: "Marcela G.", phone: "11 4021 7781", mode: "Envío", address: "Belgrano 1450", time: "12:30", payment: "Transferencia", channel: "Catálogo propio", stage: "En cocina", items: [{ id: 1, qty: 1 }, { id: 8, qty: 1 }] },
  { id: 232, customer: "Oficina Contable Ríos", phone: "11 5530 2219", mode: "Envío", address: "San Martín 820, 2° B", time: "13:00", payment: "Efectivo", channel: "WhatsApp", stage: "Nuevo", items: [{ id: 3, qty: 3 }, { id: 9, qty: 2 }] },
  { id: 233, customer: "Hernán P.", phone: "11 6688 0412", mode: "Retira", address: "", time: "12:15", payment: "Efectivo", channel: "Teléfono", stage: "Listo", items: [{ id: 6, qty: 1 }] },
  { id: 229, customer: "Lorena V.", phone: "11 3901 5566", mode: "Envío", address: "Mitre 302", time: "12:00", payment: "Transferencia", channel: "Catálogo propio", stage: "En camino", items: [{ id: 2, qty: 2 }, { id: 10, qty: 2 }] },
  { id: 228, customer: "Tomás A.", phone: "11 2277 9013", mode: "Retira", address: "", time: "11:45", payment: "Mercado Pago", channel: "Catálogo propio", stage: "Entregado", items: [{ id: 4, qty: 2 }] },
];

const initialSubs = [
  { id: 1, customer: "Estudio Jurídico Pereyra", plan: "5 viandas", days: "Lun a Vie", people: 4, price: 46000, paid: true, address: "Rivadavia 540" },
  { id: 2, customer: "Graciela M.", plan: "3 viandas", days: "Lun, Mié, Vie", people: 1, price: 27600, paid: false, address: "Las Heras 1290" },
  { id: 3, customer: "Taller Ruiz", plan: "5 viandas", days: "Lun a Vie", people: 6, price: 46000, paid: true, address: "Av. Libertad 2100" },
];

const inputClass =
  "rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold outline-none focus:border-[#00D38E]";

function RotiseriaDemo() {
  const [activeSection, setActiveSection] = useState("pedidos");
  const [dishes, setDishes] = useState(initialDishes);
  const [orders, setOrders] = useState(initialOrders);
  const [subs, setSubs] = useState(initialSubs);
  const [flash, setFlash] = useState(null);

  const dishOf = (id) => dishes.find((dish) => dish.id === id);
  const totalOf = (order) => order.items.reduce((sum, item) => sum + (dishOf(item.id)?.price ?? 0) * item.qty, 0) + (order.mode === "Envío" ? 1500 : 0);

  const addOrder = (order) => {
    const id = Math.max(...orders.map((item) => item.id)) + 1;
    setOrders((current) => [{ ...order, id, stage: "Nuevo" }, ...current]);
    return id;
  };

  const shared = { orders, setOrders, dishes, dishOf, totalOf };

  return (
    <main className="min-h-screen bg-slate-100">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 overflow-y-auto border-r border-slate-200 bg-[#07111F] p-6 pb-36 text-white lg:block">
        <Link to="/" className="cursor-pointer block">
          <h1 className="text-2xl font-black">Proyecto Prisma</h1>
          <p className="mt-1 text-sm text-slate-400">Demo Rotisería</p>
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
            Datos de ejemplo: pedidos del mediodía, menú, viandas y caja.
          </p>
        </div>
      </aside>

      <section className="lg:ml-72">
        <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
          <MobileTop />
          <RotiseriaHeader />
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

          <RotiseriaStats orders={orders} totalOf={totalOf} subs={subs} />

          {flash && (
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-bold text-emerald-800">🔔 Entró el pedido #{flash} desde el catálogo. Ya está en el tablero.</p>
              <button type="button" onClick={() => { setActiveSection("pedidos"); setFlash(null); }} className="cursor-pointer w-fit rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white">
                Ver pedidos
              </button>
            </div>
          )}

          {activeSection === "pedidos" && (
            <>
              <div className="mt-8">
                <OrdersBoard {...shared} />
              </div>
              <div className="mt-8">
                <PhoneOrder dishes={dishes} addOrder={addOrder} />
              </div>
            </>
          )}

          {activeSection === "cliente" && (
            <div className="mt-8">
              <CustomerCatalog dishes={dishes} addOrder={(order) => setFlash(addOrder(order))} />
            </div>
          )}

          {activeSection === "menu" && (
            <div className="mt-8">
              <DailyMenu dishes={dishes} setDishes={setDishes} />
            </div>
          )}

          {activeSection === "viandas" && (
            <div className="mt-8">
              <Subscriptions subs={subs} setSubs={setSubs} />
            </div>
          )}

          {activeSection === "caja" && (
            <div className="mt-8">
              <CashBox orders={orders} totalOf={totalOf} subs={subs} />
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
        <h1 className="break-words text-xl font-black text-slate-950">Demo Rotisería</h1>
        <p className="text-sm text-slate-500">Proyecto Prisma</p>
      </div>
      <Link to="/" className="cursor-pointer shrink-0 rounded-xl bg-slate-950 px-4 py-2 text-sm font-bold text-white">
        Volver
      </Link>
    </div>
  );
}

function RotiseriaHeader() {
  const whatsappMessage = encodeURIComponent(
    "Hola Federico, vi el demo de rotisería y quiero un sistema así para mi negocio."
  );

  return (
    <header className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold text-[#00D38E]">Sistema demo</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 md:text-4xl">Rotisería Prisma</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Tus clientes piden desde tu propio catálogo, sin comisión de apps. Vos ves cada pedido en cocina, en el reparto y en la caja.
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

function RotiseriaStats({ orders, totalOf, subs }) {
  const active = orders.filter((order) => order.stage !== "Entregado").length;
  const sold = orders.reduce((sum, order) => sum + totalOf(order), 0);
  const own = orders.filter((order) => order.channel === "Catálogo propio").reduce((sum, order) => sum + totalOf(order), 0);

  const stats = [
    { label: "Pedidos en curso", value: active, detail: `${orders.length} pedidos hoy` },
    { label: "Vendido hoy", value: currency.format(sold), detail: "Incluye envíos" },
    { label: "Comisión ahorrada", value: currency.format(own * APP_COMMISSION), detail: "Pedidos del catálogo propio" },
    { label: "Viandas semanales", value: subs.length, detail: `${subs.reduce((sum, sub) => sum + sub.people, 0)} personas por día` },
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

function OrdersBoard({ orders, setOrders, dishOf, totalOf }) {
  const move = (id) => {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== id) return order;
        let next = stages[stages.indexOf(order.stage) + 1];
        if (order.stage === "Listo" && order.mode === "Retira") next = "Entregado";
        return { ...order, stage: next };
      })
    );
  };

  const nextLabel = (order) => {
    if (order.stage === "Nuevo") return "Mandar a cocina";
    if (order.stage === "En cocina") return "Está listo";
    if (order.stage === "Listo") return order.mode === "Envío" ? "Salió el reparto" : "Lo retiró";
    if (order.stage === "En camino") return "Entregado";
    return null;
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-slate-950">Pedidos del día</h3>
        <p className="mt-1 text-sm text-slate-500">Lleguen por el catálogo, WhatsApp o teléfono, todos quedan acá en orden de hora.</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {stages.map((stage) => {
          const list = orders.filter((order) => order.stage === stage).sort((a, b) => a.time.localeCompare(b.time));
          return (
            <div key={stage} className="w-72 shrink-0 rounded-2xl bg-slate-50 p-3">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-black text-slate-700">{stage}</p>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-500">{list.length}</span>
              </div>
              <div className="space-y-3">
                {list.length === 0 && <p className="rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-400">Nada acá.</p>}
                {list.map((order) => (
                  <article key={order.id} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="font-black text-slate-950">#{order.id} · {order.time}</p>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${order.mode === "Envío" ? "bg-sky-100 text-sky-800" : "bg-amber-100 text-amber-800"}`}>
                        {order.mode === "Envío" ? "🛵 Envío" : "🏪 Retira"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-slate-800">{order.customer}</p>
                    {order.address && <p className="text-xs text-slate-500">{order.address}</p>}
                    <ul className="mt-2 space-y-0.5 text-sm text-slate-700">
                      {order.items.map((item) => (
                        <li key={item.id}>{item.qty} × {dishOf(item.id)?.name}</li>
                      ))}
                    </ul>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-500">{order.channel} · {order.payment}</span>
                      <span className="font-black text-slate-950">{currency.format(totalOf(order))}</span>
                    </div>
                    {nextLabel(order) && (
                      <button type="button" onClick={() => move(order.id)} className="cursor-pointer mt-3 w-full rounded-lg bg-slate-950 px-3 py-2 text-xs font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F]">
                        {nextLabel(order)}
                      </button>
                    )}
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PhoneOrder({ dishes, addOrder }) {
  const available = dishes.filter((dish) => dish.available);
  const [form, setForm] = useState({ customer: "", address: "", mode: "Retira", time: "13:30", payment: "Efectivo", dish: available[0]?.id ?? 1, qty: 1 });
  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const save = (event) => {
    event.preventDefault();
    if (!form.customer.trim()) return;
    addOrder({
      customer: form.customer.trim(), phone: "", mode: form.mode, address: form.mode === "Envío" ? form.address : "",
      time: form.time, payment: form.payment, channel: "Teléfono", items: [{ id: Number(form.dish), qty: Number(form.qty || 1) }],
    });
    setForm((current) => ({ ...current, customer: "", address: "", qty: 1 }));
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-slate-950">Cargar un pedido por teléfono</h3>
        <p className="mt-1 text-sm text-slate-500">Para los que llaman o escriben: en segundos queda en el tablero.</p>
      </div>
      <form onSubmit={save} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-6">
        <input value={form.customer} onChange={(event) => updateForm("customer", event.target.value)} placeholder="Nombre" className={`${inputClass} lg:col-span-2`} />
        <select value={form.dish} onChange={(event) => updateForm("dish", event.target.value)} className={`${inputClass} lg:col-span-3`}>
          {available.map((dish) => <option key={dish.id} value={dish.id}>{dish.name} · {currency.format(dish.price)}</option>)}
        </select>
        <input type="number" min="1" value={form.qty} onChange={(event) => updateForm("qty", event.target.value)} className={inputClass} />
        <select value={form.mode} onChange={(event) => updateForm("mode", event.target.value)} className={inputClass}>
          <option>Retira</option>
          <option>Envío</option>
        </select>
        {form.mode === "Envío" ? (
          <input value={form.address} onChange={(event) => updateForm("address", event.target.value)} placeholder="Dirección" className={`${inputClass} lg:col-span-2`} />
        ) : (
          <div className="hidden lg:col-span-2 lg:block" />
        )}
        <input type="time" value={form.time} onChange={(event) => updateForm("time", event.target.value)} className={inputClass} />
        <select value={form.payment} onChange={(event) => updateForm("payment", event.target.value)} className={inputClass}>
          <option>Efectivo</option>
          <option>Transferencia</option>
          <option>Mercado Pago</option>
        </select>
        <button className="cursor-pointer rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F]">
          Cargar
        </button>
      </form>
    </section>
  );
}

function CustomerCatalog({ dishes, addOrder }) {
  const [cart, setCart] = useState({});
  const [mode, setMode] = useState("Envío");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [done, setDone] = useState(false);

  const categories = [...new Set(dishes.map((dish) => dish.category))];
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const subtotal = Object.entries(cart).reduce((sum, [id, qty]) => sum + (dishes.find((dish) => dish.id === Number(id))?.price ?? 0) * qty, 0);
  const total = subtotal + (mode === "Envío" && count ? 1500 : 0);

  const add = (id, delta) => {
    setCart((current) => {
      const qty = Math.max(0, (current[id] ?? 0) + delta);
      const next = { ...current, [id]: qty };
      if (!qty) delete next[id];
      return next;
    });
  };

  const confirm = () => {
    if (!count || !name.trim()) return;
    addOrder({
      customer: name.trim(), phone: "", mode, address: mode === "Envío" ? address || "Sin dirección" : "",
      time: "13:45", payment: "Transferencia", channel: "Catálogo propio",
      items: Object.entries(cart).map(([id, qty]) => ({ id: Number(id), qty })),
    });
    setCart({});
    setName("");
    setAddress("");
    setDone(true);
  };

  return (
    <section className="grid items-start gap-8 lg:grid-cols-2">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="font-bold text-[#00D38E]">Tu propio catálogo</p>
        <h3 className="mt-2 text-2xl font-black text-slate-950">Así pide tu cliente desde el celular</h3>
        <p className="mt-3 leading-7 text-slate-600">
          Le pasás un link por WhatsApp o lo ponés en tu Instagram. Elige, confirma y el pedido aparece en tu tablero.
          No pagás comisión por cada venta como en las apps de delivery.
        </p>
        <ol className="mt-5 space-y-2 text-sm text-slate-700">
          <li>1. Sumá platos al pedido en el celular de la derecha.</li>
          <li>2. Poné un nombre y confirmá.</li>
          <li>3. Volvé a <b>Pedidos</b>: va a estar en la columna “Nuevo”.</li>
        </ol>
        <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          Lo que figura como agotado en <b>Menú del día</b> no se puede pedir.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[360px] rounded-[2.5rem] border-[10px] border-[#07111F] bg-white shadow-2xl">
        <div className="rounded-t-[1.8rem] bg-[#07111F] px-5 pb-5 pt-4 text-white">
          <p className="text-xs text-slate-400">rotiseriaprisma.com.ar</p>
          <p className="mt-1 text-xl font-black">Rotisería Prisma</p>
          <p className="text-xs text-[#00D38E]">Abierto · pedidos hasta las 14:30</p>
        </div>

        <div className="max-h-[480px] overflow-y-auto px-4 py-3">
          {done && (
            <div className="mb-3 rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-800">
              ✓ Pedido enviado. Te avisamos cuando sale.
              <button type="button" onClick={() => setDone(false)} className="cursor-pointer ml-2 underline">Hacer otro</button>
            </div>
          )}
          {categories.map((category) => (
            <div key={category} className="mb-3">
              <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-400">{category}</p>
              {dishes.filter((dish) => dish.category === category).map((dish) => (
                <div key={dish.id} className={`mb-2 flex items-center justify-between gap-2 rounded-xl border p-2.5 ${dish.available ? "border-slate-200" : "border-slate-100 opacity-50"}`}>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-5 text-slate-900">{dish.name}</p>
                    <p className="text-xs font-bold text-slate-500">{dish.available ? currency.format(dish.price) : "Agotado"}</p>
                  </div>
                  {dish.available && (
                    <div className="flex shrink-0 items-center gap-1">
                      {cart[dish.id] ? (
                        <>
                          <button type="button" onClick={() => add(dish.id, -1)} className="cursor-pointer h-7 w-7 rounded-full bg-slate-100 font-black">−</button>
                          <span className="w-5 text-center text-sm font-black">{cart[dish.id]}</span>
                        </>
                      ) : null}
                      <button type="button" onClick={() => add(dish.id, 1)} className="cursor-pointer h-7 w-7 rounded-full bg-[#00D38E] font-black text-[#07111F]">+</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="rounded-b-[1.8rem] border-t border-slate-100 p-4">
          <div className="mb-2 grid grid-cols-2 gap-2">
            {["Envío", "Retira"].map((option) => (
              <button key={option} type="button" onClick={() => setMode(option)} className={`cursor-pointer rounded-xl py-2 text-xs font-bold ${mode === option ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600"}`}>
                {option === "Envío" ? "Envío (+$1.500)" : "Retiro en local"}
              </button>
            ))}
          </div>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Tu nombre" className="mb-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#00D38E]" />
          {mode === "Envío" && (
            <input value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Dirección" className="mb-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#00D38E]" />
          )}
          <button
            type="button"
            onClick={confirm}
            disabled={!count || !name.trim()}
            className="cursor-pointer w-full rounded-2xl bg-[#00D38E] py-3 text-sm font-black text-[#07111F] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {count ? `Confirmar pedido · ${currency.format(total)}` : "Elegí algo del menú"}
          </button>
        </div>
      </div>
    </section>
  );
}

function DailyMenu({ dishes, setDishes }) {
  const [form, setForm] = useState({ name: "", category: "Principales", price: "" });

  const toggle = (id) => setDishes((current) => current.map((dish) => (dish.id === id ? { ...dish, available: !dish.available } : dish)));
  const setPrice = (id, price) => setDishes((current) => current.map((dish) => (dish.id === id ? { ...dish, price: Number(price || 0) } : dish)));

  const add = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.price) return;
    setDishes((current) => [...current, { id: Date.now(), name: form.name.trim(), category: form.category, price: Number(form.price), available: true }]);
    setForm({ name: "", category: "Principales", price: "" });
  };

  return (
    <section className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-slate-950">Menú del día</h3>
        <p className="mt-1 text-sm text-slate-500">¿Se terminó algo? Marcalo agotado y deja de aparecer para pedir. Los precios se cambian acá y listo.</p>
      </div>

      <form onSubmit={add} className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-5">
        <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Plato nuevo (ej: Pastel de papas)" className={`${inputClass} md:col-span-2`} />
        <select value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className={inputClass}>
          <option>Principales</option>
          <option>Empanadas</option>
          <option>Guarniciones</option>
          <option>Postres</option>
        </select>
        <input type="number" min="0" value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} placeholder="Precio" className={inputClass} />
        <button className="cursor-pointer rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F]">Agregar</button>
      </form>

      <div className="grid gap-3 md:grid-cols-2">
        {dishes.map((dish) => (
          <article key={dish.id} className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${dish.available ? "border-slate-200" : "border-red-100 bg-red-50/40"}`}>
            <div className="min-w-0">
              <p className="font-bold text-slate-950">{dish.name}</p>
              <p className="text-xs font-bold text-slate-400">{dish.category}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <input type="number" min="0" value={dish.price} onChange={(event) => setPrice(dish.id, event.target.value)} className="w-24 rounded-lg border border-slate-200 px-2 py-1.5 text-right text-sm font-bold outline-none focus:border-[#00D38E]" />
              <button type="button" onClick={() => toggle(dish.id)} className={`cursor-pointer w-24 rounded-lg px-2 py-1.5 text-xs font-bold ${dish.available ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-700"}`}>
                {dish.available ? "Disponible" : "Agotado"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Subscriptions({ subs, setSubs }) {
  const [form, setForm] = useState({ customer: "", plan: "5 viandas", people: 1, address: "" });
  const prices = { "3 viandas": 27600, "5 viandas": 46000 };

  const add = (event) => {
    event.preventDefault();
    if (!form.customer.trim()) return;
    setSubs((current) => [
      ...current,
      { id: Date.now(), customer: form.customer.trim(), plan: form.plan, days: form.plan === "5 viandas" ? "Lun a Vie" : "Lun, Mié, Vie", people: Number(form.people || 1), price: prices[form.plan], paid: false, address: form.address || "Retira" },
    ]);
    setForm({ customer: "", plan: "5 viandas", people: 1, address: "" });
  };

  const markPaid = (id) => setSubs((current) => current.map((sub) => (sub.id === id ? { ...sub, paid: true } : sub)));
  const today = subs.reduce((sum, sub) => sum + sub.people, 0);

  return (
    <section className="grid gap-6 xl:grid-cols-3">
      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6 xl:col-span-2">
        <h3 className="text-2xl font-black text-slate-950">Viandas semanales</h3>
        <p className="mt-1 text-sm text-slate-500">Oficinas y clientes fijos que pagan la semana por adelantado.</p>

        <form onSubmit={add} className="mt-5 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-5">
          <input value={form.customer} onChange={(event) => setForm((current) => ({ ...current, customer: event.target.value }))} placeholder="Cliente u oficina" className={`${inputClass} md:col-span-2`} />
          <select value={form.plan} onChange={(event) => setForm((current) => ({ ...current, plan: event.target.value }))} className={inputClass}>
            <option>5 viandas</option>
            <option>3 viandas</option>
          </select>
          <input type="number" min="1" value={form.people} onChange={(event) => setForm((current) => ({ ...current, people: event.target.value }))} placeholder="Personas" className={inputClass} />
          <button className="cursor-pointer rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-[#00D38E] hover:text-[#07111F]">Sumar</button>
        </form>

        <div className="mt-5 grid gap-3">
          {subs.map((sub) => (
            <article key={sub.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-black text-slate-950">{sub.customer}</p>
                <p className="text-sm text-slate-500">{sub.plan} · {sub.days} · {sub.people} {sub.people === 1 ? "persona" : "personas"} · {sub.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-black text-slate-950">{currency.format(sub.price * sub.people)}</p>
                {sub.paid ? (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">Semana paga</span>
                ) : (
                  <button type="button" onClick={() => markPaid(sub.id)} className="cursor-pointer rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-200">
                    Debe la semana · marcar pago
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <InfoCard label="Viandas para preparar hoy" value={today} detail="Sumando todas las oficinas" />
        <InfoCard label="Cobrado por adelantado" value={currency.format(subs.filter((sub) => sub.paid).reduce((sum, sub) => sum + sub.price * sub.people, 0))} detail="Esta semana" />
        <InfoCard label="Falta cobrar" value={currency.format(subs.filter((sub) => !sub.paid).reduce((sum, sub) => sum + sub.price * sub.people, 0))} detail="Recordatorio por WhatsApp" />
      </div>
    </section>
  );
}

function CashBox({ orders, totalOf, subs }) {
  const byPayment = ["Efectivo", "Transferencia", "Mercado Pago"].map((method) => ({
    method,
    total: orders.filter((order) => order.payment === method).reduce((sum, order) => sum + totalOf(order), 0),
  }));
  const byChannel = ["Catálogo propio", "WhatsApp", "Teléfono"].map((channel) => ({
    channel,
    count: orders.filter((order) => order.channel === channel).length,
    total: orders.filter((order) => order.channel === channel).reduce((sum, order) => sum + totalOf(order), 0),
  }));
  const own = byChannel[0].total;
  const sold = orders.reduce((sum, order) => sum + totalOf(order), 0);

  return (
    <section className="grid gap-6 xl:grid-cols-3">
      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6 xl:col-span-2">
        <h3 className="text-2xl font-black text-slate-950">Caja del día</h3>
        <p className="mt-1 text-sm text-slate-500">Cuánto entró y por dónde. Al cierre, sin hacer cuentas a mano.</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {byPayment.map((row) => (
            <div key={row.method} className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-500">{row.method}</p>
              <p className="mt-1 text-xl font-black text-slate-950">{currency.format(row.total)}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-400">Por dónde llegaron los pedidos</p>
        <div className="mt-2 space-y-2">
          {byChannel.map((row) => (
            <div key={row.channel}>
              <div className="flex justify-between text-sm">
                <span className="font-bold text-slate-700">{row.channel} · {row.count} {row.count === 1 ? "pedido" : "pedidos"}</span>
                <span className="font-black text-slate-950">{currency.format(row.total)}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-[#00D38E]" style={{ width: `${sold ? (row.total / sold) * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <InfoCard label="Total vendido hoy" value={currency.format(sold)} detail={`${orders.length} pedidos + ${subs.length} viandas fijas`} />
        <article className="rounded-3xl bg-[#07111F] p-6 text-white shadow-sm">
          <p className="text-sm font-semibold text-slate-400">Si estos pedidos del catálogo hubieran entrado por una app de delivery</p>
          <p className="mt-2 text-3xl font-black text-[#00D38E]">{currency.format(own * APP_COMMISSION)}</p>
          <p className="mt-2 text-sm text-slate-300">de comisión (calculado al 28%). Con tu catálogo, eso queda en tu caja.</p>
        </article>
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

export default RotiseriaDemo;
