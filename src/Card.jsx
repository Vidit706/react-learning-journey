import React from 'react'

const Card = (props) => {
  return (
    <div style={{border: "1px solid black", padding: "10px", margin: "10px"}}>
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  )
}

export default Card



// border: "1px solid black", padding: "10px", margin: "10px"