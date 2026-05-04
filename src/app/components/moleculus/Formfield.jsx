import React from 'react'
import Input from '../atoms/Input'

export default function Formfield({name,placeholder,onchange}) {
  return (
    <div>
      <Input 
     name={name}
     placeholder={placeholder}
     onchange={onchange} />
    </div>
  )
}
