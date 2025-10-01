"use client";
import React, { useState } from "react";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Grid,
  Button,
} from "@mui/material";
import FindStay from "../../../assets/offers/findaday.jpeg";
import FineLate from "../../../assets/offers/finelatedeals.jpeg";
import Image from "next/image";

const Offers = () => {
  const [age, setAge] = useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [openOptions, setOpenOptions] = useState(false);
  const [options, setOptions] = useState({
    adult: 1,
    children: 0,
    room: 1,
  });

  const handleOption = (name, operation) => {
    setOptions((prev) => {
      return {
        ...prev,
        [name]: operation === "i" ? options[name] + 1 : options[name] - 1,
      };
    });
  };
  return (
    <Box sx={{ paddingTop: "1rem" }}>
      <Box>
        <Box sx={{ fontWeight: "700", fontSize: "24px", lineHeight: "32px" }}>
          Offers
        </Box>
        <Box sx={{ fontWeight: "400", fontSize: "16px", lineHeight: "24px" }}>
          Promotions, deals and special offers for you
        </Box>
      </Box>

      <Box sx={{ padding: "8px 0px" }}>
        <Grid container spacing={2}>
          <Grid item lg={6} md={6} sm={12} xs={12}>
            <Box
              sx={{
                borderRadius: "8px",
                boxShadow: "0 2px 8px 0 rgba(26,26,26,0.16)",
                display: "flex",
                justifyContent: {
                  lg: "space-between",
                  md: "space-between",
                  sm: "space-between",
                  xs: "center",
                },
                flexWrap: {
                  lg: "nowrap",
                  md: "nowrap",
                  sm: "nowrap",
                  xs: "wrap",
                },
                width: "100%",
              }}
            >
              <Box sx={{ padding: "10px 1.5rem 10px 3rem" }}>
                <Box
                  sx={{
                    fontWeight: "700",
                    fontSize: "16px",
                    lineHeight: "24px",
                    marginTop: "1rem",
                    marginBottom: "10px",
                  }}
                >
                  Take your longest holiday yet
                </Box>
                <Box sx={{ fontWeight: "400", fontSize: "16px" }}>
                  Browse properties offering long-term stays, many at reduced
                  monthly rates.
                </Box>
                <Button
                  sx={{
                    fontWeight: "500",
                    fontSize: "14px",
                    color: "white",
                    background: "#47a0f1",
                    textTransform: "capitalize",
                    borderRadius: "12px",
                    padding: "4px 12px",
                    marginY: "16px",
                    "&:hover": {
                      color: "white",
                      background: "#47a0f1",
                    },
                  }}
                >
                  Find a stay
                </Button>
              </Box>

              <Image
                style={{ borderRadius: "0px 8px 8px 0px" }}
                src={FindStay}
                alt="stay"
                height={180}
              />
            </Box>
          </Grid>
          <Grid item lg={6} md={6} sm={12} xs={12}>
            <Box
              sx={{
                borderRadius: "8px",
                boxShadow: "0 2px 8px 0 rgba(26,26,26,0.16)",
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                // height: "180px",
                backgroundImage: `url(${FineLate.src}) `,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <Box sx={{ padding: "10px 1.5rem 10px 3rem", width: "50%" }}>
                <Box
                  sx={{
                    fontWeight: "700",
                    fontSize: "16px",
                    lineHeight: "24px",
                    marginTop: "1rem",
                    marginBottom: "10px",
                    color: "white",
                  }}
                >
                  Save 15% with Late Escape Deals
                </Box>
                <Box
                  sx={{ fontWeight: "400", fontSize: "16px", color: "white" }}
                >
                  Explore thousands of destinations worldwide and save 15% or
                  more
                </Box>
                <Button
                  sx={{
                    fontWeight: "500",
                    fontSize: "14px",
                    color: "white",
                    background: "#47a0f1",
                    textTransform: "capitalize",
                    borderRadius: "12px",
                    padding: "4px 12px",
                    marginY: "16px",
                    "&:hover": {
                      color: "white",
                      background: "#47a0f1",
                    },
                  }}
                >
                  Find Late Escape Deals
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Offers;

const style = {
  date: {
    position: "absolute",
    top: "50px",
  },
};
