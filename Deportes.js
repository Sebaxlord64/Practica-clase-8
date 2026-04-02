import { useEffect, useState } from "react";
import "./deportes.css";

function Deportes({ setVista }) {
  const [deportes, setDeportes] = useState([]);

/*AQUI LLAMO A MI API ojito*/  
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/deportes")
      .then(res => res.json())
      .then(data => setDeportes(data.deportes))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="contenedor">

      <div className="header">
        <h1>Tipos de deportes</h1>
        <button onClick={() => setVista("dashboard")}>
          ⬅ Volver
        </button>
      </div>

      <div className="cards-container">
        {deportes.map((dep) => (
          <div className="card-grande" key={dep.id}>

            <img 
              src={dep.imagen} 
              alt={dep.nombre} 
              className="card-img"
            />

            <div className="card-content">
              <h2>{dep.nombre}</h2>

              <span className="badge">
                {dep.formato}
              </span>

              <p>{dep.descripcion}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Deportes;