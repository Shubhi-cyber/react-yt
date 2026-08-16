//advanced
import React from 'react'
import { useState } from 'react'

const App = () => {
  const [num, setnum] = useState({user:'rishi',age:14})



  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App
