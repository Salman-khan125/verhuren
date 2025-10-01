"use client";
import React from "react";
import { Box, Button, Grid, Paper } from "@mui/material";
import FlightSearch from "../flight-search/flight-search";
import FlightDropDown from "../flight-search/component/flight-dropDown";

const FlightMain = () => {
  return (
    <Box
      sx={{
        height: "50vh",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Grid container sx={{ width: "80%" }}>
          <Grid item sm={3}>
            <FlightDropDown />
          </Grid>
        </Grid>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            marginBottom: "1rem",
          }}
        >
          <FlightSearch />
        </Box>
      </Box>
    </Box>
  );
};

export default FlightMain;
