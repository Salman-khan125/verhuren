import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { surroundingArr } from "./Mock";

const PropertySurrounding = () => {
  return (
    <>
      <Typography sx={{ fontSize: "24px", fontWeight: 600 }}>
        Property surroundings *
      </Typography>
      <Box sx={{ padding: "16px" }}>
        <Grid container spacing={3}>
          {surroundingArr.map((item) => {
            return (
              <>
                <Grid item lg={4} md={4} xs={12} sm={6}>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 600,
                      textAlign: "start",
                      color:"#0c2c44"
                    }}
                  >
                    {item.title}
                  </Typography>
                  {item.areasArr.map((items) => {
                    return (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          paddingBottom: "8px",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "14px",
                            fontWeight: 500,
                            textAlign: "start",
                            color:"#0c2c44"
                          }}
                        >
                          {items.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            fontWeight: 500,
                            textAlign: "start",
                            color:"#0c2c44"
                          }}
                        >
                          {items.km}
                        </Typography>
                      </Box>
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

export default PropertySurrounding;
