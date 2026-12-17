import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Home from "./landing/pages/Home";
import FerreteriaDemo from "./demos/ferreteria/FerreteriaDemo";
import PintureriaDemo from "./demos/pintureria/PintureriaDemo";
import KioscoDemo from "./demos/kiosco/KioscoDemo";
import BarberiaDemo from "./demos/barberia/BarberiaDemo";
import ClinicaDemo from "./demos/clinica/ClinicaDemo";
import RentasDemo from "./demos/rentas/RentasDemo";
import TurnosDemo from "./demos/turnos/TurnosDemo";
import TallerDemo from "./demos/taller/TallerDemo";
import RotiseriaDemo from "./demos/rotiseria/RotiseriaDemo";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/demo/ferreteria" element={<FerreteriaDemo />} />
        <Route path="/demo/pintureria" element={<PintureriaDemo />} />
        <Route path="/demo/kiosco" element={<KioscoDemo />} />
        <Route path="/demo/barberia" element={<BarberiaDemo />} />
        <Route path="/demo/clinica" element={<ClinicaDemo />} />
        <Route path="/demo/rentas" element={<RentasDemo />} />
        <Route path="/demo/turnos" element={<TurnosDemo />} />
        <Route path="/demo/taller" element={<TallerDemo />} />
        <Route path="/demo/rotiseria" element={<RotiseriaDemo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
