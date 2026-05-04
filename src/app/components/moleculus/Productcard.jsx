import React from 'react'

export default function Productcard({title,price}) {
  return (
    <div className='border p-4 rounded shadow'>
      <h3>{title}</h3>
      <p>{price}</p>
    </div>
  )
}
