import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import AddStudent from './pages/AddStudent'
import StudentList from './pages/StudentList'
import StudentCards from './pages/StudentCards'
import Navbar from './components/Navbar'
import initialStudents from './data/students.json'

function App() {
  const [students, setStudents] = useState(initialStudents)

  const addStudent = (newStudent) => {
    setStudents(prev => [...prev, newStudent])
  }

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/addStudent' element={<AddStudent addStudent={addStudent} />} />
          <Route path='/studentList' element={<StudentList students={students} />} />
          <Route path='/studentProfiles' element={<StudentCards students={students} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
