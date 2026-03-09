import './App.css'
import StudentList from './components/StudentList'

function App() {
  const students = ["Ayan", "Anas", "Hashir", "Javeria", "Arham"]

  return (
    <>
    <h3>Student List:</h3>
    <StudentList students = {students} />
    </>
  )
}
export default App
