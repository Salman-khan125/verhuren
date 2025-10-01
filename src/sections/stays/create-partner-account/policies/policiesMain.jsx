import React from 'react'
import Cancellations from './cancelllation/cancellation'
import AccidentalBooking from './accidentalBooking/accidentalBooking'
import GuestAT from './guestAt/guestAt'
import Children from './children/children'
import Pets from './pets/pets'
import MinimumStay from './minimumStay/minimumStay'
import { Container,Typography,Button,Box ,Grid} from '@mui/material'
export default function policiesMain() {
  return (
    <>
    <div style={{borderStyle:'none',textAlign:'start'}}>
        <Typography variant='h4' fontWeight="bold">Policies</Typography>
        <Typography mb={2} >Spacify some basic policies. Do you alow children or pets? How flexible are you with Cancellations?</Typography>
        </div>
    <Grid container spacing={2} >
        <Grid item sx={12} md={6} >
          <Box sx={{height:'100%',padding:'0%',boxShadow:4}}>
          <Cancellations/>
          </Box>
          </Grid>
          <Grid item sx={12} md={6} >
          <GuestAT/>
          </Grid>
          <Grid item sx={12} md={6} >
          <Box sx={{height:'100%',padding:'0%'}}>
          <AccidentalBooking />
          </Box>
          </Grid>
          <Grid item sx={12} md={6} >
          <Children/>
          </Grid>
          <Grid item sx={12} md={6} >
          <Pets/>
          </Grid>
          <Grid item sx={12} md={6} >
          <Box sx={{height:'100%',padding:'0%'}}>
          <MinimumStay/>
          </Box>
          </Grid>
    </Grid>
    
    </>
  )
}
