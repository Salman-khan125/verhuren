import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import { Box } from '@mui/material';

export default function ControlledRadioButtonsGroup() {
  const [value, setValue] = React.useState('female');

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <FormControl sx={{pl:2,pt:1}}>
      <FormLabel id="demo-controlled-radio-buttons-group" sx={{fontWeight:'bold',fontSize:'14px'}}>Model</FormLabel>
      <RadioGroup
        aria-labelledby="demo-controlled-radio-buttons-group"
        name="controlled-radio-buttons-group"
        value={value}
        onChange={handleChange}
      >
        <FormControlLabel value="female" sx={{height:'20px',fontSize:'12px',marginTop:'5px'}} control={<Radio />} 
        label={
             <Box component="div" fontWeight='bold' fontSize={12}>
                Include
              </Box>
        } />
        <FormControlLabel value="male" sx={{height:'20px',my:'5px',fontSize:'12px'}}  control={<Radio />} 
        label={
            <Box component="div" fontWeight='bold' fontSize={12}>
               Exclude
             </Box>
       }/>
      </RadioGroup>
    </FormControl>
  );
}
