import { Divider, Typography,Box } from '@mui/material'
import React,{useState} from 'react'
import Checkbox from '@mui/material/Checkbox';
import ControlledRadioButtonsGroup from './aircraft-radio-icon'
export default function Aircraft() {
    const aircraftArray=[
        {location:'Narrow-body jet'},
        {location:'Other'},
        {location:'Wide-body jet'},
        {location:'Airbus A320neo'},
        {location:'Airbus A330neo'},
        {location:'Airbus A350'},
        {location:'Airbus A380'},
        {location:'Boeing 737 MAX'},
        {location:'Boeing 777'},
        {location:'Boeing 787'},
        {location:'Other'},

    ]
 
    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
   
  return (
    <>
    <Box pl={1} mt='-10px'>
        
        <ul style={{listStyle:'none',padding:'0px',margin:"0px",display:'flex',flexDirection:'column',justifyContent:'start'}}>
            {aircraftArray.map((item,ind)=>(
            <>
            <li
            key={ind}
             style={{
                width:'100%',
                display:'flex',
                height:'25px',
             cursor:'pointer', 
             justifyContent:'space-between',
             alignItems:"center",
             }}>
                <div style={{display:'flex',alignItems:'center',justifyContent:'start',color:'#47a0f1',}}>
                <Checkbox {...label} defaultChecked />
                <Typography sx={{fontSize:'12px',fontWeight:'bold'}}>
                  {item.location}
                </Typography>

                </div>
                
                
            </li>
            {ind==2?<div>
                <ControlledRadioButtonsGroup/>
            </div>:''}
            </>
            ))}

        </ul>
        </Box>

    
    </>
  )
}
