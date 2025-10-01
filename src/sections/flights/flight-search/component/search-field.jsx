import * as React from 'react';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import FlightIcon from '@mui/icons-material/Flight';

export default function SearchField({text}) {
  return (
    <Paper
      component="form"
      sx={{ height:'100%', display: 'flex', alignItems: 'center',background:'transparent',boxShadow:'none'}}
    >
     {text=='To'?<Divider sx={{heght:'100%',fontWeight:'500' }} orientation="vertical" />:''}
      <IconButton sx={{ p: '10px' }} aria-label="menu">
        <FlightIcon />
      </IconButton>
      <InputBase
        sx={{ ml: 1, flex: 1 ,background:"transparent"}}
        placeholder={text}
        inputProps={{sx:{background:'transparent'}}}
        
        
      />
      
      
    </Paper>
  );
}
