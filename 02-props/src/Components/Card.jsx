import React from 'react'

const Card = (props) => {
  return (
          <div className='card'>
            <img src='https://images.unsplash.com/photo-1773332611528-566f16120979?w=1400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8'></img>
            <h1>{props.user},{props.age}</h1>
            <p>Lorem, ipsum dolor.</p>
            <button>View Profile</button>
          </div>
  )
}

export default Card
