import React from 'react'
import Navbar from './Navbar'
import Page1content from './Page1content'
import { MoveUpRight } from 'lucide-react'
import {MoveRight} from 'lucide-react'



const Page1 = (props) => {
  console.log();
  return (
    <div className='h-screen w-full'>
      <Navbar />
      <Page1content users = {props.users} />
      
    </div>
  )
}

export default Page1
