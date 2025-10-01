import React from 'react'
import GlobalList from './globalList/globalList'
export default function TransporationType() {
    const transpotationArray=[
        {location:'Flights',price:''},
        {location:'Flights + buses',price:' ₨124,43'}
        ]
  return (
   <>
   <GlobalList globalArray={transpotationArray} />
   </>
  )
}
