"use client";

import React from "react";
import {
  Button,
  Box,
  Typography,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import NumberOfBathroom from "../../hotels-data/SideFilter/NumberOfBathroom";
import NumberOfBed from "../../hotels-data/SideFilter/NumberOfBed";

const SideSearch = () => {
  return (
    <>
      <Box sx={{ paddingBottom: "1rem" }}>
        <Button
          sx={{
            background: "#47a0f1 ",
            borderRadius: "8px",
            color: "#ffffff",
            padding: "10px",
            fontWeight: 600,
            textTransform: "capitalize",
            "&: hover": {
              background: "#47a0f1 ",
            },
          }}
        >
          We Price Match
        </Button>
      </Box>
      <Box
        sx={{
          background: "#febb02",
          padding: "1rem",
          borderRadius: "6px",
        }}
      >
        <Typography
          sx={{ fontWeight: 600, fontSize: "16px", paddingBottom: "10px" }}
        >
          Search
        </Typography>
        <TextField
          id="outlined-search"
          label="Destination/property name:"
          type="search"
          fullWidth
          sx={{ background: "#fff" }}
          endAdornment={
            <InputAdornment position="end">
              <SearchIcon />
            </InputAdornment>
          }
        />
        <Box sx={{ paddingTop: "10px" }}>
          <Button
            sx={{
              background: "#47a0f1",
              color: "#fff",
              width: "100%",
              borderRadius:"8px",
              "&: hover": {
                background: "#47a0f1 ",
              },
            }}
          >
            Search
          </Button>
        </Box>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker sx={{ background: "#fff" }} label="Start date" fullWidth />
          </DemoContainer>
        </LocalizationProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker sx={{ background: "#fff" }} label="End date" />
          </DemoContainer>
        </LocalizationProvider>
        <Box>
          <NumberOfBathroom />
          <NumberOfBed />
        </Box>
      </Box>
    </>
  );
};

export default SideSearch;
