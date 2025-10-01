import { Divider, Typography,Box } from '@mui/material'
import React,{useState} from 'react'
import Checkbox from '@mui/material/Checkbox';
export default function FlightQuality() {
    const airlineArray=[
        {location:'Show Duplicate Codeshares'},
        {location:'Show Wi-Fi flights'},
        {location:'Show Hacker Fares¹'},
        {location:'Show red-eyes'},
        {location:'Show 382 longer flights'},
        {location:'Show flights with self-transfers'},
    ]
    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
   
  return (
    <>
    <Box pl={1} mt='-10px'>
        
        <ul style={{listStyle:'none',padding:'0px',margin:"0px",display:'flex',flexDirection:'column',justifyContent:'start'}}>
            {airlineArray.map((item,ind)=>(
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
                
            </li>))}
        </ul>
        </Box>

    
    </>
  )
}
