import React from 'react'
import TimesRangeSlider from './times-range-slider'
import { Typography ,Box} from '@mui/material'
export default function Duration() {
  
    const timesArr=[{

        location:'Take-off Dubai (DXB)',
        startTime:'3h 25m',
        endTime:'57h 15m'
    },
    {
         
        location:'Layover',
        startTime:'0h 55m',
        endTime:'24h 00m'
    },
  
]

  return (
    <>
    <Box p={1} sx={{marginTop:'-25px'}}>
    <span style={{fontSize:'12px',color:'#079'}}>*  Rest</span>
    {timesArr.map(item=>
        <Box marginTop={2}>
        <Typography sx={{fontSize:"12px"}}>{item.location}</Typography>
        <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
           <Typography sx={{fontSize:"12px",fontWeight:'400'}}>{item.startTime}</Typography>
           <Typography sx={{fontSize:"12px",fontWeight:"400",mt:1}}>{item.endTime}</Typography>
        </Box>
        <TimesRangeSlider slide='duration'/>
    </Box>

    )}
    
   </Box>

    </>
  )
}
