"use client";
import {
  Link,
  Button,
  Container,
  Typography,
  MenuItem,
  InputLabel,
  Select,
  FormControl,
  Box,
  Grid,
} from "@mui/material";
import React from "react";
import BedIcon from "@mui/icons-material/Bed";
import ListItemText from "@mui/material/ListItemText";

const LayoutPricing = () => {
  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  return (
    <>
      <Box width="100%" pt={3}>
        <Container>
          <Typography variant="h4" textAlign="left" fontWeight="bold">
            Layout & Pricing
          </Typography>
          <Typography variant="h7" sx={{ float: "left" }}>
            {" "}
            Describ the bed option. common spaces, size, and pricing for each of
            your apartment.
          </Typography>
          <br />
          <br />
          <Box boxShadow={4} sx={{ backgroundColor: "white", padding: 1, width: 900 }}>
            <div style={{ backgroundColor: "white", justifyContent: "center" }}>
              <div style={{ padding: 10 }}>
                <BedIcon
                  sx={{ fontSize: 80, color: "lightgray", marginBottom: 2 }}
                />
                <br />
                <h6 style={{ marginBottom: 20 }}>
                  You haven't shared any layout and pricing info. Start setting
                  these for <br />
                  each of your apartment.
                </h6>
                <Button
                  variant="contained"
                  sx={{
                    fontFamily: "serif",
                    textTransform: "none",
                    background: "#47a0f1",
                    ":hover": { bgcolor: "#47a0f1", color: "white" },
                    borderRadius: 0,
                    paddingX: 4,
                    paddingY: 1.4,
                  }}
                >
                  Set layout and price
                </Button>
                <ListItemText
                  sx={{ justifyContent: "center" }}
                  secondary="for 23, Hangu"
                />
              </div>
            </div>
          </Box>
        </Container>
      
        
      </Box>
    </>
  );
};

export default LayoutPricing;
