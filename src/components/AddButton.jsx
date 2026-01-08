import React from 'react'
import { useNavigate } from 'react-router-dom';
import styles from './AddButton.module.css';

const AddButton = (prop) => {
  const nav = useNavigate();
  return (
    <div>
      <style>
        
      </style>
      {/* este boton sera reutilizable para navegacion */}
      {/* TODO: agregar un icono al componente */}
        <button className={styles.addButton} onClick={()=> nav(prop.route)}>{prop.text}</button>
    </div>
  )
}

export default AddButton