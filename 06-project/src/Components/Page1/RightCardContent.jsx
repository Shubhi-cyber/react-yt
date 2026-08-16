import React from 'react'
import {MoveRight} from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        <h2 className='bg-white h-12 w-12 rounded-full text-xl font-semibold flex justify-center items-center' >{props.id+1}</h2>
        <div>
           <p className='text-lg text-white leading-normal mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis ad, esse blanditiis fugit in eum placeat facere rerum corrupti fuga</p>
          <div className='flex justify-between'>
          <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full '>{props.tag}</button>
          <button className='bg-blue-600 text-white font-medium px-4 py-2 rounded-full' > <MoveRight /> </button>
        </div>
        </div>
      </div>
  )
}

export default RightCardContent
