
import styles from "./Home.module.css"
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className={styles.homeContainer}>
      <section className={styles.hero}>
        <h1>Welcome to the University Portal</h1>
        <p>Manage students, view profiles, and track academic records all in one place.</p>
        <div className={styles.heroButtons}>
          <Link to="/addStudent" className={styles.primaryBtn}>Enroll New Student</Link>
          <Link to="/studentList" className={styles.secondaryBtn}>View All Students</Link>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featureCard}>
          <h3>Easy Enrollment</h3>
          <p>Quickly add new students to the system with our intuitive enrollment form.</p>
        </div>
        <div className={styles.featureCard}>
          <h3>Student Database</h3>
          <p>Maintain a comprehensive list of all students with easy access to their details.</p>
        </div>
        <div className={styles.featureCard}>
          <h3>Profile Management</h3>
          <p>View detailed visual profiles for every student in the university.</p>
        </div>
      </section>
    </div>
  )
}

export default Home