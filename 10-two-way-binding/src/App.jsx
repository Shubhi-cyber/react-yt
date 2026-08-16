import React, { useState } from 'react'

const App = () => {
  const [first, setfirst] = useState('')
  const submitHandler = (e)=> {
    e.preventDefault()
    console.log("form submitted by ",first)
    setfirst('')
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input type= "text" placeholder='Enter your name' value = {first}  onChange={(e)=> {
           setfirst(e.target.value);
        }}></input>
        <button  >Submit</button>
      </form>
    </div>
  )
}

export default App
