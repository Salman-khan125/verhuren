import { Box, Button, Grid, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import genius from "../../../assets/stays/trending/genius.png";
import bgMap from "../../../assets/stays/trending/bgmap.png";

const InstantDiscounts = () => {
  return (
    <>
      <Box
        sx={{
          border: "1px solid #041425",
          borderRadius: "8px",
          backgroundImage: `url(${bgMap.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          padding: "8px",
        }}
      >
        <Grid container>
          <Grid
            item
            lg={3}
            md={3}
            sm={4}
            xs={12}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Image src={genius} alt="genius" width={160} height={160} />
          </Grid>
          <Grid item lg={9} md={9} sm={8} xs={12} sx={{ paddingTop: "2rem" }}>
            <Typography
              sx={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#1A1A1A",
                lineHeight: "32px",
              }}
            >
              Get instant discounts
            </Typography>
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 400,
                color: "#1A1A1A",
                lineHeight: "24px",
                marginTop: "5px",
              }}
            >
              Simply sign into your Verhuren account and look for the blue
              Genius logo to save
            </Typography>
            <Box sx={{ display: "flex", gap: "10px", marginTop: "1rem" }}>
              <Button
                sx={{
                  border: "1px solid #006ce4",
                  color: "#006ce4",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                Sign In
              </Button>
              <Button
                sx={{
                  color: "#006ce4",
                  fontSize: "16px",
                  fontWeight: 600,
                  border: "none",
                }}
              >
                Register
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default InstantDiscounts;
