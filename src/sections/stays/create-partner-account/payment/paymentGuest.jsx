"use client"
import React,{useState} from 'react'
import { Box, Container, Grid, Typography,Checkbox } from '@mui/material'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function paymentGuest() {
    const [testCheckYes,SetTestCheckYes]=useState(false)
    const [testCheckNO,SetTestCheckNO]=useState(false)

    const handleTestCheckYes=(val)=>{
             if(val){
                SetTestCheckYes(val);
                SetTestCheckNO(!val);
             }else{
                SetTestCheckYes(val)
             }
    };
    const handleTestCheckNo=(val)=>{
        if(val){
            SetTestCheckYes(!val);
            SetTestCheckNO(val);
         }else{
            SetTestCheckNO(val)
         }
    };
  return (
    <>
    
    <Box sx={{padding:"0%",height:'100%',}} >
        
          <Box  boxShadow={4} sx={{width:'100%',height:'100%',background:'white'}} >
            <Box p={2}> 
              <Typography variant='h6'>Guest Payment Options</Typography>
          <Typography sx={{fontSize:'12px',my:1}}>Can you charge credit cards at the property?</Typography>
           
           <Box sx={{display:'flex',alignItems:"center",width:"80%",gap:2}}>
          <div style={{display:'flex',alignItems:"center",width:"25%",border:'solid 1px gray'}}>
            <Checkbox
             label="CheckCircleIcon"
             icon={<RadioButtonUncheckedIcon />}
             checkedIcon={<CheckCircleIcon />}
             onChange={(e,val)=>{handleTestCheckYes(val)}}
             checked={testCheckYes}  />
            <Typography
            
             variant="body1">Yes</Typography>
          </div>
          <div style={{display:'flex',alignItems:'center',width:'25%',border:'solid 1px gray'}}>
            <Checkbox
            onChange={(e,val)=>{handleTestCheckNo(val)}}
             label="CheckCircleIcon"
             icon={<RadioButtonUncheckedIcon />}
             checkedIcon={<CheckCircleIcon />}
             checked={testCheckNO}  />
            <Typography variant="body1">No</Typography>
          </div>
         
          </Box>

          <Typography sx={{fontSize:'12px',my:1}}>We will inform guests that you only accept cash.
</Typography>
          </Box>
         </Box>
        
    </Box>
    </>
  )
}
