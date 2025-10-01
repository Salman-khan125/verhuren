import { Typography,Box, Grid } from '@mui/material'
import React,{useState} from 'react'
import Checkbox from '@mui/material/Checkbox';

export default function LayoverAirport() {
    const DubaiAirports=[
        {locations:[
            'Baku (GYD)'
        ],Title:'Azerbaijan'},
        {locations:[
            {city:'Manama (BAH)'}
        ],Title:'Bahrain'},
        {locations:[
            {city:'Guangzhou (CAN)'},
           {city: 'Shenzhen (SZX)'},{city:'Ürümqi (URC)'},{city:'Wuhan (WUH)'}

        ],Title:'Chine'},
        {locations:[
            {city:'Kuwait City (KWI)'}
        ],Title:'Kuwait'},
        {locations:[
            {city:'Ürümqi (URC)'}
            
        ],Title:'Oman'},
        {locations:[
            {city:'Karachi (KHI)',},
            {city:'Sukkur (SKZ)'}
        ],Title:'Pakistan'},
        {locations:[
            {city:'Doha (DOH)',}
           
        ],Title:'Qatar'},
        {locations:[
            {city:'Dammam (DMM)'},
       {city:' Jeddah (JED)'},
        {city:'Riyadh (RUH)'},
           
        ],Title:'Saudi Aribia'},
        {locations:[
            {city:'Istanbul (IST)'},
           
        ],Title:'Turkey'},
        {locations:[
            {city:'Abu Dhabi (AUH)'},
           
        ],Title:'United Arab Emirates'},
        {locations:[
            {city:'London (LHR)'},
           
        ],Title:'United Kingdom'},
       ]
       const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
       
      
  return (
    <>
  <Box>
    <ul style={{ listStyle: 'none', padding: '0px', margin: '0px', display: 'flex', flexDirection: 'column', justifyContent: 'start' }}>
      {DubaiAirports.map((item, ind) => (
        <React.Fragment key={ind}>
          <Typography sx={{ fontSize: '13px', fontWeight: 'bold', pl: 2,marginTop:1.4 }}>{item.Title}</Typography>

          {item.locations.map((City, cityIndex) => (
            <li
              key={cityIndex}
              style={{
                width: '100%',
                height: '30px',
                display: 'flex',
                cursor: 'pointer',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '5px',  // Adjust the spacing as needed
              }}
            >
              <Grid container>
                <Grid item sm={12} fullWidth sx={{ display: 'flex', alignItems: 'center', justifyContent: 'start', color: '#47a0f1', width: '100%' }}>
                  <Checkbox {...label} defaultChecked />
                  <Typography sx={{ fontSize: '12px', fontWeight: 'bold' }}>
                    {City.city}
                  </Typography>
                </Grid>
              </Grid>
            </li>
          ))}
        </React.Fragment>
      ))}
    </ul>
  </Box>
</>

  )
}
