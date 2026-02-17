import React from 'react'
const Cars=[
  {
    name:""
  }
]
function car() {
  return (
    <div>
       <h1>Car Info</h1>
       {
        Cars.map((car,index)=> {
          <article key={index}>
            <log src={car.url} height={150} width={150}/>
            <p>{car.name}</p>
            <p>{car.color}</p>
          </article>
        })
      }
    </div>
  )
}

export default car
