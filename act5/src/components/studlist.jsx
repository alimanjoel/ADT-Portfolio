function StudentList({ students, deleteStudent }) {
  return (
    <ul>
      {students.map((student, index) => (
        <li key={index}>
          {student}
          <button onClick={() => deleteStudent(index)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default StudentList;