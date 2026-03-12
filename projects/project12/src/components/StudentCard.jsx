import React from 'react'
import styles from './StudentCard.module.css'

function StudentCard({ student }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={student.image} alt={student.name} className={styles.studentImage} />
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.name}>{student.name}</h3>
        <p className={styles.department}>{student.department}</p>
        <hr className={styles.divider} />
        <div className={styles.details}>
          <p><strong>Roll No:</strong> {student.rollNo}</p>
          <p><strong>Enrollment:</strong> {student.enrollment}</p>
          <p><strong>CGPA:</strong> {student.cgpa.toFixed(2)}</p>
          <p><strong>Batch:</strong> {student.batch}</p>
          <p><strong>Age:</strong> {student.age}</p>
        </div>
      </div>
    </div>
  )
}

export default StudentCard