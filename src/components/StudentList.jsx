/**
 * Search bar + table of registered students.
 *
 * Props:
 *  - students       : (already filtered) list of students to display
 *  - totalStudents  : total number of registered students (before filtering)
 *  - searchTerm     : current search text (controlled by App)
 *  - onSearchChange : updates the search text in App
 *  - editingId      : internal id of the student currently being edited (row highlight)
 *  - onEditStudent  : opens the form pre-filled with a student's details
 *  - onDeleteStudent: deletes a student after confirmation
 */

// Small magnifier icon for the search box
function SearchIcon() {
  return (
    <svg
      className="search-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.5" y2="16.5" />
    </svg>
  );
}

// Friendly illustration for the empty state
function EmptyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function StudentList({
  students,
  totalStudents,
  searchTerm,
  onSearchChange,
  editingId,
  onEditStudent,
  onDeleteStudent,
}) {
  const noStudentsAtAll = totalStudents === 0;

  return (
    <section className="card list-card">
      <div className="section-header">
        <h2>Registered Students</h2>
        <span className="count-badge">
          Showing {students.length} of {totalStudents}{' '}
          {totalStudents === 1 ? 'student' : 'students'}
        </span>
      </div>

      {/* Search box: live-filters by name, student ID or email */}
      <div className="search-box">
        <SearchIcon />
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, student ID or email..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search students"
        />
      </div>

      {students.length === 0 ? (
        /* Friendly empty-state messages */
        <div className="empty-state">
          <EmptyIcon />
          {noStudentsAtAll ? (
            <>
              <h3>No students registered yet</h3>
              <p>
                Use the registration form to add the first student. All records
                are saved automatically in your browser.
              </p>
            </>
          ) : (
            <>
              <h3>No matching students found</h3>
              <p>
                No student matches &quot;{searchTerm}&quot;. Try a different
                name, student ID or email.
              </p>
            </>
          )}
        </div>
      ) : (
        /* Students table (horizontally scrollable on small screens) */
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Student ID</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Course</th>
                <th>Gender</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr
                  key={student.id}
                  className={student.id === editingId ? 'row-highlight' : ''}
                >
                  <td className="cell-strong">{student.fullName}</td>
                  <td>{student.studentId}</td>
                  <td className="cell-break">{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.course}</td>
                  <td>{student.gender}</td>
                  <td className="cell-break cell-address">{student.address}</td>
                  <td className="actions-cell">
                    <button
                      type="button"
                      className="btn btn-edit btn-small"
                      onClick={() => onEditStudent(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-delete btn-small"
                      onClick={() => onDeleteStudent(student)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;
