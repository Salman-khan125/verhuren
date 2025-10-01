"use client";

import React from "react";
import { Box, Typography, Button, Grid } from "@mui/material";
import Image from "next/image";
import decorat from "../../../assets/stays/trending/decorat.png";
import Typewriter from "typewriter-effect";

const FindNextTrip = () => {
  return (
    <Box
      sx={{
        border: "1px solid #47a0f1",
        borderRadius: "8px",
        height: "300px",
        width: "100%",
        zIndex: 999,
        background: "#47a0f1",
      }}
    >
      <Grid container spacing={2}>
        <Grid item lg={12} md={12} sm={12} xs={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#47a0f1",
              borderRadius: "20%",
              color: "#fff",
              height: "300px",
            }}
          >
            <Box>
              <Typography
                sx={{ fontSize: "24px", fontWeight: 700, lineHeight: "32px" }}
              >
                Find
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString("Cottages!")
                      .callFunction(() => {
                        console.log("String typed out!");
                      })
                      .pauseFor(1000)
                      .deleteAll()
                      .callFunction(() => {
                        console.log("All strings were deleted");
                      })
                      .typeString("Houses!")
                      .callFunction(() => {
                        console.log("String typed out!");
                      })
                      .pauseFor(1000)
                      .deleteAll()
                      .callFunction(() => {
                        console.log("All strings were deleted");
                      })
                      .typeString("Hotels!")
                      .callFunction(() => {
                        console.log("String typed out!");
                      })
                      .pauseFor(1000)
                      .deleteAll()
                      .callFunction(() => {
                        console.log("All strings were deleted");
                      })
                      .typeString("Apartments!")
                      .callFunction(() => {
                        console.log("String typed out!");
                      })
                      .pauseFor(1000)
                      .deleteAll()
                      .callFunction(() => {
                        console.log("All strings were deleted");
                      })
                      .start();
                  }}
                />
              </Typography>
              <Typography
                sx={{ fontSize: "24px", fontWeight: 700, lineHeight: "32px" }}
              >
                for your next trip
              </Typography>
              <Button
                sx={{
                  background: "#fff",
                  color: "#47a0f1",
                  marginTop: "1rem",
                  fontSize: "16px",
                  fontWeight: 600,
                  "&:hover": {
                    background: "#fff",
                  },
                }}
              >
                Discover Homes
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FindNextTrip;
