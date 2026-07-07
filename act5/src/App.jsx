import { useState } from "react";
import "./App.css";
import RegistrationForm from "./components/Regform";
import StudentList from "./components/studlist";

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (name) => {
    if (name.trim() === "") return;
    setStudents([...students, name]);
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Student Directory</h1> <br>
      </br>
      <RegistrationForm addStudent={addStudent} />

      <h2><br></br>Registered Students</h2>

      {students.length === 0 ? (
        <p>No students registered.</p>
      ) : (
        <StudentList
          students={students}
          deleteStudent={deleteStudent}
        />
      )}

      <h3>Total Students: {students.length}</h3>
    </div>
  );
}

export default App;