import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import "./sorteo2.css";
import { Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);
  const [poblacionIndigena, setPoblacionIndigena] = useState([]);
  const [ganadoresIndigenas, setGanadoresIndigenas] = useState([]);
  
  const [todosLosGanadores, setTodosLosGanadores] = useState([]);

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados }) => {
      
      const filtroIndigena = filtrados.filter(
        (fila) =>
          fila[24]?.trim().toLowerCase() === "población indígena" 
      );

      

      setPoblacionIndigena(filtroIndigena);
      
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
    setPoblacionIndigena(restantes);

    // Agregar al acumulado global
    setTodosLosGanadores((prev) => [
      ...prev,
      { categoria: `Indigenas - Cupo ${count + 1}`, seleccionados }
    ]);

    // Aumentamos contador
    setCount((prev) => prev + 1);

    // Si se completaron 3 cupos, desactivar botón
    if (count >= 1) {
      e.target.disabled = true;
    }
  };

  const descargarTXT = () => {
    if (todosLosGanadores.length === 0) {
      alert("No hay seleccionados para descargar.");
      return;
    }

    let contenido = "📋 LISTA DE SELECCIONADOS - Población Indígena\n\n";

    todosLosGanadores.forEach((grupo) => {
      contenido += `🔹 ${grupo.categoria}\n`;
      contenido += `   Titular: ID - ${grupo.seleccionados[0][0]} : ${grupo.seleccionados[0][5]} - ${grupo.seleccionados[0][7]}\n`;
      grupo.seleccionados.slice(1).forEach((s, idx) => {
        contenido += `   Suplente ${idx + 1}: ID - ${s[0]} : ${s[5]} - ${s[7]} \n`;
      });
      contenido += "\n";
    });

    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "seleccionados-Indigenas.txt";
    enlace.click();
  };


  return (
        <div className="contenedor">
          <h1 className="titulo">Población Indígena</h1>
          <h1 className="titulo">2 cupos</h1>
          <h2>Total: {poblacionIndigena.length}</h2>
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
                  {poblacionIndigena.map((fila, i) => (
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
                onClick={(e) => sortear(poblacionIndigena, setGanadoresIndigenas, 4, e, "población Indigena")}
              >
                Comenzar sorteo
              </button></div>
    
              {ganadoresIndigenas.length > 0 && (
                <div className="ganadores">
                  <h3>Seleccionados Cupo {count}</h3>
                  <p className="titular">
                    <strong>Titular:</strong> {ganadoresIndigenas[0][0]}
                  </p>
                  <ul>
                    {ganadoresIndigenas.slice(1).map((g, idx) => (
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
