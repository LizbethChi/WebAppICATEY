import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";

import styles from "../pages/TableFormat.css";
import AddButton from "../components/AddButton";
import DeleteButton from "../components/DeleteButton";
import EditButton from "../components/EditButton";

const Grupocrud = () => {
  const [data, setData] = useState([]);
  const [searchWord, setSearchWord] = useState("");
  const [filter, setFilter] = useState([]);
  const [searchTime, setSearchTime] = useState("");
  const history = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5053/api/Grupo")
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
    if (searchTime !== "") {
      const timeResult = result.filter((item) =>
        item.horaInicio.toLowerCase().includes(searchTime.toLowerCase())
      );
      setFilter(timeResult);
    } else {
      setFilter(result);
    }
  };
  const exportToExcel = () => {
    const filteredData = filter.map((item) => ({
      Nombre: item.nombre,
      Turno: item.turno,
      Dias: item.dias,
      Estado: item.estado,
      Horario: `${item.horaInicio} - ${item.horaFin}`,
    }));
  
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Grupos");
  
    XLSX.writeFile(workbook, "grupos.xlsx");
  };
  

  return (
    <div>
      <h1>Grupos</h1>
      <div className="filters">
      <div className="inputContainer">
      <input
        type="text"
        value={searchWord}
        onChange={(evento) => setSearchWord(evento.target.value)}
        placeholder="Buscar por Nombre"
      />
      <input
        type="text"
        value={searchTime}
        onChange={(evento) => setSearchTime(evento.target.value)}
        placeholder="Buscar por Horario"
      />
      <button className="search" onClick={searching}>Buscar</button>
      <AddButton className= "add" text="Agregar Grupo" route="/Grupo/Create" />
      </div>
      </div>
      <div>
        <button className="back" onClick={()=> history(-1)}>← Volver</button>
        <button className="back" onClick={exportToExcel}>Exportar a Excel</button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Turno</th>
            <th>Dias</th>
            <th>Estado</th>
            <th>Horario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filter.map((item) => (
            <tr key={item.id_grupo} className={styles.highlight}>
              <td>{item.nombre}</td>
              <td>{item.turno}</td>
              <td>{item.dias}</td>
              <td>{item.estado}</td>
              <td>
                {item.horaInicio} - {item.horaFin}
              </td>
              <td id="actions"><DeleteButton/> <EditButton route="/Grupo/Edit/" id = {item.id_grupo}/></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Grupocrud;
