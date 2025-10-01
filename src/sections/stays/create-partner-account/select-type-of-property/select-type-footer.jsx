import React from 'react';
import { Grid, Box, CardMedia, CardContent, Typography, TextField, Button } from '@mui/material';
import Image from 'next/image';
import inbox from '../../../../assets/stays/trending/inbox.png'
const YourComponent = () => {
  return (
    <>
    <Typography marginLeft={2} variant='h6'>Where's your property located?
</Typography>
    <Grid container spacing={2} p={2} >
      {/* First Grid: Input Fields */}
      
      <Grid item xs={6} >
        <div style={{marginTop:"20px"}}>
          <Typography   variant='p'  gutterBottom>
          Street address
          </Typography>
          <TextField label="Street Address" InputProps={{ style: { fontSize:"12px" } }}  // Adjust the height as needed
           fullWidth
           sx={{
             '& .MuiFormLabel-root': {
               fontSize: '0.8rem',
               padding:"0px"
             },
        }}  />
        </div>
        <div style={{marginTop:"20px"}}>
          <Typography  variant='p'  gutterBottom>
          Address line 2
          </Typography>
          <TextField label="Address line" InputProps={{ style: { fontSize:"12px" } }}  // Adjust the height as needed
           fullWidth
           sx={{
             '& .MuiFormLabel-root': {
               fontSize: '0.8rem',
               padding:"0px"
             },
             marginTop:"7px"}}  />
        </div>
        <div style={{marginTop:"20px"}}>
          <Typography  variant='p'  gutterBottom>
          Country/Region
          </Typography>
          <TextField label="Country/region" InputProps={{ style: { fontSize:"12px" } }}  // Adjust the height as needed
           fullWidth
           sx={{
             '& .MuiFormLabel-root': {
               fontSize: '0.8rem',
               padding:"0px"
             },
             marginTop:"7px"}}  />
        </div>
        <div style={{marginTop:"20px"}}>
          <Typography  variant='p'  gutterBottom>
          City
          </Typography>
          <TextField label="khan" InputProps={{ style: { fontSize:"12px" } }}  // Adjust the height as needed
           fullWidth
           sx={{
             '& .MuiFormLabel-root': {
               fontSize: '0.8rem',
               padding:"0px"
             },
             marginTop:"7px"}}  />
        </div>
        <div style={{marginTop:"20px",}}>
          <Typography  variant='p'  gutterBottom>
          Zip code
          </Typography><br />
          <TextField label="Zip code" InputProps={{ style: { fontSize:"12px" } }}  // Adjust the height as needed
           
           sx={{
             '& .MuiFormLabel-root': {
               fontSize: '0.8rem',
               padding:"0px"
             },
             marginTop:"7px"
             ,
             }}  />
        </div>
      </Grid>

      {/* Second Grid: Card with Image, Title, and Description */}
      <Grid item xs={6} >
        <Grid container border={1} xs={12} >
          <Grid item xs={3} p={2} >
            <Image  src={inbox} style={{width:'80px',height:"50px"}}/>
          </Grid>
          
          <Grid xs={9}>
          <CardContent fullWidth>
            <Typography variant="h6" component="div">
            Your Address Matters
            </Typography>
            <Typography sx={{fonsize:'10px'}} variant="body2" color="text.secondary">
            Make sure you enter the full address of your property including building name, number, etc. Based on the info you provide, we might send a letter to verify this address.
            </Typography>
          </CardContent>
          </Grid>
        </Grid>
      </Grid>
      
    </Grid>
    
    </>
  );
};

export default YourComponent;
