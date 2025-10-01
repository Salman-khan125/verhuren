"use client";

import React, { useState } from "react";
import PropTypes from "prop-types";
import { Typography, Box, Grid, Tabs, Tab } from "@mui/material";
import Regions from "./TabsData/Regions";
import Cities from "./TabsData/Cities";
import PlaceOfInterest from "./TabsData/PlaceOfInterest";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const DestinationWeLove = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Box>
        <Typography sx={{ fontSize: "24px", fontWeight: 600 }}>
          Destinations we love
        </Typography>
      </Box>
      <Grid container>
        <Grid item lg={12}>
          <Box sx={{ marginTop: "1rem" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              sx={{
                ".css-1h9z7r5-MuiButtonBase-root-MuiTab-root.Mui-selected": {
                  color: `#003b95`,
                  fontWeight: 600,
                  borderRadius: "24px",
                  border: "1px solid #003b95",
                },
              }}
              TabIndicatorProps={{
                sx: {
                  background: "transparent",
                },
              }}
            >
              <Tab label="Regions" {...a11yProps(0)} />
              <Tab label="Cities" {...a11yProps(1)} />
              <Tab label="Place of interest" {...a11yProps(2)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <Regions />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Cities />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <PlaceOfInterest />
          </CustomTabPanel>
        </Grid>
      </Grid>
    </>
  );
};

export default DestinationWeLove;
