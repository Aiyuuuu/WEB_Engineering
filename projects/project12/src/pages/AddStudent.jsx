import { useState } from 'react'
import styles from './AddStudent.module.css'

function AddStudent({ addStudent }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    enrollment: '',
    cgpa: '',
    age: '',
    batch: '',
    department: 'Software Engineering',
    image: '/assets/react.svg' // default image
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'rollNo' || name === 'age' || name === 'batch') ? 
      parseInt(value) : (name === 'cgpa' ? parseFloat(value) : value)
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addStudent(formData)
    alert('Student enrolled successfully!')
    setFormData({
      name: '', rollNo: '', enrollment: '', cgpa: '', age: '', batch: '', 
      department: 'Software Engineering', image: '/assets/react.svg'
    })
  }

  return (
    <div className={styles.addPage}>
      <div className={styles.formCard}>
        <header className={styles.header}>
          <h2 className={styles.title}>Enroll New Student</h2>
          <p className={styles.subtitle}>Enter student information to 
            add to the university database</p>
        </header>

        <form className={styles.studentForm} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <div className={styles.inputGroup}>
              <label>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} 
              placeholder="e.g. Bilal Khan" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Roll Number</label>
              <input type="number" name="rollNo" value={formData.rollNo} 
              onChange={handleChange} placeholder="e.g. 101" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Enrollment ID</label>
              <input type="text" name="enrollment" value={formData.enrollment} 
              onChange={handleChange} placeholder="e.g. SE-2022-001" required />
            </div>

            <div className={styles.inputGroup}>
              <label>CGPA</label>
              <input type="number" step="0.01" max="4" name="cgpa" value={formData.cgpa} 
              onChange={handleChange} placeholder="e.g. 3.85" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} 
              placeholder="e.g. 21" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Batch</label>
              <input type="number" name="batch" value={formData.batch} onChange={handleChange} 
              placeholder="e.g. 2022" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Department</label>
              <select name="department" value={formData.department} onChange={handleChange}>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Information Technology">Information Technology</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <label>Image URL</label>
              <input type="text" name="image" value={formData.image} onChange={handleChange} 
              placeholder="e.g. https://image-url.com" />
            </div>
          </div>

          <button type="submit" className={styles.submitBtn}>Enroll Student</button>
        </form>
      </div>
    </div>
  )
}

export default AddStudent