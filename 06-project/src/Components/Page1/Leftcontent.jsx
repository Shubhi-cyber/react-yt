import React from 'react'
import { MoveUpRight } from 'lucide-react'

const Leftcontent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3 '>
      <div className='p-4'>
        <h1 className=' mb-7 text-5xl font-bold'>Prospective <br /> <span> Customer</span><br />Segmentation</h1>
        <p className='text-xl font-medium mt-10 text-gray-700'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Enim culpa possimus accusamus debitis eligendi. Veritatis corporis modi autem ut cupiditate.</p>
      </div>
      <div>
      <MoveUpRight  size = {50} />
         </div>
    </div>
  )
}

export default Leftcontent
