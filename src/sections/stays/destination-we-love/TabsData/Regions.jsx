import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import { regionsArr } from "../Mock";

const Regions = () => {
  return (
    <>
      <Grid container spacing={2}>
        {regionsArr.map((item) => {
          return (
            <>
              <Grid item lg={3} md={3} sm={3} xs={6}>
                <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                  {item.name}
                </Typography>
                <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
                  {item.properties} properties
                </Typography>
              </Grid>
            </>
          );
        })}
      </Grid>
    </>
  );
};

export default Regions;
