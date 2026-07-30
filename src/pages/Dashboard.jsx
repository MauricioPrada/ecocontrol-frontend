function Dashboard({ totalEmpresas }) {
  return (
    <div>
      {/* Encabezado principal */}
      <div className="text-center mb-5">
        <h1 className="text-success">
          Bienvenido a EcoControl
        </h1>

        <p className="lead">
          Sistema para el monitoreo y control de la contaminación ambiental.
        </p>
      </div>

      {/* Tarjetas informativas */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h2 className="display-4 text-success">
                {totalEmpresas}
              </h2>

              <h4>Empresas</h4>

              <p>
                Número real de empresas registradas en EcoControl.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h2 className="display-4 text-primary">
                0
              </h2>

              <h4>Mediciones</h4>

              <p>
                Mediciones ambientales registradas.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h2 className="display-4 text-danger">
                0
              </h2>

              <h4>Alertas</h4>

              <p>
                Alertas ambientales generadas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;