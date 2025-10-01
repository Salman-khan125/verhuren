// Import the necessary dependencies
import React from "react";
import Image from "next/image";
import backimage from "../../../../../src/assets/stays/trending/lastMap.png";
import { Typography, Card, CardContent } from "@mui/material";
import Grid from "@mui/material/Grid";

function GlobalCustomer() {
  const array = [
    {
      title: "2/3",
      description: "of vacation rental guests return to book with us again",
    },
    {
      title: "48%",
      description:
        "of nights booked on Verhuren in 2022 were for international stay",
    },
    {
      title: "33%",
      description:
        "of vacation rental customers are Genius loyalty level 2 or 3 who tend to spend more per booking",
    },
  ];
  return (
    <div style={{ position: "relative", width: "100%", height: "500px" }}>
      <Image src={backimage} alt="Background Image" layout="fill" />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          color: "black",
          padding: "50px 100px",
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Reach a unique global customer base
        </Typography>
        <Grid container spacing={2}>
          {array.map((item, index) => {
            return (
              <Grid item xs={12} sm={12} md={4} grid>
                <Card style={{ background: "transparent", boxShadow: "none" }}>
                  <CardContent>
                    <Typography
                      variant="h3"
                      component="div"
                      gutterBottom
                      sx={{ fontWeight: "bold" }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </div>
    </div>
  );
}

export default GlobalCustomer;
