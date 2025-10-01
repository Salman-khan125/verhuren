import { Typography, Grid, Paper } from "@mui/material";
import Image from "next/image";
import React from "react";
import female from "../../../../assets/stays/trending/female2.jpg";

export default function MeetPatricia() {
  return (
    <>
      <div style={{ padding: "5%", backgroundColor: "#f0f0f0" }}>
        <div>
          <Typography variant="h4" fontWeight="bold">
            Meet Patricia
          </Typography>
          <Typography variant="p" marginTop="10px">
            See why she loves renting out her property on Verhuren
          </Typography>
        </div>
        <Paper
          sx={{
            marginTop: "50px",
            padding: "0px",
            border: "solid 0.2px white",
          }}
        >
          <Grid container spacing={2} padding="0px">
            <Grid item xs={12} md={3} textAlign="start">
              <Image
                src={female}
                width={300}
                height={330}
                style={{ objectFit: "cover" }}
              />
            </Grid>
            <Grid item xs={12} md={8} margin={5}>
              <Typography variant="h4" fontWeight="bold">
                "Verhuren is one of the platforms that helps us maintain a high
                occupancy level. This is mainly due to the instant booking model
                and the ability to resell canceled rooms more easily."
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", marginTop: "30px" }}
              >
                Patricia González
              </Typography>
              <Typography variatnt="p">Alterhome, Madrid</Typography>
            </Grid>
          </Grid>
        </Paper>
      </div>
    </>
  );
}
