import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.user.url}>
        <div className='h-72 w-72 overflow-hidden'>
          <img 
            src={props.user.download_url} 
            alt="Image" 
            className='h-full w-full rounded-lg object-cover' 
          />
        </div>
        <h2>{props.user.author}</h2>
      </a>
    </div>
  )
}

export default Card