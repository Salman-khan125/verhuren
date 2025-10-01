import React from 'react'
import TimesRangeSlider from './times-range-slider'
import { Typography ,Box} from '@mui/material'
export default function Times() {
    const timesArr=[{
        location:'Take-off Dubai (DXB)',
        startTime:'Wed 2:00 AM',
        endTime:'1:45 PM'
    },
    {
        location:'Take-off Islamabad (ISB)',
        startTime:'Thu 12:30 AM',
        endTime:'11:30 PM'
    },
    {
        location:'Landing Islamabad (ISB)',
        startTime:'Wed 7:00 AM',
        endTime:'Fri 9:00 PM'
    },
    {
        location:'Landing Dubai (DXB)',
        startTime:'Thu 3:00 AM',
        endTime:'Fri 10:00 PM'
    }
    
]



  return (
   <>
   <Box p={1} sx={{marginTop:'-25px'}}>
    <span style={{fontSize:'12px',color:'#079'}}>*  Rest</span>
    {timesArr.map(item=>
        <Box marginTop={3}>
        <Typography sx={{fontSize:"12px"}}>{item.location}</Typography>
        <Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
           <Typography sx={{fontSize:"12px",fontWeight:'400'}}>{item.startTime}</Typography>
           <Typography sx={{fontSize:"12px",fontWeight:"400",mt:1}}>{item.endTime}</Typography>
        </Box>
        <TimesRangeSlider/>
    </Box>

    )}
    
   </Box>
   </>
  )
}
