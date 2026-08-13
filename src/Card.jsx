import React from 'react'

function card(prop) {
  return (
    <div>
      <a href={prop.ele.url}>
      <div className='h-40 w-40 overflow-hidden bg-white rounded-2xl'>
        <img className=' h-full w-full object-cover' src={prop.ele.download_url}alt=''></img>
        </div>
        <h1 className='pt-3 font-bold  '>{prop.ele.author}</h1>
        </a>
    </div>
  )
}

export default card
