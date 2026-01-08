import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../pages/TableFormat.css";
import AddButton from "../components/AddButton";
import DeleteButton from "../components/DeleteButton";
import EditButton from "../components/EditButton";

const CursoCrud = () => {
  const [data, setData] = useState([]);
  const [searchWord, setSearchWord] = useState("");
  const [filter, setFilter] = useState([]);
  const history = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5053/api/Curso")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setFilter(data);
      })
      .catch((error) => console.log("Error:", error));
  }, []);

  const searching = () => {
    const result = data.filter((item) =>
      item.nombre.toLowerCase().includes(searchWord.toLowerCase())
    );
    // Additional filters if needed for your course entity
    setFilter(result);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  return (
    <div>
      <h1>Cursos</h1>
      <div className="filters">
        <div className="inputContainer">
          <input
            type="text"
            value={searchWord}
            onChange={(evento) => setSearchWord(evento.target.value)}
            placeholder="Buscar por Nombre"
          />
          <button className="search" onClick={searching}>Buscar</button>
          <AddButton className="add" text="Agregar Curso" route="/Curso/Create" />
        </div>
      </div>
      <div>
        <button className= "back" onClick={() => history(-1)}>Volver</button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Fecha Inicio</th>
            <th>Fecha Fin</th>
            <th>Resumen</th>
            <th>Cuota</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filter.map((item) => (
            <tr key={item.id_curso} className={styles.highlight}>
              <td>{item.nombre}</td>
              <td>{formatDate(item.fechaInicio)}</td>
              <td>{formatDate(item.fechaFin)}</td>
              <td>{item.resumen}</td>
              <td>{item.cuota}</td>
              <td>{item.estado}</td>
              <td id="actions"><DeleteButton/> <EditButton/></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CursoCrud;
