import React, { useEffect, useState } from 'react'

const App = () => {
  function aChanging () {
    console.log('a is changing')
  }

  function bChanging(){
    console.log('b is changing')
  }
  const [a, seta] = useState(0)
  const [b, setb] = useState(0)

  useEffect(function (){
    aChanging()
  }, [a])

  useEffect(function (){
    bChanging()
  },[b])
  return (
    <div>
      <h1>A is {a}
      </h1>
      <h1>B is {b}</h1>
     <button onClick={() => {
      seta(a+3)
     }}>change A</button>
     <button onClick={() => {
      setb(b+5)
     }}>change B</button>
    </div>
  )
}

export default App
