import { Grid, Paper, Typography, Box } from '@mui/material';
import PartnerNavbar from './partner-navbar'
import MyComponent from './partner-navbar-card'

function PartnerHeader() {
  

  return (
    <div style={{ backgroundColor: '#47a0f1', width: '100%', height: '60vh' }}>
      <PartnerNavbar />

      <Grid container spacing={2}>
        {/* Left Section (Text) */}
        <Grid item sm={12} md={7}>
          <Paper sx={{ backgroundColor: 'transparent', boxShadow: 'none' }}>
            <Box p={2} sx={{ padding: { xs: '5%', sm: "5%",md:'10% 30% 10% 2%',lg:'10%'} }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: 'white' }}>
              Welcome back, JHON Doe!
              </Typography>
              <Typography varient="h5" style={{ fontWeight: 'bold', color: 'white', marginTop: '10px' }}>
              It can take as little as 15 minutes to finish your listing – click "Continue" to start where you left off              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Right Section (Image) */}
        <Grid item sm={12} md={5}>
          <Box p={2}>
            <MyComponent/>
          </Box>
        </Grid>
      </Grid>
    </div>
  );
}

export default PartnerHeader;

