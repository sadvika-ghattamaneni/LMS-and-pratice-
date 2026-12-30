import React from "react";

function StudentDetails({ student, onClose }) {
  if (!student) return null;

  return (
    <div>
      <h2 id="modal-title">Student Details</h2>

      <div className="details">
        <p>
          <strong>Name:</strong> {student.name}
        </p>

        <p>
          <strong>Register Number:</strong>
          {student.registerNumber}
        </p>

        <p>
          <strong>Department:</strong>
          {student.department}
        </p>

        <p>
          <strong>CGPA:</strong> {student.cgpa}
        </p>

        <p>
          <strong>Academic Status:</strong>
          <span className="status">
            {student.status}
          </span>
        </p>
      </div>

      <button onClick={onClose} autoFocus>
        Close
      </button>
    </div>
  );
}

export default StudentDetails;
