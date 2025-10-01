"use client"
import React from 'react'
import { MuiTelInput } from 'mui-tel-input'

export default  PhoneCmmponent = () => {
  const [phone, setPhone] = React.useState('')

  const handleChange = (newPhone) => {
    setPhone(newPhone)
  }

  return (
    <MuiTelInput value={phone} onChange={handleChange} />
  )
}
