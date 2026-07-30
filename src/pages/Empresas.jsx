import { useEffect, useState } from "react";
import {
  obtenerEmpresas,
  guardarEmpresa,
  actualizarEmpresa,
  eliminarEmpresa,
} from "../services/empresaService";

function Empresas({ actualizarTotalEmpresas }) {
  const formularioInicial = {
    nombre: "",
    nit: "",
    direccion: "",
    ciudad: "",
    responsable: "",
    telefono: "",
  };

  const [empresas, setEmpresas] = useState([]);
  const [formulario, setFormulario] = useState(formularioInicial);
  const [empresaEditando, setEmpresaEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const cargarEmpresas = async () => {
    try {
      setCargando(true);
      setError("");

      const respuesta = await obtenerEmpresas();
      const lista = Array.isArray(respuesta.data) ? respuesta.data : [];

      setEmpresas(lista);

      if (typeof actualizarTotalEmpresas === "function") {
        await actualizarTotalEmpresas();
      }
    } catch (err) {
      console.error("Error al cargar las empresas:", err);
      setEmpresas([]);
      setError(
        "No fue posible cargar las empresas. Verifica que Spring Boot esté funcionando."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEmpresas();
    // Se ejecuta solamente cuando se abre la página de empresas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    setFormulario((formularioActual) => ({
      ...formularioActual,
      [name]: value,
    }));
  };

  const limpiarFormulario = () => {
    setFormulario(formularioInicial);
    setEmpresaEditando(null);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    setMensaje("");
    setError("");

    if (
      !formulario.nombre.trim() ||
      !formulario.nit.trim() ||
      !formulario.ciudad.trim()
    ) {
      setError("Nombre, NIT y ciudad son obligatorios.");
      return;
    }

    try {
      setGuardando(true);

      if (empresaEditando) {
        await actualizarEmpresa(empresaEditando.id, formulario);
        setMensaje("Empresa actualizada correctamente.");
      } else {
        await guardarEmpresa(formulario);
        setMensaje("Empresa registrada correctamente.");
      }

      limpiarFormulario();
      await cargarEmpresas();
    } catch (err) {
      console.error("Error al guardar la empresa:", err);

      if (err.response?.status === 409) {
        setError("Ya existe una empresa registrada con ese NIT.");
      } else {
        setError("No fue posible guardar la empresa.");
      }
    } finally {
      setGuardando(false);
    }
  };

  const seleccionarEmpresa = (empresa) => {
    setFormulario({
      nombre: empresa.nombre || "",
      nit: empresa.nit || "",
      direccion: empresa.direccion || "",
      ciudad: empresa.ciudad || "",
      responsable: empresa.responsable || "",
      telefono: empresa.telefono || "",
    });

    setEmpresaEditando(empresa);
    setMensaje("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const confirmarEliminacion = async (empresa) => {
    const confirmacion = window.confirm(
      `¿Deseas eliminar la empresa "${empresa.nombre}"?`
    );

    if (!confirmacion) {
      return;
    }

    try {
      setMensaje("");
      setError("");

      await eliminarEmpresa(empresa.id);

      if (empresaEditando?.id === empresa.id) {
        limpiarFormulario();
      }

      setMensaje("Empresa eliminada correctamente.");
      await cargarEmpresas();
    } catch (err) {
      console.error("Error al eliminar la empresa:", err);
      setError("No fue posible eliminar la empresa.");
    }
  };

  return (
    <div className="container py-4">
      <div className="mb-4">
        <h1 className="fw-bold">Gestión de empresas</h1>

        <p className="text-muted">
          Registra, consulta, actualiza y elimina empresas del sistema
          EcoControl.
        </p>
      </div>

      {mensaje && (
        <div className="alert alert-success" role="alert">
          {mensaje}
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h4 mb-3">
            {empresaEditando ? "Actualizar empresa" : "Registrar empresa"}
          </h2>

          <form onSubmit={manejarEnvio}>
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="nombre" className="form-label">
                  Nombre de la empresa
                </label>

                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  className="form-control"
                  value={formulario.nombre}
                  onChange={manejarCambio}
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="nit" className="form-label">
                  NIT
                </label>

                <input
                  type="text"
                  id="nit"
                  name="nit"
                  className="form-control"
                  value={formulario.nit}
                  onChange={manejarCambio}
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="direccion" className="form-label">
                  Dirección
                </label>

                <input
                  type="text"
                  id="direccion"
                  name="direccion"
                  className="form-control"
                  value={formulario.direccion}
                  onChange={manejarCambio}
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="ciudad" className="form-label">
                  Ciudad
                </label>

                <input
                  type="text"
                  id="ciudad"
                  name="ciudad"
                  className="form-control"
                  value={formulario.ciudad}
                  onChange={manejarCambio}
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="responsable" className="form-label">
                  Responsable
                </label>

                <input
                  type="text"
                  id="responsable"
                  name="responsable"
                  className="form-control"
                  value={formulario.responsable}
                  onChange={manejarCambio}
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="telefono" className="form-label">
                  Teléfono
                </label>

                <input
                  type="text"
                  id="telefono"
                  name="telefono"
                  className="form-control"
                  value={formulario.telefono}
                  onChange={manejarCambio}
                />
              </div>
            </div>

            <div className="mt-4 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-success"
                disabled={guardando}
              >
                {guardando
                  ? "Guardando..."
                  : empresaEditando
                    ? "Guardar cambios"
                    : "Registrar empresa"}
              </button>

              {empresaEditando && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={limpiarFormulario}
                  disabled={guardando}
                >
                  Cancelar edición
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h4 mb-0">Empresas registradas</h2>

            <span className="badge text-bg-success">
              Total: {empresas.length}
            </span>
          </div>

          {cargando ? (
            <p className="mb-0">Cargando empresas...</p>
          ) : empresas.length === 0 ? (
            <div className="alert alert-info mb-0">
              Todavía no hay empresas registradas.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Empresa</th>
                    <th>NIT</th>
                    <th>Dirección</th>
                    <th>Ciudad</th>
                    <th>Responsable</th>
                    <th>Teléfono</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {empresas.map((empresa) => (
                    <tr key={empresa.id}>
                      <td>{empresa.id}</td>
                      <td>{empresa.nombre}</td>
                      <td>{empresa.nit}</td>
                      <td>{empresa.direccion || "Sin registrar"}</td>
                      <td>{empresa.ciudad}</td>
                      <td>{empresa.responsable || "Sin registrar"}</td>
                      <td>{empresa.telefono || "Sin registrar"}</td>

                      <td>
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-warning btn-sm"
                            onClick={() => seleccionarEmpresa(empresa)}
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => confirmarEliminacion(empresa)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Empresas;
