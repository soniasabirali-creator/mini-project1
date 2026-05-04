import React from 'react'

export default function Input({name,placeholder,onchange}) {
  return (
    <div>
      <input name={name}
      placeholder={placeholder}
      onChange={onchange}
      className='border p-2 w-full' />
    </div>
  )
}
