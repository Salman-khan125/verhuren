import { Box, Grid, Switch, Typography } from '@mui/material'
import React from 'react'

const label = { inputProps: { 'aria-label': 'Switch demo' } };
const AccidentalBooking = () => {
  return (
    <Box sx={{borderRadius:2, backgroundColor:'white',height:'100%',padding:'0px',boxShadow:4}}>
    <Grid container >
      <Grid item xs={12}>
        <Box p={2}>
        <Box sx={{textAlign:'start',display:'flex',justifyContent:'space-between',}}>
            <Typography variant='h5'>Protect Against Accedntal Bookings</Typography>
            <Switch {...label} defaultChecked />
           
        </Box>
        <Typography  >To save you time handling accidental bookings, we automatically waive
             cancellation fees for guests who cancel within the first 24 hours of a booking 
             being made. You can change this period of time later in your property management platform.
            </Typography>
        </Box>
      </Grid>
    </Grid>
  </Box>
  )
}

export default AccidentalBooking
