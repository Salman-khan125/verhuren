import React from 'react';
import { Grid, Typography, List, ListItem, ListItemIcon, ListItemText, Box, Paper } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import Image from 'next/image';

const GlobalComponent = ({ descriptionArray, title, cardImage }) => {
  const leftOrder = title === 'Get quality bookings quickly' ? 1 : 2;
  const rightOrder = title === 'Maintain full control over your property and finances' ? 1 : 2;

  return (
    <Grid container spacing={2} sx={{paddingTop:'5%'}}>
      {/* Left Section */}
      <Grid item xs={12} md={6} sx={{ order: leftOrder,backgroundColor: title === 'Maintain full control over your property and finances' ? '#f0f0f0' : 'inherit' }}>
        <Paper sx={{ display: 'flex', justifyContent: 'center', boxShadow: 'none',backgroundColor:'inherit' }}>
          <Box p={1} sx={{ width: '85%' }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              {title}
            </Typography>
            <List>
              {descriptionArray.map((item) => (
                <ListItem key={item} sx={{ marginBottom: '22px' }}>
                  <ListItemIcon>
                    <CheckCircleOutlineIcon sx={{ fontSize: '35px', color: 'black' }} />
                  </ListItemIcon>
                  <ListItemText primary={`List Item ${item}`} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Paper>
      </Grid>

      {/* Right Section */}
      <Grid item xs={12} md={6} sx={{ order: rightOrder,backgroundColor: title === 'Maintain full control over your property and finances' ? '#f0f0f0' : 'inherit'  }}>
        <Paper sx={{ padding: '10px 0px', boxShadow: 'none',backgroundColor:'inherit' }}>
          <Box p={2} sx={{display:'flex',justifyContent:title === 'Maintain full control over your property and finances'? 'center':'normal'}}>
            <Image src={cardImage.image} alt="Your Image" width={cardImage.width} height={cardImage.height} 
            />
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default GlobalComponent;
