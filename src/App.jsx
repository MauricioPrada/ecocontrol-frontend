import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import Empresas from "./pages/Empresas";
import Mediciones from "./pages/Mediciones";
import Alertas from "./pages/Alertas";
import Reportes from "./pages/Reportes";

import { obtenerEmpresas } from "./services/empresaService";

import "./App.css";

function App() {
  const [totalEmpresas, setTotalEmpresas] = useState(0);

  // Consulta el total al iniciar la aplicación.
  const actualizarTotalEmpresas = async () => {
    try {
      const respuesta = await obtenerEmpresas();

      const lista = Array.isArray(respuesta.data)
        ? respuesta.data
        : [];

      setTotalEmpresas(lista.length);
    } catch (error) {
      console.error("Error al consultar el total de empresas:", error);
      setTotalEmpresas(0);
    }
  };

  useEffect(() => {
    actualizarTotalEmpresas();
  }, []);

  return (
    <div className="app-container">
      <Navbar />

      <main className="container py-4">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard totalEmpresas={totalEmpresas} />
            }
          />

          <Route
            path="/empresas"
            element={
              <Empresas
                actualizarTotalEmpresas={actualizarTotalEmpresas}
              />
            }
          />

          <Route
            path="/mediciones"
            element={<Mediciones />}
          />

          <Route
            path="/alertas"
            element={<Alertas />}
          />

          <Route
            path="/reportes"
            element={<Reportes />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;