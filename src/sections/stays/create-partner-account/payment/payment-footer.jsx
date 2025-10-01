"use client";
import React, { useState } from "react";
import {
  Grid,
  Box,
  Link,
  Typography,
  InputLabel,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
export default function PaymentFooter() {
  const [age, setAge] = useState("");
  const handleChange = (event) => {
    setAge(event.target.value);
  };
  return (
    <>
      <Box sx={{ width: "100%", paddingLeft: "2%", paddingTop: 7 }}>
        <Grid container sx={{ width: "100%" }}>
          <Grid
            items
            sm={5}
            pl={10}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Link href="#" underline="none">
              About Us
            </Link>
            <Link href="#" underline="none">
              Privacy & Cookie Statement
            </Link>
            <Link href="#" underline="none">
              FAQs
            </Link>
          </Grid>
          <Grid
            items
            sm={7}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "end",
            }}
          >
            <Box
              width="70%"
              sx={{
                display: "flex",
                justifyContent: "end",
                paddingRight: "15px",
              }}
            >
              <Box sx={{ width: "35%" }}>
                <Typography sx={{ fontSize: 15 }}>Your Language:</Typography>
                <FormControl sx={{ width: "100%" }}>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={age}
                    onChange={handleChange}
                  >
                    <MenuItem value={10}>Pashto</MenuItem>
                    <MenuItem value={20}>Urdu</MenuItem>
                    <MenuItem value={30}>English Us</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>

            <Box width="30%">
              <Typography>© Copyright Verhuren</Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
