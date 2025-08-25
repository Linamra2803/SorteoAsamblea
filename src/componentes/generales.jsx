import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import "./sorteo2.css";
import { Link } from "react-router-dom";

function AppSobrantes(){
  const [count, setCount] = useState(0);
  const [sobrantes, setSobrantes] = useState([]);
  const [ganadoresSobrantes, setGanadoresSobrantes] = useState([]);

  const [todosLosGanadores, setTodosLosGanadores] = useState([]);

  useEffect(() => {
    leerYFiltrarExcel().then(({ sobrantes }) => {
      setSobrantes(sobrantes);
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
    setSobrantes(restantes);

    // Agregar al acumulado global
    setTodosLosGanadores((prev) => [
      ...prev,
      { categoria, seleccionados }
    ]);

    // Aumentamos contador
    setCount((prev) => prev + 1);

    // Si se completaron 3 cupos, desactivar botón
    if (count > 2) {
      e.target.disabled = true;
    }
  };

  const descargarTXT = () => {
    if (todosLosGanadores.length === 0) {
      alert("No hay ganadores para descargar.");
      return;
    }

    let contenido = "📋 LISTA DE SELECCIONADOS - Generales\n\n";

    todosLosGanadores.forEach((grupo) => {
      contenido += `🔹 ${grupo.categoria}\n`;
      contenido += `   Titular: ID -  ${grupo.seleccionados[0][0]}: ${grupo.seleccionados[0][5]} - ${grupo.seleccionados[0][7]}\n`;
      grupo.seleccionados.slice(1).forEach((s, idx) => {
        contenido += `   Suplente ${idx + 1}: ID - ${s[0]}: ${s[5]} - ${s[7]}\n`;
      });
      contenido += "\n";
    });

    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = "seleccionados-Generales.txt";
    enlace.click();
  };

  return (
        <div className="contenedor">
          <h1 className="titulo">Generales</h1>
          <h1 className="titulo"> 4 cupos</h1>
          <h2>Total: {sobrantes.length}</h2>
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
                  {sobrantes.map((fila, i) => (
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
                  onClick={(e) => sortear(sobrantes, setGanadoresSobrantes, 4, e,"Generales")}
                >
                  Comenzar sorteo
                </button></div>
                
    
                {ganadoresSobrantes.length > 0 && (
                  <div className="ganadores">
                    <h3>Seleccionados Cupo {count}</h3>
                    <p className="titular">
                      <strong>Titular:</strong> {ganadoresSobrantes[0][0]}
                    </p>
                    <ul>
                      {ganadoresSobrantes.slice(1).map((g, idx) => (
                        <li key={idx}>
                          <strong>Suplente {idx + 1}:</strong> {g[0]}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Botón para descargar TXT */}
                              <div className="descargar-container">
                                <button className="btn-descargar" onClick={descargarTXT}>
                                  Descargar Seleccionados
                                </button>
                                <Link to="/localidades">
                                <button className="btn-volver">Volver</button>
                              </Link>
                              </div>
              </div>
              
            </div>
            
        </div>
      );
}
export default AppSobrantes;