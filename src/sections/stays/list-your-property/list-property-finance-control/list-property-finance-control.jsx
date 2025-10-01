import React from 'react'
import male from '../../../../assets/stays/trending/male.png'
import GlobalComponent from '../list-property-Global-component/list-property-Globale-Component'

import { Global } from '@emotion/react'
export default function FinanceControl() {
    const cardImage={
        image:male,
        width:'500',
        height:'360'
    }
    const descriptionArray=[
        'For extra reassurance, we’ll facilitate damage payment requests on your behalf in case of damage up to €/$/£500',
        'Receive protection against liability claims from guests and neighbors up to €/£/$1,000,000 for every reservation'

    ]
  return (
    <>
    <GlobalComponent descriptionArray={descriptionArray} 
    title={'Maintain full control over your property and finances'} 
    cardImage={cardImage}/>
    
    </>
  )
}
