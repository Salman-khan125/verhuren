import React from 'react'
import GlobalList from './globalList/globalList'
export default function BookingSites() {
    const transpotationArray=[
        {location:'Airlines',price:''},
        {location:' British Airways',price:' '},
        {location:'BudgetAir',price:' ₨95,346'},
        {location:'eDreams',price:'₨156,005'},
        {location:'Emirates',price:'₨148,857 '},
        {location:' Gulf Air',price:' '},
        {location:' Jazeera Airways',price:' '}, 
        {location:'Kiwi.com',price:'₨91,280'},

        ]
  return (
    <>
    <GlobalList globalArray={transpotationArray} />
    </>
  )
}
