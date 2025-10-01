import React from 'react'
import TimesRangeSlider from './times-range-slider'
import { Typography ,Box} from '@mui/material'

export default function price() {
    
    const timesArr=[{
        
        location:'',
        startTime:'₨78,023',
        endTime:'₨2,180,935'
    },
]

  return (
    <>
    <Box p={1} sx={{marginTop:'-25px'}}>
    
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
