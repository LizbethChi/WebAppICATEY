import React, { useState } from "react";
import Styles from './DeleteButton.module.css'

const DeleteButton = ({ itemId, endPoint, onDelete }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = () => {
    setIsLoading(true);
    fetch(`http://localhost:5053/api/${endPoint}/${itemId}`, {
      method: "DELETE"
    })
      .then((response) => response.json())
      .then(() => {
        setIsLoading(false);
        onDelete();
      })
      .catch((error) => {
        setIsLoading(false);
        console.error("Error deleting item:", error);
      });
  };

  return (
    <div>
      <button className={Styles.eliminar} onClick={handleDelete} disabled={isLoading}>
        {isLoading ? "Eliminando..." : ""}
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24"><path fill="white" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
      </button>
    </div>
  );
};

export default DeleteButton;
