import { useState } from 'react';
import Header from './Components/Header';
import AddStudentForm from './Components/AddStudentForm';
import StudentTable from './Components/StudentTable';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 78 },
    { id: 2, name: "Riya", score: 45 },
    { id: 3, name: "Karan", score: 90 }
  ]);

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: parseInt(score)
    };
    setStudents([...students, newStudent]);
  };

  const updateScore = (id, newScore) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, score: parseInt(newScore) } : s
    ));
  };

  return (
    <div className="app-container">
      <Header title="STUDENT SCOREBOARD" />
      <AddStudentForm onAdd={addStudent} />
      <StudentTable students={students} onUpdate={updateScore} />
    </div>
  );
}

export default App;