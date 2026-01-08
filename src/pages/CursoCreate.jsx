import React, { useState } from 'react';

const FormularioCurso = () => {
  const [curso, setCurso] = useState({
    tipo: 'R.O.C.O',
    fechaInicio: '',
    fechaFin: '',
    nombre: '',
    resumen: '',
    detalle: '',
    estado: 'Activo',
    fk_Grupo: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurso({
      ...curso,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes hacer la llamada a tu API para crear el curso con los datos en el estado "curso"
    // Por ejemplo, usando fetch o axios
    fetch('tu_api_url/crear_curso', {
      method: 'POST',
      body: JSON.stringify(curso),
      headers: {'Content-Type': 'application/json',
      },
    })
    .then((response) => response.json())
    .then((data) => console.log('Curso creado:', data))
    .catch((error) => console.error('Error al crear el curso:', error));
    console.log('Curso a crear:', curso); // Simplemente imprimirá el objeto "curso" en la consola
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="tipo">Tipo:</label>
        <select id="tipo" name="tipo" value={curso.tipo} onChange={handleChange}>
          <option value="Regular">Regular</option>
          <option value="Extensión">Extensión</option>
          <option value="R.O.C.O">R.O.C.O</option>
          <option value="CAE">CAE</option>
          <option value="Extramuro">Extramuro</option>
        </select>
      </div>
      <div>
        <label htmlFor="fechaInicio">Fecha de Inicio:</label>
        <input
          type="date"
          id="fechaInicio"
          name="fechaInicio"
          value={curso.fechaInicio}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="fechaFin">Fecha de Fin:</label>
        <input
          type="date"
          id="fechaFin"
          name="fechaFin"
          value={curso.fechaFin}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="nombre">Nombre:</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={curso.nombre}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="resumen">Resumen:</label>
        <textarea
          id="resumen"
          name="resumen"
          value={curso.resumen}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label htmlFor="detalle">Detalle:</label>
        <textarea
          id="detalle"
          name="detalle"
          value={curso.detalle}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="estado">Estado:</label>
        <select id="estado" name="estado" value={curso.estado} onChange={handleChange}>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>
      <div>
        <label htmlFor="fk_Grupo">Grupo:</label>
        <input
          type="number"
          id="fk_Grupo"
          name="fk_Grupo"
          value={curso.fk_Grupo}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Crear Curso</button>
    </form>
  );
};

export default FormularioCurso;
