import React from 'react'
import GlobalList from './globalList/globalList'
export default function Cabin() {
    const transpotationArray=[
        {location:'Basic Economy',price:'₨149,899'},
        {location:'Economy',price:' ₨86,884'},
        {location:'Business',price:' ₨580,068'},
        {location:'Mixed',price:''}
        ]

  return (
    <>
    <GlobalList globalArray={transpotationArray} />
    </>
  )
}
