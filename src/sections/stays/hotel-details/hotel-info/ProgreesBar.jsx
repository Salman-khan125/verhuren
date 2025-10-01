"use client";

import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import CircularProgress, {
  circularProgressClasses,
} from "@mui/material/CircularProgress";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
import { Grid, Typography } from "@mui/material";
import { progressData } from "./Mock";

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor:
      theme.palette.grey[theme.palette.mode === "light" ? 200 : 800],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme.palette.mode === "light" ? "#47a0f1" : "#003580",
  },
}));

const ProgreesBar = () => {
  return (
    <>
      <Grid container spacing={3}>
        {progressData.map((item) => {
          return (
            <>
              <Grid item lg={4}>
                <Box sx={{ display: "flex", justifyContent: "space-between", paddingY:"0.5rem" }}>
                  <Typography sx={{fontSize:"14px", fontWeight:600}}>{item.name}</Typography>
                  <Typography sx={{fontSize:"14px", fontWeight:600}}>{item.rate}</Typography>
                </Box>
                <BorderLinearProgress
                  variant="determinate"
                  value={item.value}
                />
              </Grid>
            </>
          );
        })}
      </Grid>
    </>
  );
};

export default ProgreesBar;
