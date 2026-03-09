import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { RollNo: 1, Name: "Ayan", Math: 95, Science: 92 },
    { RollNo: 2, Name: "Fatima", Math: 72, Science: 62 },
    { RollNo: 3, Name: "Hassan", Math: 91, Science: 65 },
    { RollNo: 4, Name: "Amira", Math: 88, Science: 89 },
    { RollNo: 5, Name: "Bilal", Math: 79, Science: 85 },
    { RollNo: 6, Name: "Zara", Math: 96, Science: 94 },
    { RollNo: 7, Name: "Ahmed", Math: 74, Science: 88 },
    { RollNo: 8, Name: "Hira", Math: 92, Science: 71 },
    { RollNo: 9, Name: "Kamran", Math: 82, Science: 87 },
    { RollNo: 10, Name: "Saira", Math: 68, Science: 62 },
  ]);

  const deleteStudent = (rollNo) => {
    setStudents(students.filter(s => s.RollNo !== rollNo));
  };

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Math</th>
            <th>Science</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((obj) => (
            <tr key={obj.RollNo}>
              <td>{obj.RollNo}</td>
              <td>{obj.Name}</td>
              <td>{obj.Math}</td>
              <td>{obj.Science}</td>
              <td>{obj.Math + obj.Science}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteStudent(obj.RollNo)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;




