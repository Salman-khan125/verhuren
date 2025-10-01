import { Divider, Typography,Box } from '@mui/material'
import React,{useState} from 'react'
import Checkbox from '@mui/material/Checkbox';

export default function GlobalList({globalArray}) {
    const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

  return (
    <>
     <ul style={{listStyle:'none',padding:'0px',margin:"0px",display:'flex',flexDirection:'column',justifyContent:'start'}}>
            {globalArray ? globalArray.map((item,ind)=>(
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
            </li>)):''}
        </ul>
    </>
  )
}
