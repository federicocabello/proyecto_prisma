import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import DemoNotice from "../components/DemoNotice";

const currency = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

const negocio = "Studio Bella";

const servicios = [
  { id: 1, nombre: "Corte", duracion: 45, precio: 12000, icono: "✂️" },
  { id: 2, nombre: "Mechas", duracion: 120, precio: 38000, icono: "🎨" },
  { id: 3, nombre: "Color", duracion: 90, precio: 30000, icono: "🖌️" },
  { id: 4, nombre: "Brushing", duracion: 40, precio: 9000, icono: "💨" },
  { id: 5, nombre: "Manicura", duracion: 50, precio: 11000, icono: "💅" },
  { id: 6, nombre: "Lifting de pestañas", duracion: 60, precio: 16000, icono: "👁️" },
];

const profesionales = [
  { id: 1, nombre: "Jesi", rol: "Color y mechas", avatar: "👩🏻‍🦰" },
  { id: 2, nombre: "Caro", rol: "Cortes y brushing", avatar: "👩🏽" },
  { id: 3, nombre: "Meli", rol: "Uñas y pestañas", avatar: "👱🏻‍♀️" },
];

const horarios = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];

function proximosDias() {
  const nombres = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const dias = [];
  const hoy = new Date();
  for (let i = 0; dias.length < 6; i++) {
    const d = new Date(hoy);
    d.setDate(hoy.getDate() + i);
    if (d.getDay() === 0) continue;
    dias.push({ clave: d.toISOString().slice(0, 10), corto: nombres[d.getDay()], numero: d.getDate(), hoy: i === 0 });
  }
  return dias;
}

const dias = proximosDias();

const reservasIniciales = [
  { id: "T-201", cliente: "Sofía R.", telefono: "11 5523 8890", servicio: "Corte", profesional: "Caro", dia: dias[0].clave, hora: "10:00", estado: "Confirmado" },
  { id: "T-202", cliente: "Martina G.", telefono: "11 6120 4471", servicio: "Mechas", profesional: "Jesi", dia: dias[0].clave, hora: "14:00", estado: "Confirmado" },
  { id: "T-203", cliente: "Paula D.", telefono: "11 3398 1205", servicio: "Manicura", profesional: "Meli", dia: dias[0].clave, hora: "16:00", estado: "Pendiente" },
  { id: "T-204", cliente: "Agus L.", telefono: "11 4802 7763", servicio: "Brushing", profesional: "Caro", dia: dias[1].clave, hora: "11:00", estado: "Confirmado" },
];

