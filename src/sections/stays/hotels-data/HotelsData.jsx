import React from "react";
import Filters from "./SideFilter/Filters";
import HotelsMain from "./hotels-main/HotelsMain";
import { Grid } from "@mui/material";
const HotelsData = () => {
  return (
    <Grid
      container
      spacing={1}
      sx={{
        padding:"20px",

      }}
    >
      <Grid item lg={12} md={12} sm={12} xs={12}>
        <HotelsMain />
      </Grid>
    </Grid>
  );
};

export default HotelsData;
