import React from 'react'
import styles from './Cardbutton.module.css'

const Cardbutton = (prop) => {
  return (
    <div className={styles.button}>
        <img src={prop.imageUrl} alt={prop.imageAlt} />
        <p>{prop.text}</p>
    </div>
  )
}

export default Cardbutton