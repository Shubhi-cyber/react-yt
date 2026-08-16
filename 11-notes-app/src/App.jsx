import React, { useState } from 'react'

const App = () => {

const [title, settitle] = useState('')
const [first, setfirst] = useState('')
const [task, settask] = useState([])
  const submitHandler = (e) => {
   e.preventDefault()
   const copytask = [...task];
   copytask.push({title,first})
   settask(copytask)

   
   settitle('')
   setfirst('')
  }

  const deleteNote = (idx)=>{
   const copytask = [...task];

   copytask.splice(idx,1)
   settask(copytask)
  }

  
  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form className='flex lg:w-1/2 flex-col gap-5 p-10' onSubmit = { (e) => {
        submitHandler(e)
      }}>
          <h1 className='text-3xl font-bold'>Add Notes</h1>
{/*pehla input for heading*/}
           <input type = 'text' placeholder = 'enter task' className='px-5 py-2 outline-none border-2 rounded' value = {title} onChange={(e) => {
           settitle(e.target.value)
           }}></input>
{/*detailed waala input */}
           <textarea className='px-5 py-2 border-2 outline-none rounded h-20' type = 'text' placeholder='write details' value = {first} onChange={(e) => {
            setfirst(e.target.value)
           }}></textarea>

           <button className='bg-white text-black active:scale-95 px-5 outline-none py-2 rounded'>Add notes</button>

      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10'>

        <h1 className='text-3xl font-bold'>Recent notes</h1>

        <div className='flex h-[90%] overflow-auto mt-6 justify-start gap-5 flex-wrap'>
          {task.map(function(elem,idx){
            return  <div key={idx} className='h-52 w-40 rounded-xl bg-white p-4 flex flex-col items-start relative '>
              <div> 
                <h3 className='text-black p-4 leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='text-black mx-4 leading-tight text-medium mt-3'>{elem.first}</p> 
              </div>
              <button onClick = {() => {
                deleteNote(idx)
                }} className='w-full mt-auto bg-red-600 text-white rounded-2xl cursor-pointer active:scale-95 p-2 font-bold'>Delete</button>
             
            </div>
          })}
         
        </div>
       
      </div>
    </div>
  )
}

export default App
