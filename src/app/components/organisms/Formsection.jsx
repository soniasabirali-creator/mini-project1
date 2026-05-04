import React from 'react'
import Formfield from '../moleculus/Formfield'
import Button from '../atoms/Button'

export default function Formsection({formdata,handlechange,handlesubmit}) {
  return (
    <div>
      <form onSubmit={handlesubmit}
      className='flex flex-col gap-3 mt-4 w-full md:w-1/2'>
        <Formfield
        name="name"
        placeholder="Enter Email"
        value={formdata.email}
        onchange={handlechange}
        />
               
                <Formfield
                name="name"
                placeholder="Enter Email"
                value={formdata.email}
                onchange={handlechange}
                />
                <Button text="Submit"type="Submit"/>
 </form>
    </div>
  )
}
