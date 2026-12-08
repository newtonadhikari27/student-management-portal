import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import './App.css';

// Key under which every student record is stored in the browser's LocalStorage
const STORAGE_KEY = 'sms-student-records';

// Builds a unique internal id for every student record.
// The internal id is used as the React key and to find records,
// while "studentId" is the business ID typed by the user.
const generateRecordId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

function App() {
  // ---------- Application state ----------
  const [students, setStudents] = useState([]); // list of all registered students
  const [studentToEdit, setStudentToEdit] = useState(null); // student being edited (null = add mode)
  const [searchTerm, setSearchTerm] = useState(''); // current search text
  const [message, setMessage] = useState(null); // feedback banner: { type: 'success' | 'error', text }

  // ---------- LocalStorage: load saved records once, when the app opens ----------
  useEffect(() => {
    try {
      const savedRecords = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(savedRecords) && savedRecords.length > 0) {
        setStudents(savedRecords);
      }
    } catch (error) {
      // Corrupted data should never crash the whole app
      console.error('Could not read saved student records:', error);
    }
  }, []);

  // ---------- LocalStorage: save the records every time the list changes ----------
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // ---------- Hide the feedback banner automatically after 4 seconds ----------
  useEffect(() => {
    if (!message) return undefined;
    const timerId = setTimeout(() => setMessage(null), 4000);
    return () => clearTimeout(timerId); // clean up the timer on re-render
  }, [message]);

  /**
   * Called by StudentForm with valid, non-duplicate data.
   * Adds a new student, or updates the one currently being edited.
   */
  const handleSaveStudent = (formData) => {
    if (studentToEdit) {
      // Update the existing record and leave edit mode
      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student.id === studentToEdit.id ? { ...student, ...formData } : student
        )
      );
      setStudentToEdit(null);
      setMessage({
        type: 'success',
        text: `Student "${formData.fullName}" was updated successfully.`,
      });
    } else {
      // Register a brand-new student
      const newStudent = { id: generateRecordId(), ...formData };
      setStudents((prevStudents) => [...prevStudents, newStudent]);
      setMessage({
        type: 'success',
        text: `Student "${formData.fullName}" was registered successfully.`,
      });
    }
  };

  /** Opens the form pre-filled with the chosen student's details. */
  const handleEditStudent = (student) => {
    setStudentToEdit(student);
    // Bring the form into view (useful on mobile, where it sits above the table)
    document
      .getElementById('student-form-card')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /** Deletes a student after asking the user for confirmation. */
  const handleDeleteStudent = (student) => {
    const isConfirmed = window.confirm(
      `Delete "${student.fullName}" (ID: ${student.studentId})?\nThis action cannot be undone.`
    );
    if (!isConfirmed) return;

    setStudents((prevStudents) =>
      prevStudents.filter((existing) => existing.id !== student.id)
    );
    // If the deleted student was open in the form, close edit mode too
    if (studentToEdit && studentToEdit.id === student.id) {
      setStudentToEdit(null);
    }
    setMessage({
      type: 'success',
      text: `Student "${student.fullName}" was deleted successfully.`,
    });
  };

  /**
   * Filters the students by name, student ID or email (case-insensitive).
   * An empty search term returns the full list.
   */
  const filteredStudents = students.filter((student) => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return true;
    return (
      student.fullName.toLowerCase().includes(term) ||
      student.studentId.toLowerCase().includes(term) ||
      student.email.toLowerCase().includes(term)
    );
  });

  return (
    <div className="app-container">
      <Navbar totalStudents={students.length} />

      <main className="main-content">
        {/* Success / error feedback banner */}
        {message && (
          <div className={`message-banner ${message.type}`} role="alert">
            {message.text}
          </div>
        )}

        <div className="content-grid">
          {/* Registration / edit form (left column) */}
          <StudentForm
            students={students}
            studentToEdit={studentToEdit}
            onSaveStudent={handleSaveStudent}
            onCancelEdit={() => setStudentToEdit(null)}
          />

          {/* Search + students table (right column) */}
          <StudentList
            students={filteredStudents}
            totalStudents={students.length}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            editingId={studentToEdit ? studentToEdit.id : null}
            onEditStudent={handleEditStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        </div>
      </main>

      <footer className="footer">
        Design and Developed by Newton Adhikari &copy; 2024. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
