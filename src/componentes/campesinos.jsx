import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import "./sorteo2.css";
import { Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);
  const [poblacionCampesinos, setPoblacionCampesinos] = useState([]);
  const [ganadoresCampesinos, setGanadoresCampesinos] = useState([]);
  
  const [todosLosGanadores, setTodosLosGanadores] = useState([]);

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados }) => {
      
      const filtroCampesinos = filtrados.filter(
      (fila) =>
        !(
        fila[12]?.trim().toLowerCase() === "sumapaz" && // Localidad sumapaz
        fila[16]?.trim().toLowerCase() === "hombre" &&  // Sexo hombre
        fila[15] >= 29 && 
        fila[15] <= 59                 
      ) &&
      fila[24]?.trim().toLowerCase() === "campesinado" // Mantener campesinado
      );

      

      setPoblacionCampesinos(filtroCampesinos);
      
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
    setPoblacionCampesinos(restantes);

    // Agregar al acumulado global
    setTodosLosGanadores((prev) => [
      ...prev,
      { categoria: `Campesinado - Cupo ${count + 1}`, seleccionados }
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
      alert("No hay ganadores para descargar.");
      return;
    }

    let contenido = "📋 LISTA DE SELECCIONADOS - Población Campesinado\n\n";

    todosLosGanadores.forEach((grupo) => {
      contenido += `🔹 ${grupo.categoria}\n`;
      contenido += `   Titular: ID - ${grupo.seleccionados[0][0]} : ${grupo.seleccionados[0][5]} - ${grupo.seleccionados[0][7]}\n`;
      grupo.seleccionados.slice(1).forEach((s, idx) => {
        contenido += `   Suplente ${idx + 1}: ID - ${s[0]} : ${s[5]} - ${s[7]}\n`;
      });
      contenido += "\n";
    });

    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "seleccionados-Campesinado.txt";
    enlace.click();
  };


  return (
        <div className="contenedor">
          <h1 className="titulo">Población Campesinados</h1>
          <h1 className="titulo">2 cupos</h1>
          <h2>Total: {poblacionCampesinos.length}</h2>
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
                  {poblacionCampesinos.map((fila, i) => (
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
                onClick={(e) => sortear(poblacionCampesinos, setGanadoresCampesinos, 4, e, "Población campesinados")}
              >
                Comenzar sorteo
              </button></div>
    
              {ganadoresCampesinos.length > 0 && (
                <div className="ganadores">
                  <h3>Seleccionados Cupo {count}</h3>
                  <p className="titular">
                    <strong>Titular:</strong> {ganadoresCampesinos[0][0]}
                  </p>
                  <ul>
                    {ganadoresCampesinos.slice(1).map((g, idx) => (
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
