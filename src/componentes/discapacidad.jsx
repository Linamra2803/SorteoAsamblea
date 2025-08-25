import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import "./sorteo2.css";
import { Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);
  const [poblacionDiscapacidad, setPoblacionDiscapacidad] = useState([]);
  const [ganadoresDiscapacidad, setGanadoresDiscapacidad] = useState([]);
  
  const [todosLosGanadores, setTodosLosGanadores] = useState([]);

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados }) => {
      
      const filtroDiscapacidad = filtrados.filter(
        (fila) =>
          fila[24]?.trim().toLowerCase() === "población con discapacidad" 
      );
      setPoblacionDiscapacidad(filtroDiscapacidad);
      
    });
  }, []);

  const sortear = (participantes, setGanadores, cupos, e, categoria) => {
    if (participantes.length < cupos) {
      alert("No hay suficientes participantes para sortear.");
      return;
    }

    // Mezclamos y seleccionamos ganadores
    const mezclados = [...participantes].sort(() => Math.random() - 0.5);
    const seleccionados = mezclados.slice(0, cupos);

    // Guardamos ganadores en el estado
    setGanadores(seleccionados);

    // Eliminamos ganadores de la lista principal
    const restantes = participantes.filter(
      (p) => !seleccionados.includes(p)
    );
    setPoblacionDiscapacidad(restantes);

    // Agregar al acumulado global
    setTodosLosGanadores((prev) => [
      ...prev,
      { categoria: `Discapacidad - Cupo ${count + 1}`, seleccionados }
    ]);

    // Aumentamos contador
    setCount((prev) => prev + 1);

    // Si se completaron 3 cupos, desactivar botón
    if (count >= 2) {
      e.target.disabled = true;
    }
  };

  const descargarTXT = () => {
    if (todosLosGanadores.length === 0) {
      alert("No hay ganadores para descargar.");
      return;
    }

    let contenido = "📋 LISTA DE SELECCIONADOS - Población con discapacidad\n\n";

    todosLosGanadores.forEach((grupo) => {
      contenido += `🔹 ${grupo.categoria}\n`;
      contenido += `   Titular: ID - ${grupo.seleccionados[0][0]}: ${grupo.seleccionados[0][5]} - ${grupo.seleccionados[0][7]}\n`;
      grupo.seleccionados.slice(1).forEach((s, idx) => {
        contenido += `   Suplente ${idx + 1}: ID - ${s[0]} : ${s[5]} - ${s[7]}\n`;
      });
      contenido += "\n";
    });

    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "Seleccionados-Discapacidad.txt";
    enlace.click();
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">Población con discapacidad</h1>
      <h1 className="titulo"> 3 cupos</h1>
      <h2>Total: {poblacionDiscapacidad.length}</h2>
      <div className="contenido">
        <div className="tabla-container">
          <table className="tabla" border="1" cellPadding="5">
            <thead>
              <tr>
                <th>ID</th>
                <th>Numero de Identificación</th>
              </tr>
            </thead>
            <tbody>
              {poblacionDiscapacidad.map((fila, i) => (
                <tr key={i}>
                  <td>{fila[0]}</td>
                  <td>{fila[7]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sorteo-container">
          <div className="boton-container"> <button
            type="button"
            className="btn-comenzar"
            onClick={(e) => sortear(poblacionDiscapacidad, setGanadoresDiscapacidad, 4, e, "Discapacidad")}
          >
            Comenzar sorteo
          </button></div>

          {ganadoresDiscapacidad.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados Cupo {count}</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadoresDiscapacidad[0][0]}
              </p>
              <ul>
                {ganadoresDiscapacidad.slice(1).map((g, idx) => (
                  <li key={idx}>
                    <strong>Suplente {idx + 1}:</strong> {g[0]}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {/* Botón para descargar TXT */}
                    <div className="descargar-container">
                      <button className="btn-descargar" onClick={descargarTXT}>
                        Descargar Seleccionados
                      </button>
                      <Link to="/poblaciones">
                      <button className="btn-volver">Volver</button>
                    </Link>
                    </div>
    </div>
  );
}

export default App;
