import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import { Link } from "react-router-dom";
import "./sorteo2.css";

function App() {
  const [hombresJovenes, setHombresJovenes] = useState([]);
  const [mujeresAdultos, setMujeresAdultos] = useState([]);
  
  const [ganadoresMujeres, setGanadoresMujeres] = useState([]);
  const [ganadoresHombres, setGanadoresHombres] = useState([]);

  const [todosLosGanadores, setTodosLosGanadores] = useState([]);

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados}) => {
      
      const filtroJovenes = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "usme" &&
          fila[16]?.trim().toLowerCase() === "hombre" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 18 &&
          fila[15] <= 59 &&
          fila[14] >= 1 &&
          fila[14] <= 2 
      );

      
      const filtroAdultos = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "usme" &&
          fila[16]?.trim().toLowerCase() === "mujer" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 29 &&
          fila[15] <= 59 &&
          fila[14] >= 1 &&
          fila[14] <= 2 
      );

    
      setHombresJovenes(filtroJovenes);
      setMujeresAdultos(filtroAdultos);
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

    let contenido = "📋 LISTA DE SELECCIONADOS - Localidad Usme\n\n";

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
    enlace.download = "seleccionados-Usme.txt";
    enlace.click();
  };

return (
    <div className="contenedor">
      <h1 className="titulo">Participantes - Usme</h1>
      <h1 className="titulo">2 cupos</h1>

      {/* Bloque Hombres jovenes */}
      <h2 className="subtitulo">Hombre Joven y Adulto de estrato bajo</h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {hombresJovenes.length}</p>
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Identificación</th>
              </tr>
            </thead>
            <tbody>
              {hombresJovenes.map((fila, i) => (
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
            onClick={(e) => sortear(hombresJovenes, setGanadoresHombres, 4, e,"Hombre joven y adulto")}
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

      {/* Bloque Mujeres Adultos */}
      <h2 className="subtitulo">Mujer Adulta de estrato bajo</h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {mujeresAdultos.length}</p>
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Identificación</th>
              </tr>
            </thead>
            <tbody>
              {mujeresAdultos.map((fila, i) => (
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
            onClick={(e) => sortear(mujeresAdultos, setGanadoresMujeres, 4, e,"Mujer Adulta")}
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
