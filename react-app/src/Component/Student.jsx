import React from 'react'

function Student(props) {
  return (
    <div>
        <h1>Student Info</h1>
        <p>Name:{props.Name}</p>
        <p>Department:{props.dept}</p>
        <p>Year:{props.year}</p>      
    </div>
  )
}

export default Student
