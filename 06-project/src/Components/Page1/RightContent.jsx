import React from 'react'
import RightCard from './RightCard'
import {MoveRight} from 'lucide-react'
import RightCardContent from './RightCardContent'

const RightContent = (props) => {
  console.log(props.users)
  return (
    <div  className='h-full flex rounded-4xl overflow-auto flex-nowrap gap-10 p-4 w-2/3'>
      {props.users.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
      })}
    </div>
  )
}

export default RightContent
