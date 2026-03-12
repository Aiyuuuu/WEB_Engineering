import React from 'react'
import styles from './Navbar.module.css'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>University Portal</Link>
      <div className={styles.navLinks}>
        <Link to="/addStudent" className={styles.navButton}>Add Student</Link>
        <Link to="/studentList" className={styles.navButton}>Student List</Link>
        <Link to="/studentProfiles" className={styles.navButton}>Student Profiles</Link>
      </div>
    </nav>
  )
}

export default Navbar