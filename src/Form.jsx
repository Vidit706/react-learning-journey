import React from 'react'
import { useState } from 'react'

const Form = () => {
    const [name, setName] = useState("")
    const [greeting, setGreeting] = useState("")

    const handleSubmit = ()=>{
        setGreeting(`Hello, ${name} 👋`)
    }
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <input type="text" placeholder='Enter your Name' value={name} onChange={(e)=>setName(e.target.value)} />
      <button onClick={handleSubmit}>greet me</button>
      <h3>{greeting}</h3>
    </div>
  )
}

export default Form
