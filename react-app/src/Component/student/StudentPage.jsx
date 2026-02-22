import React from "react";

const StudentPage = ({ students }) => {
  return (
    <div>
      <h2>Student List</h2>
      {students.map((s, index) => (
        <p key={index}>
          {s.name} - {s.rollNo}
        </p>
      ))}
    </div>
  );
};

export default StudentPage;