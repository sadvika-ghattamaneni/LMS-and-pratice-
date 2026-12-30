import React, { useState } from "react";

import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";

import students from "./Student";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div>
      <Header />

      <main className="container">
        <h2>Student Records</h2>

        <StudentList
          students={students}
          onSelect={handleStudentSelect}
        />
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <StudentDetails
          student={selectedStudent}
          onClose={handleCloseModal}
        />
      </Modal>
    </div>
  );
}

export default App;
