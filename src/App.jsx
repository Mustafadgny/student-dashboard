import { useState } from 'react';
import './styles/lab-styles.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Ali', grade: 85 },
    { id: 2, name: 'Siti', grade: 72 },
    { id: 3, name: 'Rahim', grade: 55 },
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');

  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const filteredStudents = students.filter((student) => {
    const passCheck = filter === 'all'
      ? true
      : filter === 'pass'
        ? student.grade >= 60
        : student.grade < 60;

    const nameCheck = student.name.toLowerCase().includes(searchTerm.toLowerCase());

    return passCheck && nameCheck;
  });

  const visibleStudents = filteredStudents.sort((a, b) => {
    if (sortOrder === 'desc') {
      return b.grade - a.grade;
    } else {
      return a.grade - b.grade;
    }
  });

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      <StudentForm onAdd={addStudent} students={students} />

      { }
      <StudentControls
        filter={filter}
        setFilter={setFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      { }
      {visibleStudents.length === 0 && searchTerm !== '' ? (
        <p className="no-data">No students match "{searchTerm}"</p>
      ) : (
        <StudentList students={visibleStudents} onDelete={deleteStudent} />
      )}
    </div>
  );
}

export default App;