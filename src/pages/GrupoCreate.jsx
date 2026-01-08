import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Styles from "./Formularios.module.css";

const GrupoCreate = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    turno: "",
    dias: "",
    estado: 0,
    horaInicio: "",
    horaFin: "",
  });

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    const inputValue = type === "checkbox" ? (checked ? "1" : "") : value;
    setFormData({
      ...formData,
      [name]:
        name === "dias" ? buildUpdatedDays(formData.dias, value) : inputValue,
    });
  };

  const buildUpdatedDays = (existingDays, toggledDay) => {
    if (existingDays.includes(toggledDay)) {
      return existingDays.replace(toggledDay, "");
    } else {
      return existingDays + toggledDay;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:5053/api/Grupo/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log("Solicitud enviada con éxito");
        // Puedes hacer algo aquí, como redireccionar o mostrar un mensaje de éxito
      } else {
        console.error("Error al enviar la solicitud");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };
  const history = useNavigate();

  return (
    <div className={Styles.box}>
      <form onSubmit={handleSubmit} className={Styles.form}>
        <div>
          <button onClick={() => history(-1)}>← Volver</button>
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
        <button type="submit">Enviar Solicitud</button>
      </form>
    </div>
  );
};

export default GrupoCreate;
