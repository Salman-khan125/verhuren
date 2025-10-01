import React from "react";
import ImageGallery from "./ImageGallery";
import { Grid, Box, Typography, Button } from "@mui/material";
import { hotelDetailData } from "./Mock";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import DeckIcon from "@mui/icons-material/Deck";
import LocalParkingIcon from "@mui/icons-material/LocalParking";

const HotelInfo = () => {
  return (
    <>
      <ImageGallery />
      <Box sx={{ marginTop: "1rem" }}>
        <Grid container spacing={3}>
          <Grid item lg={8}>
            {hotelDetailData.map((item) => {
              return (
                <>
                  <Typography sx={{ textAlign: "justify", color: "#0c2c44" }}>
                    {item.para}
                  </Typography>
                  <Grid container>
                    {item.popularFaclty.map((items) => {
                      return (
                        <>
                          <Grid
                            item
                            lg={4}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              color: "#0c2c44",
                            }}
                          >
                            <Box sx={{ color: "lightgreen" }}>{items.icon}</Box>
                            {items.name}
                          </Grid>
                        </>
                      );
                    })}
                  </Grid>
                </>
              );
            })}
          </Grid>
          <Grid item lg={4}>
            <Box sx={{ background: "#e4f4ff", padding: "1rem" }}>
              <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                Property highlights
              </Typography>
              <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                Perfect for a 1-night stay!
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <LocationOnIcon />
                <Typography>
                  Top location: Highly rated by recent guests (8.8)
                </Typography>
              </Box>
              <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                Breakfast Info
              </Typography>
              <Typography>Asian</Typography>
              <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>
                Options with:
              </Typography>
              <Typography
                sx={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: 400,
                  fontSize: "14px",
                  gap: "5px",
                }}
              >
                <DeckIcon />
                Terrace
              </Typography>
              <Typography
                sx={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: 400,
                  fontSize: "14px",
                }}
              >
                <LocalParkingIcon /> Free private parking available on-site
              </Typography>
              <Box sx={{ padding: "16px" }}>
                <Button
                  fullWidth
                  sx={{
                    background: "#47a0f1",
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: 600,
                    borderRadius: "8px",
                    textTransform: "capitalize",
                    "&: hover": {
                      background: "#47a0f1",
                    },
                  }}
                >
                  Reserve
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default HotelInfo;
