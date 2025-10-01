import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { bestOfCityArr } from "./Mock";

const BestOfAll = () => {
  return (
    <Accordion sx={{ backgroundColor: "#ebf3ff", marginBottom: "1rem" }}>
      <AccordionSummary aria-controls="panel1a-content" id="panel1a-header">
        <Typography sx={{ fontSize: "16px", fontWeight: 600 , color: "#0c2c44"}}>
          Best Of Lahore{" "}
          <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "#0c2c44" }}>
            Click here to see more properties near popular landmarks in Lahore
          </Typography>
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Grid container>
          {bestOfCityArr.map((item) => {
            return (
              <Grid item lg={3}>
                <Typography sx={{ fontSize: "14px", fontWeight: 600 , color: "#0c2c44"}}>
                  {item.title}
                </Typography>
                {item.areas.map((items) => {
                  return (
                    <>
                      <Typography sx={{ fontSize: "12px", fontWeight: 500, color: "#0c2c44" }}>
                        {items.name}
                      </Typography>
                    </>
                  );
                })}
              </Grid>
            );
          })}
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
};

export default BestOfAll;
