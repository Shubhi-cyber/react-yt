import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [data, setdata] = useState([])
  const [index, setindex] = useState(1)
  const getData = async() => {
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
 setdata(response.data)
}

useEffect(function (){
  getData()
}, [index])


let printData = <h3 className='text-gray-400 text-xs absolute transalte-x-1/2 transalte-y-1/2 top-1/2 left-1/2 '>'Loading...'</h3>
  if (data.length > 0){
    printData = data.map(function (elem,idx){
      return  <div key = {idx} className='w-44'>
       <a href = {elem.url} target = "_blank">
         <div className='h-40 w-44 overflow-hidden rounded-xl bg-white'>
         <img className= 'h-full w-full object-cover' src = {elem.download_url} alt= ""></img>
         </div>
         <h2 className='mt-2 text-lg'>{elem.author}</h2>
       </a>
      </div>
    })
  }
  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <div className='flex flex-wrap gap-4'> 
        {printData}
      </div>

      <div className='flex justify-center gap-6 items-center p-4'>
        <button onClick= {() => {
          if(index>1){
            setindex(index-1)
          }
        }}className='bg-amber-500 text-sm text-black px-4 py-2 rounded font-bold'>Prev</button>
        <h4>Page{index}</h4>
        <button onClick = {()=> {
          setindex(index+1)
        }} className='bg-amber-500 text-sm text-black px-4 py-2 rounded font-bold'>Next</button>
      </div>
    </div>
  )
}


export default App ;

