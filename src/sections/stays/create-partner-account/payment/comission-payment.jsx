import { Container } from "@mui/joy";
import {
  Box,
  Grid,
  Typography,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
} from "@mui/material";
import React from "react";

export default function ComissionPayment() {
  return (
    <>
      <Grid container boxShadow={4} sx={{background:'white'}} >
        <Grid item sm={8} p={2}>
          <Box>
            <Typography variant="h5">Commission Payments</Typography>
            <Typography
              variant="p"
              sx={{ fontSize: "13px", fontWeight: "500" }}
            >
              At the beginning of each month, we'll send you an invoice for all
              complete bookings in the previous month.
            </Typography>
          </Box>
          <Box sx={{ width: "100%", my: "20px" }}>
            <Typography variant="p" sx={{ fontSize: "13px" }}>
              What name should be placed on the invoice (e.g.
            </Typography>
            <br />
            <Typography variant="p" sx={{ fontSize: "13px" }}>
              legal/company name)?
            </Typography>
            <Box width="60%" mt={1}>
              <FormControl fullWidth>
                <Select
                  labelId="demo-simple-select-autowidth-label"
                  id="demo-simple-select-autowidth"
                  //   value={parking}
                  //   onChange={handleChange}
                  fullWidth
                  label="Parking"
                >
                  <MenuItem value={10}>English</MenuItem>
                  <MenuItem value={21}>Urdu</MenuItem>
                  <MenuItem value={22}>Pashto</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
