import React from 'react'
import Leftcontent from './Leftcontent'
import RightContent from './RightContent'
import { MoveUpRight } from 'lucide-react'
import {MoveRight} from 'lucide-react'

const Page1content = (props) => {
  return (
    <div className='py-8 flex gap-10 items-center h-[90vh] px-16'>
      <Leftcontent />
      <RightContent  users = {props.users} />

    </div>
  )
}

export default Page1content
