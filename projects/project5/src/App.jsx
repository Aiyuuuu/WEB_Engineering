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

  const [sortBy, setSortBy] = useState("None");
  const [filterSubject, setFilterSubject] = useState("Math");
  const [minMarks, setMinMarks] = useState("");
  const [maxMarks, setMaxMarks] = useState("");

  const deleteStudent = (rollNo) => {
    setStudents(students.filter(s => s.RollNo !== rollNo));
  };

  const filteredAndSortedStudents = students
    .filter((s) => {
      const marks = filterSubject === "Total" ? s.Math + s.Science : s[filterSubject];
      const min = minMarks === "" ? 0 : parseInt(minMarks);
      const max = maxMarks === "" ? 1000 : parseInt(maxMarks);
      return marks >= min && marks <= max;
    })
    .sort((a, b) => {
      if (sortBy === "None") return 0;
      const valA = sortBy === "Total" ? a.Math + a.Science : a[sortBy];
      const valB = sortBy === "Total" ? b.Math + b.Science : b[sortBy];
      return valB - valA; // Descending sort
    });

  return (
    <>
      <div className="controls">
        <div className="sort-control">
          <label>Sort By: </label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="None">None</option>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="Total">Total</option>
          </select>
        </div>
        <div className="filter-control">
          <label>Filter By: </label>
          <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="Total">Total</option>
          </select>
          <input
            type="number"
            placeholder="Min Marks"
            value={minMarks}
            onChange={(e) => setMinMarks(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max Marks"
            value={maxMarks}
            onChange={(e) => setMaxMarks(e.target.value)}
          />
        </div>
      </div>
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
          {filteredAndSortedStudents.map((obj) => (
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




