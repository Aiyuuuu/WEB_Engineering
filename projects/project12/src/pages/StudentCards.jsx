import StudentCard from '../components/StudentCard'
import styles from './StudentCards.module.css'

function StudentCards({ students }) {
  return (
    <div className={styles.cardsPage}>
      <header className={styles.header}>
        <h2 className={styles.title}>Student Profiles</h2>
        <p className={styles.subtitle}>Showing all enrolled 
          students at University Portal</p>
      </header>
      
      <div className={styles.cardsGrid}>
        {students && students.map((student) => (
          <StudentCard key={student.rollNo} student={student} />
        ))}
      </div>
    </div>
  )
}

export default StudentCards