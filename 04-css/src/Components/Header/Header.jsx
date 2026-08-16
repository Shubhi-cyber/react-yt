import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  return (
    <div className={styles.header}>
      <h3>Sheryians</h3>
      <button className= {styles.Header}>Login</button>
    </div>
  )
}

export default Header
