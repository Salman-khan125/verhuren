import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { countries } from './selecterData';

export default function CountrySelect() {
  const handleClick = () => {
    alert('clicked');
  };

  return (
    <Autocomplete
      id="country-select-demo"
      fullWidth
      options={countries}
      autoHighlight
      getOptionLabel={(option) => `${option.label} (${option.phone})`}
      renderOption={(props, option) => (
        <Box
          component="li"
          sx={{
            '& > img': { mr: 2, flexShrink: 0 },
            cursor: 'pointer',
          }}
          onClick={() => handleClick(alert('clecked'))}
          {...props}
        >
          <img
            loading="lazy"
            width="20"
            srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
            src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
            alt=""
          />
          {option.label} ({option.code}) +{option.phone}
        </Box>
      )}
      renderInput={(params) => (
        <TextField
                sx={{
                  '& .MuiFormLabel-root': {
                    fontSize: '0.8rem',
                    padding:"0px"
                  },
                  marginTop:"7px"

                }}
          {...params}
          label="Choose a country"
          inputProps={{
            ...params.inputProps,
            autoComplete: 'new-password',
            height: '14px',fontSize:"12px"
          }}
        />
      )}
    />
  );
}
