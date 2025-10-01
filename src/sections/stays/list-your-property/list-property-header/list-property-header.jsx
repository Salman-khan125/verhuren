import HeaderCard from "./list-property-header-card";
import ListPropertyNavbar from "./list-property-navbar";
import { Grid, Paper, Typography, Box } from "@mui/material";
import ChangingText from "./text-animation";

function ListPopertyHeaderMain() {
  return (
    <div style={{ backgroundColor: "#47a0f1", width: "100%", height: "100vh" }}>
      <ListPropertyNavbar />

      <Grid container spacing={2}>
        {/* Left Section (Text) */}
        <Grid item sm={12} md={7}>
          <Paper sx={{ backgroundColor: "transparent", boxShadow: "none" }}>
            <Box
              p={2}
              sx={{
                padding: {
                  xs: "5%",
                  sm: "5%",
                  md: "10% 30% 10% 2%",
                  lg: "10%",
                },
              }}
            >
              <Typography
                variant="h3"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                List
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: "bold", marginTop: "10px", color: "#041425" }}
              >
                <ChangingText />
              </Typography>
              <Typography
                variant="h3"
                sx={{ fontWeight: "bold", color: "white", marginTop: "10px" }}
              >
                on Verhuren
              </Typography>
              <Typography
                varient="h5"
                style={{
                  fontWeight: "bold",
                  color: "white",
                  marginTop: "10px",
                }}
              >
                Whether hosting is your side passion or full-time job, register
                your vacation rental on Verhuren to reach travelers worldwide
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Right Section (Image) */}
        <Grid item sm={12} md={5}>
          <Box p={2}>
            <HeaderCard
              Havingregistration="Sign up and start?"
              Noregistration="Continue your registration"
            />
          </Box>
        </Grid>
      </Grid>
    </div>
  );
}

export default ListPopertyHeaderMain;
