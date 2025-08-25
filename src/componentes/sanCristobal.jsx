import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import { Link } from "react-router-dom";
import "./sorteo2.css";

function App() {
  const [mujeresJovenes, setMujeresJovenes] = useState([]);
  const [hombresAdultos, setHombresAdultos] = useState([]);

  const [ganadoresMujeres, setGanadoresMujeres] = useState([]);
  const [ganadoresHombres, setGanadoresHombres] = useState([]);

  const [todosLosGanadores, setTodosLosGanadores] = useState([]);
  

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados }) => {
      // Mujeres 19-29
      const filtroJovenes = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "san cristóbal" &&
          fila[16]?.trim().toLowerCase() === "mujer" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 18 &&
          fila[15] <= 28 &&
          fila[14] >= 1 &&
          fila[14] <= 4
      );

      // Mujeres 57-79
      const filtroAdultos = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "san cristóbal" &&
          fila[16]?.trim().toLowerCase() === "hombre" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 29 &&
          fila[15] <= 59 &&
          fila[14] >= 1 &&
          fila[14] <= 4
      );

    
      setMujeresJovenes(filtroJovenes);
      setHombresAdultos(filtroAdultos);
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

    // Agregar al acumulado global
    setTodosLosGanadores((prev) => [
      ...prev,
      { categoria, seleccionados }
    ]);

    // Desactivar botón
    e.target.disabled = true;
  };

  const descargarTXT = () => {
    if (todosLosGanadores.length === 0) {
      alert("No hay ganadores para descargar.");
      return;
    }

    let contenido = "📋 LISTA DE SELECCIONADOS - Localidad San Cristobal\n\n";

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
    enlace.download = "seleccionados-SanCristobal.txt";
    enlace.click();
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">Participantes - San Cristóbal</h1>
      <h1 className="titulo">2 cupos</h1>

      {/* Bloque Mujeres jovenes */}
      <h2 className="subtitulo">Mujer Joven de estrato bajo y medio</h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {mujeresJovenes.length}</p>
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Identificación</th>
              </tr>
            </thead>
            <tbody>
              {mujeresJovenes.map((fila, i) => (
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
            onClick={(e) => sortear(mujeresJovenes, setGanadoresMujeres, 4, e, "Mujer joven")}
          >
            Comenzar sorteo
          </button></div>
          

          {ganadoresMujeres.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadoresMujeres[0][0]}
              </p>
              <ul>
                {ganadoresMujeres.slice(1).map((g, idx) => (
                  <li key={idx}>
                    <strong>Suplente {idx + 1}:</strong> {g[0]}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bloque Hombres Adultos */}
      <h2 className="subtitulo">Hombre Adulto de estrato bajo y medio</h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {hombresAdultos.length}</p>
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Identificación</th>
              </tr>
            </thead>
            <tbody>
              {hombresAdultos.map((fila, i) => (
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
            onClick={(e) => sortear(hombresAdultos, setGanadoresHombres, 4, e,"Hombre Adulto")}
          >
            Comenzar sorteo
          </button></div>

          {ganadoresHombres.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadoresHombres[0][0]}
              </p>
              <ul>
                {ganadoresHombres.slice(1).map((g, idx) => (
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
