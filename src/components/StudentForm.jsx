import { useEffect, useState } from 'react';

// Courses offered in the registration dropdown
const COURSE_OPTIONS = [
  'B.Tech - Computer Science',
  'B.Tech - Information Technology',
  'B.Tech - Electronics & Communication',
  'B.Tech - Mechanical',
  'B.Tech - Civil',
  'B.Sc - Computer Science',
  'B.Sc - Information Technology',
  'BCA',
  'MCA',
  'B.Com',
  'BBA',
  'MBA',
];

// Shape of an empty form; also used to reset the form after submitting
const EMPTY_FORM = {
  fullName: '',
  studentId: '',
  email: '',
  phone: '',
  course: '',
  gender: '',
  address: '',
};

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

/**
 * Validates one registration attempt.
 * Returns an object of field errors; an empty object means every field is valid.
 */
function validateStudent(formData, students, studentToEdit) {
  const errors = {};
  const fullName = formData.fullName.trim();
  const studentId = formData.studentId.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const address = formData.address.trim();

  // Full name: required, at least 3 characters, letters/spaces/.-' only
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 3) {
    errors.fullName = 'Full name must be at least 3 characters long.';
  } else if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(fullName)) {
    errors.fullName =
      'Full name may only contain letters, spaces, dots, apostrophes and hyphens.';
  }

  // Student ID: required, and must not belong to another student (case-insensitive)
  if (!studentId) {
    errors.studentId = 'Student ID is required.';
  } else {
    const isDuplicate = students.some(
      (student) =>
        student.studentId.toLowerCase() === studentId.toLowerCase() &&
        (!studentToEdit || student.id !== studentToEdit.id) // ignore the record being edited
    );
    if (isDuplicate) {
      errors.studentId =
        'This Student ID is already registered. Please use a different one.';
    }
  }

  // Email: required and must look like name@example.com
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';
  }

  // Phone: required, exactly 10 digits
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone = 'Phone number must be exactly 10 digits.';
  }

  // Course: required
  if (!formData.course) {
    errors.course = 'Please select a course.';
  }

  // Gender: required
  if (!formData.gender) {
    errors.gender = 'Please select a gender.';
  }

  // Address: required, at least 5 characters
  if (!address) {
    errors.address = 'Address is required.';
  } else if (address.length < 5) {
    errors.address = 'Address must be at least 5 characters long.';
  }

  return errors;
}

/**
 * Registration / edit form.
 *
 * Props:
 *  - students       : full list, used here to check for duplicate Student IDs
 *  - studentToEdit  : student currently being edited, or null in add mode
 *  - onSaveStudent  : called with clean form data once validation passes
 *  - onCancelEdit   : called when the user cancels an edit
 */
function StudentForm({ students, studentToEdit, onSaveStudent, onCancelEdit }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(studentToEdit);

  // When "Edit" is clicked, fill the form with that student's details;
  // when editing is cancelled or finished, clear the form back to empty.
  useEffect(() => {
    if (studentToEdit) {
      setFormData({
        fullName: studentToEdit.fullName,
        studentId: studentToEdit.studentId,
        email: studentToEdit.email,
        phone: studentToEdit.phone,
        course: studentToEdit.course,
        gender: studentToEdit.gender,
        address: studentToEdit.address,
      });
      setErrors({});
    } else {
      setFormData(EMPTY_FORM);
      setErrors({});
    }
  }, [studentToEdit]);

  /** Keeps formData in sync with every input and clears that field's error while typing. */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));

    // Remove the error message for this field as soon as the user edits it
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
  };

  /** Validates on submit; only passes the data upward when everything is valid. */
  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateStudent(formData, students, studentToEdit);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Send the clean data to App.jsx (which saves it and shows a success message)
    onSaveStudent({
      fullName: formData.fullName.trim(),
      studentId: formData.studentId.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      course: formData.course,
      gender: formData.gender,
      address: formData.address.trim(),
    });
  };

  return (
    <section className="card form-card" id="student-form-card">
      <div className="section-header">
        <h2>{isEditing ? 'Edit Student Details' : 'Register New Student'}</h2>
      </div>

      {isEditing && (
        <p className="editing-note">
          Updating <strong>{studentToEdit.fullName}</strong> (ID:{' '}
          {studentToEdit.studentId})
        </p>
      )}

      {/* Summary banner shown while validation errors are on screen */}
      {Object.keys(errors).length > 0 && (
        <div className="message-banner error form-banner" role="alert">
          Please fix the highlighted fields below.
        </div>
      )}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="fullName">
            Full Name <span className="required">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'input-error' : ''}
          />
          {errors.fullName && <p className="field-error">{errors.fullName}</p>}
        </div>

        {/* Student ID */}
        <div className="form-group">
          <label htmlFor="studentId">
            Student ID <span className="required">*</span>
          </label>
          <input
            id="studentId"
            name="studentId"
            type="text"
            placeholder="e.g. STU-1024"
            value={formData.studentId}
            onChange={handleChange}
            className={errors.studentId ? 'input-error' : ''}
          />
          {errors.studentId && <p className="field-error">{errors.studentId}</p>}
        </div>

        {/* Email Address */}
        <div className="form-group">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. rahul@example.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        {/* Phone Number */}
        <div className="form-group">
          <label htmlFor="phone">
            Phone Number <span className="required">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="e.g. 9876543210"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'input-error' : ''}
          />
          {errors.phone && <p className="field-error">{errors.phone}</p>}
        </div>

        {/* Course */}
        <div className="form-group">
          <label htmlFor="course">
            Course <span className="required">*</span>
          </label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            className={errors.course ? 'input-error' : ''}
          >
            <option value="">-- Select a course --</option>
            {COURSE_OPTIONS.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
          {errors.course && <p className="field-error">{errors.course}</p>}
        </div>

        {/* Gender */}
        <div className="form-group">
          <span className="group-label">
            Gender <span className="required">*</span>
          </span>
          <div className="gender-group">
            {GENDER_OPTIONS.map((option) => (
              <label key={option} className="gender-option">
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={formData.gender === option}
                  onChange={handleChange}
                />
                {option}
              </label>
            ))}
          </div>
          {errors.gender && <p className="field-error">{errors.gender}</p>}
        </div>

        {/* Address */}
        <div className="form-group">
          <label htmlFor="address">
            Address <span className="required">*</span>
          </label>
          <textarea
            id="address"
            name="address"
            rows={3}
            placeholder="e.g. 12, MG Road, Bengaluru - 560001"
            value={formData.address}
            onChange={handleChange}
            className={errors.address ? 'input-error' : ''}
          />
          {errors.address && <p className="field-error">{errors.address}</p>}
        </div>

        {/* Submit / Cancel */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary btn-block">
            {isEditing ? 'Update Student' : 'Submit'}
          </button>
          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary btn-block"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
