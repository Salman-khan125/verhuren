"use client"
import React from 'react'
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import IconButton from '@mui/material/IconButton';

import { InputAdornment,FormControl, Typography } from '@mui/material';

export default function PasswordInputField({label}) {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };
  return (
   <>
   <div style={{textAlign:'start'}}>
   
   <FormControl fullWidth sx={{ marginTop:"30px" }} variant="outlined">
    <InputLabel htmlFor="outlined-adornment-password" sx={{fontSize:"12px",fontWeight:"bold"}}>{label}</InputLabel>
          <OutlinedInput
          sx={{height:'45px',fontWeight:'bold'}}
           fullWidth
            id="outlined-adornment-password"
            type={showPassword ? 'text' : 'password'}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
          </FormControl>
   </div>
   </>
  )
}
