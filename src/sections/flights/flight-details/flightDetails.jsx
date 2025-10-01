"use client";
import React, { useState } from "react";

import {
  Box,
  Button,
  Grid,
  TextField,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";
import { SingleInputDateRangeField } from "@mui/x-date-pickers-pro/SingleInputDateRangeField";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import FlightFilter from "./flights-filters/flightFilter";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Stops from "./components/stops";
import BookOnBooking from "./components/book-on-booking";
import Time from "./components/Times";
import Airlines from "./components/airlines";
import Airports from "./components/airports";
import TransporationType from "./components/transporationType";
import Duration from "./components/duration";
import Price from "./components/price";
import Cabin from "./components/cabin";
import LayoverAirport from "./components/layover-airport";
import FlightQuality from "./components/flight-quality";
import Aircraft from "./components/Aircraft";
import BookingSites from "./components/Booking-sites";
import FlightSearch from "../flight-search/flight-search";

const FlightDetailsPage = () => {
  const FaqsArr = [
    {
      ques: "Stops",
      Component: Stops,
    },
    {
      ques: "Book on Booking.com",
      Component: BookOnBooking,
    },
    {
      ques: "Times",
      Component: Time,
    },
    {
      ques: "Airlines",
      Component: Airlines,
    },
    {
      ques: "Airports",
      Component: Airports,
    },
    {
      ques: "Transporation Type",
      Component: TransporationType,
    },
    {
      ques: "Duration",
      Component: Duration,
    },
    {
      ques: "Price",
      Component: Price,
    },
    {
      ques: "Cabin",
      Component: Cabin,
    },
    {
      ques: "Layover Airport",
      Component: LayoverAirport,
    },
    {
      ques: "Flight Quality",
      Component: FlightQuality,
    },
    {
      ques: "Aircraft",
      Component: Aircraft,
    },
    {
      ques: "Booking Sites",
      Component: BookingSites,
    },
  ];
  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("Return");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  const handleMenuItemClick = (value) => {
    setSelectedValue(value);
    handleClose();
  };

  // Define your menu items as an array
  const menuItems = [
    { label: "One-way", value: "One-way" },
    { label: "Return", value: "Return" },
    { label: "Multi-city", value: "Multi-city" },
  ];

  return (
    <Box>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginTop: "3rem",
        }}
      >
        <FlightSearch />
      </Box>
      <Box sx={{ padding: "20px" }}>
        <Grid container spacing={4}>
          <Grid item xs={12} sm={12} md={3}>
            <Box
              sx={{
                padding: "20px",
                boxShadow:
                  "0px 5px 22px rgba(0, 0, 0, 0.04), 0px 0px 0px 0.5px rgba(0, 0, 0, 0.03);",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #F2F4F7",
                overFlowY: "auto",
                overflow: "hidden",
              }}
            >
              <Box>
                {FaqsArr.map((item) => {
                  return (
                    <>
                      <Accordion>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1a-content"
                          id="panel1a-header"
                        >
                          <Typography
                            sx={{
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#0c2c44",
                            }}
                          >
                            {item.ques}
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails
                          sx={{
                            paddingLeft: "0px",
                            margin: "0px",
                            paddingTop: "0px",
                          }}
                        >
                          <Box p={0} mr={0}>
                            {item.Component && <item.Component />}
                          </Box>
                        </AccordionDetails>
                      </Accordion>
                    </>
                  );
                })}
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} sm={12} md={9}>
            <FlightFilter />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default FlightDetailsPage;
