import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students, onSelect }) {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default StudentList;
