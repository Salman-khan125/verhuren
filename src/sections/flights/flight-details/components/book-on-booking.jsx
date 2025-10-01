import React from 'react'
import BoltIcon from '@mui/icons-material/Bolt';
import { Typography ,Box} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { pink } from '@mui/material/colors';
import Switch from '@mui/material/Switch';
const PinkSwitch = styled(Switch)(({ theme }) => ({
    '& .MuiSwitch-switchBase.Mui-checked': {
      color: pink[600],
      '&:hover': {
        backgroundColor: alpha(pink[600], theme.palette.action.hoverOpacity),
      },
    },
    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
      backgroundColor: pink[600],
    },
  }));
  const label = { inputProps: { 'aria-label': 'Color switch demo' } };

export default function BookOnBooking() {

  return (
    <>
    <Box sx={{marginTop:"-20px",pl:1}}>
        <BoltIcon/>
        <Typography sx={{marginTop:"15px",fontSize:"13px"}}>Show offers instantly </Typography>
        <Box sx={{display:'flex',justifyContent:'space-between',alignItems:"center",height:'15px'}}>
            <Box>
            <Typography sx={{fontSize:"13px"}}>bookable on</Typography>
            </Box>
            <Box>
            <Switch {...label} defaultChecked />
            </Box>
        </Box>
        <Typography sx={{fontSize:"13px"}}>Booking.com</Typography>
    </Box>

    </>
  )
}