function TurnosDemo() {
  const [reservas, setReservas] = useState(reservasIniciales);
  const [ultima, setUltima] = useState(null);
  const [vista, setVista] = useState("cliente");

  const agregarReserva = (reserva) => {
    setReservas((prev) => [...prev, reserva]);
    setUltima(reserva);
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-[#07111F] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <Link to="/" className="cursor-pointer">
            <p className="text-xl font-black">Proyecto Prisma</p>
            <p className="text-sm text-slate-400">Demo microapp de turnos</p>
          </Link>
          <Link to="/#demos" className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold hover:border-[#00D38E] hover:text-[#00D38E]">
            Volver
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#00D38E]">Microapp · Peluquería y estética</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Turnos online para {negocio}</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            A la izquierda, lo que ve tu clienta desde el link de tu Instagram. A la derecha, lo que ves vos:
            cada reserva aparece al instante en tu agenda, sin contestar mensajes.
          </p>
        </div>

        <DemoNotice />

        <div className="mt-6 flex gap-2 lg:hidden">
          {[
            ["cliente", "Vista de la clienta"],
            ["negocio", "Vista del negocio"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setVista(id)}
              className={`cursor-pointer flex-1 rounded-full px-4 py-3 text-sm font-bold ${vista === id ? "bg-slate-950 text-white" : "bg-white text-slate-600"}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
          <div className={vista === "cliente" ? "block" : "hidden lg:block"}>
            <Telefono reservas={reservas} onReservar={agregarReserva} />
          </div>
          <div className={vista === "negocio" ? "block" : "hidden lg:block"}>
            <PanelNegocio reservas={reservas} setReservas={setReservas} ultima={ultima} />
          </div>
        </div>
      </div>
    </main>
  );
}

function Telefono({ reservas, onReservar }) {
  const [paso, setPaso] = useState(0);
  const [servicio, setServicio] = useState(null);
  const [profesional, setProfesional] = useState(null);
  const [dia, setDia] = useState(dias[0].clave);
  const [hora, setHora] = useState(null);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [confirmada, setConfirmada] = useState(null);

  const ocupados = useMemo(
    () => reservas.filter((r) => r.dia === dia && r.profesional === profesional?.nombre && r.estado !== "Cancelado").map((r) => r.hora),
    [reservas, dia, profesional]
  );

  const reiniciar = () => {
    setPaso(0);
    setServicio(null);
    setProfesional(null);
    setDia(dias[0].clave);
    setHora(null);
    setNombre("");
    setTelefono("");
    setConfirmada(null);
  };

  const reservar = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !telefono.trim()) return;
    const reserva = {
      id: `T-${Math.floor(300 + Math.random() * 600)}`,
      cliente: nombre.trim(),
      telefono: telefono.trim(),
      servicio: servicio.nombre,
      profesional: profesional.nombre,
      dia,
      hora,
      estado: "Confirmado",
      nueva: true,
    };
    onReservar(reserva);
    setConfirmada(reserva);
    setPaso(4);
  };

  const diaElegido = dias.find((d) => d.clave === dia);
  const titulos = ["Elegí el servicio", "¿Con quién?", "Elegí día y horario", "Tus datos", ""];

  return (
    <div className="mx-auto w-full max-w-[400px] rounded-[3rem] border-[10px] border-slate-950 bg-slate-950 shadow-2xl">
      <div className="relative h-[720px] overflow-hidden rounded-[2.3rem] bg-[#fdf8f6]">
        <div className="bg-gradient-to-br from-rose-400 to-fuchsia-500 px-6 pb-6 pt-8 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/25 text-2xl">💇‍♀️</div>
            <div>
              <p className="text-lg font-black">{negocio}</p>
              <p className="text-xs text-white/80">Peluquería y estética · Reservá online</p>
            </div>
          </div>
          {paso < 4 && (
            <div className="mt-5 flex gap-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= paso ? "bg-white" : "bg-white/30"}`} />
              ))}
            </div>
          )}
        </div>

        <div className="h-[calc(100%-150px)] overflow-y-auto px-5 py-5">
          {paso < 4 && (
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-900">{titulos[paso]}</h2>
              {paso > 0 && (
                <button type="button" onClick={() => setPaso(paso - 1)} className="cursor-pointer text-sm font-bold text-rose-500">
                  ‹ Atrás
                </button>
              )}
            </div>
          )}

          {paso === 0 && (
            <div className="space-y-3">
              {servicios.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setServicio(s);
                    setPaso(1);
                  }}
                  className="cursor-pointer flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-sm transition hover:ring-2 hover:ring-rose-300"
                >
                  <span className="text-2xl">{s.icono}</span>
                  <span className="flex-1">
                    <span className="block font-bold text-slate-900">{s.nombre}</span>
                    <span className="text-sm text-slate-500">{s.duracion} min</span>
                  </span>
                  <span className="font-black text-rose-500">{currency.format(s.precio)}</span>
                </button>
              ))}
            </div>
          )}

          {paso === 1 && (
            <div className="space-y-3">
              {profesionales.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setProfesional(p);
                    setHora(null);
                    setPaso(2);
                  }}
                  className="cursor-pointer flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-sm transition hover:ring-2 hover:ring-rose-300"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-2xl">{p.avatar}</span>
                  <span>
                    <span className="block font-bold text-slate-900">{p.nombre}</span>
                    <span className="text-sm text-slate-500">{p.rol}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {paso === 2 && (
            <div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {dias.map((d) => (
                  <button
                    key={d.clave}
                    type="button"
                    onClick={() => {
                      setDia(d.clave);
                      setHora(null);
                    }}
                    className={`cursor-pointer flex w-14 shrink-0 flex-col items-center rounded-2xl py-3 text-sm font-bold ${
                      dia === d.clave ? "bg-rose-500 text-white" : "bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                    <span className="text-xs">{d.hoy ? "Hoy" : d.corto}</span>
                    <span className="text-lg font-black">{d.numero}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {horarios.map((h) => {
                  const ocupado = ocupados.includes(h);
                  return (
                    <button
                      key={h}
                      type="button"
                      disabled={ocupado}
                      onClick={() => setHora(h)}
                      className={`rounded-xl py-3 text-sm font-bold ${
                        ocupado
                          ? "cursor-not-allowed bg-slate-100 text-slate-300 line-through"
                          : hora === h
                          ? "cursor-pointer bg-rose-500 text-white"
                          : "cursor-pointer bg-white text-slate-700 shadow-sm hover:ring-2 hover:ring-rose-300"
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={!hora}
                onClick={() => setPaso(3)}
                className={`mt-6 w-full rounded-2xl py-4 font-black ${hora ? "cursor-pointer bg-slate-950 text-white" : "cursor-not-allowed bg-slate-200 text-slate-400"}`}
              >
                Continuar
              </button>
            </div>
          )}

          {paso === 3 && (
            <form onSubmit={reservar} className="space-y-3">
              <div className="rounded-2xl bg-white p-4 text-sm shadow-sm">
                <p className="font-black text-slate-900">{servicio.nombre} con {profesional.nombre}</p>
                <p className="mt-1 text-slate-500">
                  {diaElegido.hoy ? "Hoy" : `${diaElegido.corto} ${diaElegido.numero}`} · {hora} hs · {currency.format(servicio.precio)}
                </p>
              </div>
              <input
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-rose-400"
              />
              <input
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Tu WhatsApp"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-rose-400"
              />
              <button type="submit" className="cursor-pointer w-full rounded-2xl bg-rose-500 py-4 font-black text-white hover:bg-rose-600">
                Reservar turno
              </button>
              <p className="text-center text-xs text-slate-400">Te mandamos un recordatorio el día anterior.</p>
            </form>
          )}

          {paso === 4 && confirmada && (
            <div className="pt-10 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-400 text-5xl font-black text-white">✓</div>
              <h2 className="mt-6 text-2xl font-black text-slate-900">¡Turno reservado!</h2>
              <p className="mt-3 text-slate-600">
                {confirmada.servicio} con {confirmada.profesional}
                <br />
                {diaElegido.hoy ? "Hoy" : `${diaElegido.corto} ${diaElegido.numero}`} a las {confirmada.hora} hs
              </p>
              <p className="mt-4 text-sm text-slate-400">Te esperamos, {confirmada.cliente}.</p>
              <button type="button" onClick={reiniciar} className="cursor-pointer mt-8 rounded-2xl bg-slate-950 px-6 py-3 font-black text-white">
                Sacar otro turno
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PanelNegocio({ reservas, setReservas, ultima }) {
  const [dia, setDia] = useState(dias[0].clave);

  const delDia = reservas.filter((r) => r.dia === dia).sort((a, b) => a.hora.localeCompare(b.hora));
  const activas = delDia.filter((r) => r.estado !== "Cancelado");
  const ingresos = activas.reduce((t, r) => t + (servicios.find((s) => s.nombre === r.servicio)?.precio || 0), 0);
  const libres = horarios.length * profesionales.length - activas.length;

  const cambiarEstado = (id, estado) => setReservas((prev) => prev.map((r) => (r.id === id ? { ...r, estado } : r)));

  return (
    <div className="space-y-6">
      {ultima && (
        <div className="flex items-center gap-4 rounded-3xl bg-[#07111F] p-5 text-white shadow-lg">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#00D38E] text-2xl">📅</span>
          <div>
            <p className="font-black">Nuevo turno reservado</p>
            <p className="text-sm text-slate-300">
              {ultima.cliente} · {ultima.servicio} con {ultima.profesional} · {ultima.hora} hs
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Turnos del día", activas.length],
          ["Ingresos estimados", currency.format(ingresos)],
          ["Horarios libres", libres],
        ].map(([label, valor]) => (
          <div key={label} className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-black text-slate-950">{valor}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2rem] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-black">Agenda</h2>
          <div className="flex gap-2 overflow-x-auto">
            {dias.map((d) => (
              <button
                key={d.clave}
                type="button"
                onClick={() => setDia(d.clave)}
                className={`cursor-pointer shrink-0 rounded-full px-4 py-2 text-sm font-bold ${dia === d.clave ? "bg-[#00D38E] text-[#07111F]" : "bg-slate-100 text-slate-600"}`}
              >
                {d.hoy ? "Hoy" : `${d.corto} ${d.numero}`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {delDia.length === 0 && <p className="rounded-2xl bg-slate-50 p-6 text-center text-slate-500">No hay turnos este día. Reservá uno desde el teléfono.</p>}
          {delDia.map((r) => (
            <div
              key={r.id}
              className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${r.nueva ? "border-[#00D38E] bg-[#00D38E]/5" : "border-slate-200"} ${r.estado === "Cancelado" ? "opacity-50" : ""}`}
            >
              <div className="w-16 text-xl font-black">{r.hora}</div>
              <div className="flex-1">
                <p className="font-bold">
                  {r.cliente} {r.nueva && <span className="ml-2 rounded-full bg-[#00D38E] px-2 py-0.5 text-xs font-black text-[#07111F]">Nuevo</span>}
                </p>
                <p className="text-sm text-slate-500">
                  {r.servicio} · con {r.profesional} · {r.telefono}
                </p>
              </div>
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-black ${
                  r.estado === "Confirmado" ? "bg-emerald-100 text-emerald-700" : r.estado === "Pendiente" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
                }`}
              >
                {r.estado}
              </span>
              <div className="flex gap-2">
                {r.estado !== "Confirmado" && r.estado !== "Cancelado" && (
                  <button type="button" onClick={() => cambiarEstado(r.id, "Confirmado")} className="cursor-pointer rounded-xl bg-slate-950 px-3 py-2 text-xs font-bold text-white">
                    Confirmar
                  </button>
                )}
                {r.estado !== "Cancelado" && (
                  <button type="button" onClick={() => cambiarEstado(r.id, "Cancelado")} className="cursor-pointer rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-600">
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[2rem] bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black">Lo que hace por vos</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["⏱️", "Reservas las 24 horas, aunque el local esté cerrado"],
            ["🔔", "Recordatorio automático para que no falten"],
            ["🚫", "Los horarios ocupados se bloquean solos"],
            ["📱", "Sin descargar nada: un link en tu Instagram"],
          ].map(([icono, texto]) => (
            <div key={texto} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
              <span className="text-2xl">{icono}</span>
              <span className="font-semibold text-slate-700">{texto}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TurnosDemo;
