import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Inicio from "./MesaAyudaLogin";
import Inventario from "../Prestamo/Inventa/inventa";
import Peticiones from "./Peticiones";
import Historial from "./Historial";
import Login from "./Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/peticiones" element={<Peticiones />} />
        <Route path="/historial" element={<Historial />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
