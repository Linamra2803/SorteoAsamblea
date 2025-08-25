import React, { useEffect, useState } from "react";
import { leerYFiltrarExcel } from "../excel/leerExcel";
import { Link } from "react-router-dom";
import "./sorteo2.css";

function App() {
  const [mujeresJovenes, setMujeresJovenes] = useState([]);
  const [mujeresMayores, setMujeresMayores] = useState([]);
  const [hombresAdultos, setHombresAdultos] = useState([]);

  const [ganadoresMujeresJovenes, setGanadoresMujeresJovenes] = useState([]);
  const [ganadoresMujeresMayores, setGanadoresMujeresMayores] = useState([]);
  const [ganadoresHombresAdultos, setGanadoresHombresAdultos] = useState([]);

  // Estado acumulado de todos los ganadores
  const [todosLosGanadores, setTodosLosGanadores] = useState([]);

  useEffect(() => {
    leerYFiltrarExcel().then(({ filtrados }) => {
      const filtroJovenes = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "usaquén" &&
          fila[16]?.trim().toLowerCase() === "mujer" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 18 &&
          fila[15] <= 59 &&
          fila[14] >= 3 &&
          fila[14] <= 6
      );

      const filtroMayores = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "usaquén" &&
          fila[16]?.trim().toLowerCase() === "mujer" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 60 &&
          fila[14] >= 3 &&
          fila[14] <= 6
      );

      const filtroHombres = filtrados.filter(
        (fila) =>
          fila[12]?.trim().toLowerCase() === "usaquén" &&
          fila[16]?.trim().toLowerCase() === "hombre" &&
          fila[24]?.trim().toLowerCase() === "ninguna / no aplica" &&
          fila[15] >= 29 &&
          fila[15] <= 59 &&
          fila[14] >= 3 &&
          fila[14] <= 6
      );

      setMujeresJovenes(filtroJovenes);
      setMujeresMayores(filtroMayores);
      setHombresAdultos(filtroHombres);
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

    let contenido = "📋 LISTA DE SELECCIONADOS - Localidad Usaquén\n\n";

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
    enlace.download = "seleccionados-Usaquen.txt";
    enlace.click();
  };

  return (
    <div className="contenedor">
      <h1 className="titulo">Participantes - Usaquén</h1>
      <h1 className="titulo">3 cupos</h1>

      {/* Bloque Mujeres jovenes y Adultas */}
      <h2 className="subtitulo">Mujer Joven y Adulta de estrato medio y alto</h2>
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
          <div className="boton-container">
            <button
              type="button"
              className="btn-comenzar"
              onClick={(e) =>
                sortear(mujeresJovenes, setGanadoresMujeresJovenes, 4, e, "Mujeres jovenes y Adultas")
              }
            >
              Comenzar sorteo
            </button>
          </div>

          {ganadoresMujeresJovenes.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadoresMujeresJovenes[0][0]}
              </p>
              <ul>
                {ganadoresMujeresJovenes.slice(1).map((g, idx) => (
                  <li key={idx}>
                    <strong>Suplente {idx + 1}:</strong> {g[0]}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Bloque Mujeres Mayores */}
      <h2 className="subtitulo">Mujer Mayor de estrato medio y alto</h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {mujeresMayores.length}</p>
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Identificación</th>
              </tr>
            </thead>
            <tbody>
              {mujeresMayores.map((fila, i) => (
                <tr key={i}>
                  <td>{fila[0]}</td>
                  <td>{fila[7]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="sorteo-container">
          <div className="boton-container">
            <button
              type="button"
              className="btn-comenzar"
              onClick={(e) =>
                sortear(mujeresMayores, setGanadoresMujeresMayores, 4, e, "Mujeres Mayores")
              }
            >
              Comenzar sorteo
            </button>
          </div>

          {ganadoresMujeresMayores.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadoresMujeresMayores[0][0]}
              </p>
              <ul>
                {ganadoresMujeresMayores.slice(1).map((g, idx) => (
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
      <h2 className="subtitulo">Hombre Adulto de estrato medio y alto</h2>
      <div className="contenido">
        <div className="tabla-container">
          <p>Total: {hombresAdultos.length}</p>
          <table className="tabla" border="1" cellPadding="5">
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
          <div className="boton-container">
            <button
              type="button"
              className="btn-comenzar"
              onClick={(e) =>
                sortear(hombresAdultos, setGanadoresHombresAdultos, 4, e, "Hombres Adultos")
              }
            >
              Comenzar sorteo
            </button>
          </div>

          {ganadoresHombresAdultos.length > 0 && (
            <div className="ganadores">
              <h3>Seleccionados</h3>
              <p className="titular">
                <strong>Titular:</strong> {ganadoresHombresAdultos[0][0]}
              </p>
              <ul>
                {ganadoresHombresAdultos.slice(1).map((g, idx) => (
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
