import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Styles from "./Formularios.module.css";

const GrupoEdit = () => {
  const { id } = useParams(); // Obtener el ID del grupo desde los parámetros de la URL
  const history = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    turno: "",
    dias: "",
    estado: 0,
    horaInicio: "",
    horaFin: "",
  });

  useEffect(() => {
    // Obtener los datos del grupo por su ID y establecerlos en el estado formData
    fetch(`http://localhost:5053/api/Grupo/${id}`)
      .then(response => response.json())
      .then(data => setFormData(data))
      .catch(error => console.error('Error:', error));
  }, [id]);


  const buildUpdatedDays = (existingDays, toggledDay) => {
    if (existingDays.includes(toggledDay)) {
      return existingDays.replace(toggledDay, '');
    } else {
      return existingDays + toggledDay;
    }
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    const inputValue = type === 'checkbox' ? (checked ? 1 : 0) : value;

    setFormData({
      ...formData,
      [name]: inputValue,
    });
  };

  // const handleInputChange = (event) => {
  //   const { name, value, type, checked } = event.target;
  //   const inputValue = type === 'checkbox' ? (checked ? '1' : '') : value;
  //   setFormData({
  //     ...formData,
  //     [name]: name === 'dias' ? buildUpdatedDays(formData.dias, value) : inputValue,
  //   });
  // };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    try {
      const response = await fetch(`http://localhost:5053/api/Grupo/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
  
      if (response.ok) {
        console.log('Grupo actualizado con éxito');
      } else {
        console.error('Error al actualizar el grupo');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };
  

  return (
    <div className={Styles.box}>
      <form onSubmit={handleSubmit} className={Styles.form}>
        <div>
          <button  className="back" onClick={() => history(-1)}>← Volver</button>
        </div>
        <div>
          <label>
            Nombre:
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <div>
          <label>
            Turno:
            <select
              name="turno"
              value={formData.turno}
              onChange={handleInputChange}
            >
              <option value="">Selecciona un turno</option>
              <option value="matutino">Matutino</option>
              <option value="vespertino">Vespertino</option>
            </select>
          </label>
        </div>
        <div className={Styles.days}>
          <p>Días:</p>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Lunes"
              checked={formData.dias.includes("Lunes")}
              onChange={handleInputChange}
            />
            Lu
          </label>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Martes"
              checked={formData.dias.includes("Martes")}
              onChange={handleInputChange}
            />
            Ma
          </label>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Miércoles"
              checked={formData.dias.includes("Miércoles")}
              onChange={handleInputChange}
            />
            Mi
          </label>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Jueves"
              checked={formData.dias.includes("Jueves")}
              onChange={handleInputChange}
            />
            Ju
          </label>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Viernes"
              checked={formData.dias.includes("Viernes")}
              onChange={handleInputChange}
            />
            Vi
          </label>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Sábado"
              checked={formData.dias.includes("Sábado")}
              onChange={handleInputChange}
            />
            S
          </label>
          <label>
            <input
              type="checkbox"
              name="dias"
              value="Domingo"
              checked={formData.dias.includes("Domingo")}
              onChange={handleInputChange}
            />
            D
          </label>
        </div>
      
        <div>
          <label>
            Estado:
            <input
              type="checkbox"
              name="estado"
              checked={formData.estado === 1}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <div>
          <label>
            Hora de inicio:
            <input
              type="text"
              name="horaInicio"
              value={formData.horaInicio}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <div>
          <label>
            Hora de fin:
            <input
              type="text"
              name="horaFin"
              value={formData.horaFin}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <button type="submit">Actualizar Grupo</button>
        <button className={Styles.cancelar}onClick={() => history(-1)}>Cancelar</button>
      </form>
    </div>
  );
};

export default GrupoEdit;
