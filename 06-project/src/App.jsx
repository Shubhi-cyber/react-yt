import React from 'react'
import Page2 from './Components/Page2/Page2'
import Page1 from './Components/Page1/Page1'

const App = () => {
  const users = [
    {
      img : 'https://plus.unsplash.com/premium_photo-1675713554219-222b21eb19f3?w=1400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMGdpcmx8ZW58MHx8MHx8fDA%3D',

      intro : '',
      tag : 'Satisfied'
    },
    {
      img : 'https://plus.unsplash.com/premium_photo-1663040518652-9bc24a06df88?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro : '',
      tag : 'Undeserved'
    },
    {
      img : 'https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro : '',
      tag : 'Underbanked'
    },
     {
      img : 'https://images.unsplash.com/photo-1585554414787-09b821c321c0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro : '',
      tag : 'Underwear'
    }
  ]
  return (
    <div>
      <Page1 users ={users} />
      <Page2 />
    </div>
  )
}

export default App
