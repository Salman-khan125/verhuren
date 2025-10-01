import { Box, Button, Grid, Typography } from "@mui/material";
import React from "react";
import { faciltiesListArr, faciltyArr } from "./Mock";

const HostelFacilities = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          paddingBottom: "1rem",
        }}
      >
        <Typography
          sx={{ fontSize: "24px", fontWeight: 600, color: "#0c2c44" }}
        >
          Facilities of Continental Girls Hostel Muhafiz Town Phase 2
        </Typography>
        <Button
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
          See availbility
        </Button>
      </Box>
      <Grid container spacing={2}>
        {faciltyArr.map((item) => {
          return (
            <Grid item lg={2}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  color: "#0c2c44",
                }}
              >
                {item.icon} {item.name}
              </Box>
            </Grid>
          );
        })}
      </Grid>
      <Box sx={{ padding: "1rem" }}>
        <Grid container spacing={2}>
          {faciltiesListArr.map((item) => {
            return (
              <>
                <Grid item lg={3}>
                  <Typography
                    sx={{ fontWeight: 600, fontSize: "18px", color: "#0c2c44" }}
                  >
                    {item.title}
                  </Typography>
                  {item.ingrediants.map((items) => {
                    return (
                      <>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            paddingTop: "0.5rem",
                            fontWeight: 600,
                            fontSize: "16px",
                            color: "#0c2c44",
                          }}
                        >
                          {items.icon}
                          {items.name}
                        </Box>
                      </>
                    );
                  })}
                </Grid>
              </>
            );
          })}
        </Grid>
      </Box>
    </>
  );
};

export default HostelFacilities;
