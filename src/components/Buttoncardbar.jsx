import React from "react";
import { Link } from "react-router-dom";
import styles from "./Buttoncardbar.module.css";
import Cardbutton from "./Cardbutton";

const Buttoncardbar = () => {
  return (
    <div className={styles.bar}>
      <Link to="/Grupo">
        <Cardbutton
          imageUrl="https://cdn.pixabay.com/photo/2016/02/05/16/19/offices-1181385_960_720.jpg"
          imageAlt="Grupo"
          text="Grupo"
        />
      </Link>
      <Link to="/Curso">
        <Cardbutton
          imageUrl="https://cdn.pixabay.com/photo/2016/03/09/15/29/books-1246674_960_720.jpg"
          imageAlt="Cursos"
          text="Cursos"
        />
      </Link>
      <Link to="Alumno">
        <Cardbutton
          imageUrl="https://cdn.pixabay.com/photo/2017/10/11/17/46/book-2841867_960_720.jpg"
          imageAlt="Inscritos o alumnos"
          text="Alumnos"
        />
      </Link>
    </div>
  );
};

export default Buttoncardbar;
