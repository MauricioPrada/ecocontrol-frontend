// Importación de NavLink para navegar entre las páginas
import { NavLink } from "react-router-dom";

// Componente que muestra el menú principal de la aplicación
function Navbar() {
    return (

        // Barra de navegación principal
        <nav className="navbar navbar-expand-lg navbar-dark bg-success">

            <div className="container">

                {/* Nombre de la aplicación */}
                <NavLink className="navbar-brand" to="/">
                    EcoControl
                </NavLink>

                {/* Menú de navegación */}
                <div className="navbar-nav">

                    <NavLink className="nav-link" to="/">
                        Inicio
                    </NavLink>

                    <NavLink className="nav-link" to="/empresas">
                        Empresas
                    </NavLink>

                    <NavLink className="nav-link" to="/mediciones">
                        Mediciones
                    </NavLink>

                    <NavLink className="nav-link" to="/alertas">
                        Alertas
                    </NavLink>

                    <NavLink className="nav-link" to="/reportes">
                        Reportes
                    </NavLink>

                </div>

            </div>

        </nav>

    );
}

// Exporta el componente para utilizarlo en App.jsx
export default Navbar;