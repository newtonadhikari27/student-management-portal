/**
 * Simple top navigation bar.
 * Receives the total number of registered students as a prop
 * and shows it inside a small live counter badge.
 */
function Navbar({ totalStudents }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          {/* Small graduation-cap icon */}
          <svg
            className="navbar-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 9.5 12 4.5 2 9.5l10 5 10-5z" />
            <path d="M6.5 11.8v4.7c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8v-4.7" />
            <path d="M22 9.5v5" />
          </svg>
          <h1>Student Management System</h1>
        </div>

        <span className="navbar-badge">
          {totalStudents} {totalStudents === 1 ? 'Student' : 'Students'} Registered
        </span>
      </div>
    </header>
  );
}

export default Navbar;
