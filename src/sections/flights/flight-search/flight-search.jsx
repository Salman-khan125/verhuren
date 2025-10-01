import React, { useState } from "react";
import BasicDatePicker from "./component/search-range-packer";
import SearchField from "./component/search-field";
import { useRouter } from "next/navigation";
import { Menu, MenuItem, Button, Divider } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Box, Grid, TextField } from "@mui/material";
export default function FlightSearch() {
  const router = useRouter();

  return (
    <Box
      sx={{
        border: "solid 2px #47a0f1",
        borderRadius: "50px",
        width: "90%",
        p: "5px",
      }}
    >
      <Grid container sx={{ display: "flex", justifyContent: "center" }}>
        <Grid items sm={2}>
          <SearchField text="From" />
        </Grid>

        <Grid items sm={2}>
          <SearchField text="To" />
        </Grid>

        <Grid items sm={3}>
          <BasicDatePicker />
        </Grid>

        <Grid items sm={3}>
          <BasicDatePicker />
        </Grid>
        <Grid
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
          }}
          item
          sm={2}
        >
          <Button
            onClick={() => router.push("/flights/flights-details")}
            fullWidth
            variant="contained"
            sx={{ borderRadius: "50px", py: 1.8, px: 5, marginLeft: "5px" }}
          >
            Search
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
