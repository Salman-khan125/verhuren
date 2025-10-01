import { Typography,Box } from '@mui/material'
import React,{useState} from 'react'
import Checkbox from '@mui/material/Checkbox';


export default function Airports() {

    const DubaiAirports=[
        {location:'DXB: Dubai Intl',price:'₨91,784'},
        {location:'SHJ: Sharjah',price:'₨120,112'},
        {location:'Etihad Bus Station',price:''},
       ]
       const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

  return (
    <>
    <Box>
    <Box>
    <div style={{display:'flex',alignItems:'center',justifyContent:'start',color:'#47a0f1',}}>
                <Checkbox {...label} defaultChecked />
                <Typography sx={{fontSize:'12px',fontWeight:'bold'}}>
                    NonStop
                </Typography>
                </div>
    </Box>
    <Box>
        <Typography sx={{fontSize:'13px',fontWeight:'bold',pl:2}}>Dubai</Typography>
        <ul style={{listStyle:'none',padding:'0px',margin:"0px",display:'flex',flexDirection:'column',justifyContent:'start'}}>
            {DubaiAirports.map((item,ind)=>(
            <li
            key={ind}
             style={{
                width:'100%',
                height:'25px',
                display:'flex'
             ,cursor:'pointer', 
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
    <Box>
    <Typography sx={{fontSize:'13px',fontWeight:'bold',pl:2}}>Islamabad</Typography>
   <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
   <div style={{display:'flex',alignItems:'center',justifyContent:'start',color:'#47a0f1',}}>
                <Checkbox {...label} defaultChecked />
                <Typography sx={{fontSize:'12px',fontWeight:'bold'}}>
                ISB: Islamabad Intl
                </Typography>
                </div>
                <div>
                    <span style={{fontSize:'12px',fontWeight:'bold'}}>₨91,784</span>
                </div>
   </Box>
    </Box>
    </Box>
    </>
  )
}
