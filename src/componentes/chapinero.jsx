import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import "./sorteo2.css";
import { Link } from "react-router-dom";

function App() {
  const [mujeresAdultas, setMujeresAdultas] = useState([]);

  const [ganadores, setGanadores] = useState([]);

  const [todosLosGanadores, setTodosLosGanadores] = useState([]);
  

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados }) => {
      // Mujeres 19-29
      const filtroAdultas = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "chapinero" &&
          fila[16]?.trim().toLowerCase() === "mujer" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 18 &&
          fila[15] <= 79 &&
          fila[14] >= 3 &&
          fila[14] <= 6
      );

      

      setMujeresAdultas(filtroAdultas);
      
    });
  }, []);

 
  const sortear = (participantes, setGanadores, cupos, e, categoria) => {
    if (participantes.length < cupos) {
      alert("No hay suficientes participantes para sortear.");
      return;
    }
    const mezclados = [...participantes].sort(() => Math.random() - 0.5);
    const seleccionados = mezclados.slice(0, cupos);
  

    setGanadores(seleccionados);

    setTodosLosGanadores((prev) => [
      ...prev,
      { categoria, seleccionados }
    ]);

    // Codigo para desactivar botón
    const elementob = e.target;
    elementob.disabled = true;
    //const idbutton = e.target.id;
    //const buttoninactive = document.getElementById(idbutton);
    //console.log(buttoninactive);
  };

  const descargarTXT = () => {
    if (todosLosGanadores.length === 0) {
      alert("No hay ganadores para descargar.");
      return;
    }

    let contenido = "📋 LISTA DE SELECCIONADOS - Localidad Chapinero\n\n";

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
    enlace.download = "seleccionados-Chapinero.txt";
    enlace.click();
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">Participantes - Chapinero</h1>
      <h1 className="titulo"> 1 cupo</h1>

      {/* Bloque Mujeres jovenes */}
      <h2 className="subtitulo">Mujer Joven, Adulta y mayor de estrato medio y alto </h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {mujeresAdultas.length}</p>
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Identificación</th>
              </tr>
            </thead>
            <tbody>
              {mujeresAdultas.map((fila, i) => (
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
            onClick={(e) => sortear(mujeresAdultas, setGanadores, 4, e, "Mujer joven, Adulta y mayor")}
          >
            Comenzar sorteo
          </button></div>
          

          {ganadores.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadores[0][0]}
              </p>
              <ul>
                {ganadores.slice(1).map((g, idx) => (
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
              <Link to="/localidades">
              <button className="btn-volver">Volver</button>
            </Link>
            </div>
    </div>
  );
  
}

export default App;
