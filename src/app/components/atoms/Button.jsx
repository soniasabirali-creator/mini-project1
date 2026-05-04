import React from 'react'

export default function Button({text,onclick}) {
  return (
    <div>
      <button onClick={onclick} className='bg-blue-500 text-white px-4 py-2'>{text}</button>
    </div>
  )
}
