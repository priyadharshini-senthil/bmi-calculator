import React from "react";

const StudentCard = ({ student }) => {
  return (
    <div>
      <h3>{student.name}</h3>
      <p>Roll No: {student.rollNo}</p>
    </div>
  );
};

export default StudentCard;