import { Divider, Typography,Box } from '@mui/material'
import React,{useState} from 'react'
import Checkbox from '@mui/material/Checkbox';


export default function Airlines() {
    const airlineArray=[
        {location:'Air Arabia',price:''},
        {location:'Azerbaijan Airlines',price:''},
        {location:'British Airways',price:'₨2,034,776'},
        {location:'China Southern',price:''},
        {location:'Emirates',price:'₨145,163'},
        {location:'Etihad Airways',price:''},
        {location:'flydubai',price:''},
        {location:'Fly Jinnah',price:''},
        {location:'flynas',price:''},
        {location:'Gulf Air',price:'₨129,260'},
        {location:'Jazeera Airways',price:'₨129,260'},
        {location:'JKuwait Airways',price:''},
        {location:'Oman Air',price:'₨148,329'},
        {location:'Pakistan International Airlines',price:'₨91,784'},
        {location:'Qatar Airways',price:''},
        {location:'SAUDIA',price:'₨191,300'},
        {location:'Serene Air',price:''},
        {location:'Turkish Airlines',price:''},
        {location:'Wizz Air Abu Dhabi',price:''},
        {location:'Multiple airlines',price:''},
    ]
    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
   
  return (
    <>
    <Box pl={1} mt='-10px'>
        <Box sx={{display:'flex',alignItems:'center',gap:1,}}>
            <Typography sx={{fontSize:'13px',fontWeight:'bold'}}>Select all </Typography>
            <Typography sx={{fontSize:'13px',fontWeight:'bold',}}>|</Typography>     
           <Typography sx={{fontSize:'13px',fontWeight:'bold'}}>Clear all</Typography>
        </Box>
        <Box>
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
                <div>
                    <span style={{fontSize:'12px',fontWeight:'bold'}}>{item.price}</span>
                </div>
            </li>))}
        </ul>
        </Box>

    </Box>
    </>
  )
}
