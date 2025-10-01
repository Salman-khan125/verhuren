import React from "react";
import { Box,Divider,Grid, Typography,Button } from '@mui/material'
import pia from '../../images/PK.png'
import Image from 'next/image'
import ShareIcon from '@mui/icons-material/Share';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
const FlightFilter = () => {
  const flightCard=[
    {startTime:'7:00 pm',endTime:'11:00 pm',totalTime:'3h 00m',from:'DXB',to:'ISB'},
    {startTime:'1:50 pm',endTime:'4:30 pm',totalTime:'3h 40m',from:'ISB',to:'DXB'}
    
  ]
  const arr=[1,2,3,4]
  return (
    <>
    <Box
      sx={{
        padding: "20px",
        boxShadow:
          "0px 5px 22px rgba(0, 0, 0, 0.04), 0px 0px 0px 0.5px rgba(0, 0, 0, 0.03);",
        background: "#fff",
        borderRadius: "10px",
        // border: "1px solid #F2F4F7",
        // height: "calc(100vh - 230px)",
        overFlowY: "auto",
        overflow: "hidden",
        
      }}
    >
      {arr.map((item)=>{
        return(
          <>
           <Grid container   sx={{width:'100%',boxShadow:5,p:2,my:2,border:'solid 3px #faeeee'}}>

<Grid sm={9} >
<Button sx={{color: "#1979c9", background: "#e6eefc"}} >Best</Button>
  {flightCard.map((item,ind)=>{
    return(
      <>
       <Grid container sx={{display:'flex',alignItems:'center',width:'100%',my:1}}>
    <Grid  item sm={2} sx={{display:'flex',justifyContent:'start',flexDirection:'column',alignItems:'center'}}>
      <Box >
      <Image src={pia} width={40}
height={40}  />
      </Box>
      <Box sx={{textAlign:'center'}}>
        <Typography sx={{fontSize:'12px',}}>Pakistan</Typography>
        <Typography sx={{fontSize:'12px',}}>International</Typography>
        <Typography sx={{fontSize:'12px',}}>Airlines</Typography>
      </Box>
    </Grid>
    <Grid item sm={6} sx={{display:'flex',justifyContent:'space-between',alignItems:'cener'}}>
    <Box sx={{flex:1}}>
      <Typography sx={{fontSize:'14px',fontWeight:'bold'}}>
       {item.startTime}
      </Typography>
      <Typography sx={{fontSize:'12px',}} >{item.from}</Typography>
    </Box>
    <Box sx={{flex:2,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
      <Divider sx={{width:'100px',borderBottomWidth: 2,background:'#8596a3'}} />
      <Typography sx={{fontSize:'12px',}}>nonStop</Typography>
    </Box>
    <Box sx={{flex:1}}>
      <Typography sx={{fontSize:'14px',fontWeight:'bold'}}>
        {item.endTime}
      </Typography>
      <Typography sx={{fontSize:'12px',}}>{item.to}</Typography>
    </Box>
    </Grid>
  <Grid sx={{display:'flex',justifyContent:'center',alignItems:'center'}} item sm={3}>
    <Typography sx={{fontSize:'14px',}}>{item.totalTime}</Typography>
  </Grid>
  </Grid>
      </>
    )
  })}
  
 
  

</Grid>
<Grid sm={3}>
  <ShareIcon/>
  <Box>
    <Box textAlign='end'>
      <Typography sx={{fontSize:'12',fontWeight:'bold'}}>Rs 89.956</Typography>
    </Box>
    <Box sx={{mt:2}}>
      <Typography sx={{fontSize:'13px'}}>kiwi.com</Typography>
     <Box sx={{display:'flex'}}> 
     <Button variant="contained" sx={{textTransform:'none',width:'80%'}}>View Deal</Button>
      <Button variant="contained" sx={{textTransform:'none',marginLeft:'3px'}}><KeyboardArrowDownIcon/></Button>
     </Box>
    </Box>
  </Box>
</Grid>
</Grid></>
        )
      })}

<Button sx={{width:'100%',backgroundColor:"#363f45",borderRadius:'8px',":hover": {  bgcolor: "black",    color: "white"   } }} variant="contained" >
        Success
      </Button>
    
    </Box>
    </>
  );
};

export default FlightFilter;
