import React from 'react'
import Productcard from '../moleculus/Productcard'

export default function Productsection({products=[]}) {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-3'>
      {products.map((item)=>(
        <Productcard
        key={item.id}
        title={item.id}
        price={item.price}/>
      ))}
    </div>
  )
}
