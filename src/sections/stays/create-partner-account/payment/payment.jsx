import React from 'react'
import { Grid ,Box} from '@mui/material'
import ComissionPayment from './comission-payment'
import PaymentGuest from './paymentGuest'
import AvailibiltyToGuest from './availibilty-to-guest'
export default function Payment() {
  return (
    <>
    <Grid container spacing={2}>
    <Grid item xs={12} md={6} >
     <Box sx={{height:'100%'}}>
     <PaymentGuest/>
     </Box>
    </Grid>
    <Grid item xs={12} md={6} >
    <Box sx={{height:'100%'}}>
    <ComissionPayment/>    
     </Box>
    </Grid> 
    <Grid item xs={12}  >
    <AvailibiltyToGuest/>
    </Grid>
    
    
    </Grid>
    </>
  )
}
