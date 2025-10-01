import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import trip from "../../../../assets/stays/trending/trip.jpg";
import { tripSite } from "./Mock";

const TripDetail = () => {
  return (
    <>
      <Box>
        <Grid container spacing={4}>
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <Image
              src={trip}
              alt="no image"
              style={{ width: "100%", maxHeight: "600px" }}
            />
          </Grid>
          <Grid item lg={8} md={8} sm={12} xs={12} sx={{ marginLeft: "2rem" }}>
            <Typography
              sx={{
                fontSize: "36px",
                fontWeight: 600,
                margin: "1rem",
                color: "#0c2c44",
              }}
            >
              5 US holiday homes for a Thanksgiving getaway
            </Typography>
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 400,
                margin: "1rem",
                color: "#0c2c44",
              }}
            >
              Thanksgiving is all about spending time with your loved ones
              ideally over a festive feast. Start a new tradition this year and
              head out of town to enjoy quality family time, prepare a delicious
              dinner and immerse yourself in the natural beauty of the USA.Here
              are five cosy stays that will make you feel extra grateful this
              Thanksgiving.
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={4}>
          {tripSite?.map((item) => {
            return (
              <Grid item lg={6}>
                <Box
                  sx={{
                    padding: "1rem",
                    margin: "2rem",
                    borderRadius: "16PX",
                    boxShadow:
                      "20px 20px 60px #bebebe, -20px -20px 60px #ffffff",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#0c2c44",
                      }}
                    >
                      {item.name}
                    </Typography>
                  </Box>
                  <Box sx={{ padding: "6px" }}>
                    <Image
                      src={item.img}
                      alt="no image"
                      style={{ width: "100%", maxHeight: "400px" }}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#0c2c44",
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </>
  );
};

export default TripDetail;
