import styles from './StudentList.module.css'

function StudentList({ students }) {
  return (
    <div className={styles.listPage}>
      <header className={styles.header}>
        <h2 className={styles.title}>All Students List</h2>
        <p className={styles.subtitle}>Tabular view of all enrolled university students</p>
      </header>

      <div className={styles.tableContainer}>
        <table className={styles.studentTable}>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Department</th>
              <th>Enrollment</th>
              <th>CGPA</th>
              <th>Batch</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {students && students.map((student) => (
              <tr key={student.rollNo}>
                <td>{student.rollNo}</td>
                <td className={styles.studentName}>
                  <img src={student.image} alt="" className={styles.miniAvatar} />
                  {student.name}
                </td>
                <td>{student.department}</td>
                <td>{student.enrollment}</td>
                <td className={styles.cgpa}>{student.cgpa.toFixed(2)}</td>
                <td>{student.batch}</td>
                <td>{student.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentList