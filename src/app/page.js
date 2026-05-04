"use client"


import React, { useState } from 'react'
import Button from './components/atoms/Button'
import Productsection from './components/organisms/Productsection'
import Formsection from './components/organisms/Formsection'

export default function page() {

  // product
  const products=[
    {id:1,title:"shirt",price:"2000"},
   {id:2,title:"jeans",price:"2500"},
  {id:3,title:"jacket",price:"5000"},
  ]

  // toggle statte

  const[show,setshow]= useState(false)

  // Form state
  const[formdata,setformdata]=useState({
    name:"",
    email:"",
})

   // onchange
const handlechange =(e)=>{
  setformdata({
    ...formdata,
    [e.target.name]:e.target.value

  })
 }


  // submit
const handleSubmit=(e)=>{
  e.preventDefault()
  console.log(formdata)
  alert("Form Submitted !")
}
  return (
    <div>
      <h1 className='text-2xl font-bold pb-2'>Atomic design project</h1>

      {/* Button */}

      <Button
      text="Toggle Message"
      onclick={()=>setshow(!show)} />

      {show && (
<p className='text-green-600 mt-2'>
  Hello this is toggle state
</p>
      )}

      {/* product and form section */}
<h2 className='mt-6'>Products</h2>
<Productsection products={products}/>


<h2>Contact form</h2>
<Formsection 
formdata={formdata}
handlechange={handlechange}
handlesubmit={handleSubmit}/>
    </div>
  )
}
