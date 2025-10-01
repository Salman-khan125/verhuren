"use client";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Checkbox from "@mui/material/Checkbox";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Footer from "./select-type-footer";
import { Grid } from "@mui/material";

const StepperHeader = () => {
  const [testCheckYes, SetTestCheckYes] = useState(false);
  const [testCheckNO, SetTestCheckNO] = useState(false);

  const handleTestCheckYes = (val) => {
    if (val) {
      SetTestCheckYes(val);
      SetTestCheckNO(!val);
    } else {
      SetTestCheckYes(val);
    }
  };
  const handleTestCheckNo = (val) => {
    if (val) {
      SetTestCheckYes(!val);
      SetTestCheckNO(val);
    } else {
      SetTestCheckNO(val);
    }
  };

  return (
    <Grid container spacing={2} sx={{display:'flex',justifyContent:'stretch'}} >
      {/* Section 1 */}
     

      {/* Section 2 */}
      <Grid p={0} item md={6} sm={12} xs={12}   >
        <Box
          
          fullWidth
          padding={2}
          boxShadow={4}
          
          sx={{ backgroundColor: "white",padding:'0px',height:'100%',}}
        >
        <Box padding={2}>
            <Typography variant="h6" >
            What's the name of your property?
          </Typography>
          <TextField
            inputProps={{ style: { height: "12px", fontSize: "12px",} }} // Adjust the height as needed
            sx={{
              "& .MuiFormLabel-root": {
                fontSize: "0.8rem",
                padding: "0px",
              },
              marginTop: "7px",
              width: "50%",
              margin: "12px 0%",
            }}
            label="Your Text Field"
          />
          <Typography variant="body1">
            Guests will see this name when they search for a place to stay.
          </Typography>
        </Box>
        </Box>
      </Grid>

      {/* Section 3 */}
      <Grid item md={6} sm={12} xs={12}>
        <Box p={2} boxShadow={4} sx={{ backgroundColor: "white" }}>
          <Typography variant="h6">
            What are the contact details for this property?
          </Typography>
          <Typography variant="body1" sx={{ fontSize: "14px" }}>
            Contact me
          </Typography>
          <TextField
            inputProps={{ style: { height: "12px", fontSize: "12px" } }} // Adjust the height as needed
            sx={{
              "& .MuiFormLabel-root": {
                fontSize: "0.8rem",
                padding: "0px",
              },
              marginTop: "7px",
              width: "50%",
              margin: "12px 0%",
            }}
            label="Your Text Field"
            fullWidth
          />
          <div style={{ marginTop: "12px", width: "49%" }}>
            <Typography variant="p" sx={{ fontSize: "14px" }}>
              Contact number (so we can assist with your registration when
              needed)
            </Typography>
          </div>
          <TextField
            inputProps={{ style: { height: "12px", fontSize: "12px" } }} // Adjust the height as needed
            sx={{
              "& .MuiFormLabel-root": {
                fontSize: "0.8rem",
                padding: "0px",
              },
              marginTop: "7px",
              width: "30%",
              margin: "12p 0%",
            }}
            label="Another Text Field"
          />
          <div style={{ width: "49%", margin: "18px 0px 8px 0%" }}>
            <Typography variant="body1" sx={{ fontSize: "14px" }}>
              Do you own multiple apartments, or are you part of a property
              management company or group?
            </Typography>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "40%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                width: "40%",
                border: "solid 1px gray",
              }}
            >
              <Checkbox
                label="CheckCircleIcon"
                icon={<RadioButtonUncheckedIcon />}
                checkedIcon={<CheckCircleIcon />}
                onChange={(e, val) => {
                  handleTestCheckYes(val);
                }}
                checked={testCheckYes}
              />
              <Typography variant="body1">Yes</Typography>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                width: "40%",
                border: "solid 1px gray",
              }}
            >
              <Checkbox
                onChange={(e, val) => {
                  handleTestCheckNo(val);
                }}
                label="CheckCircleIcon"
                icon={<RadioButtonUncheckedIcon />}
                checkedIcon={<CheckCircleIcon />}
                checked={testCheckNO}
              />
              <Typography variant="body1">No</Typography>
            </div>
          </div>
        </Box>
      </Grid>
      <Grid item md={6} sm={12} xs={12}>
        <Box p={0} boxShadow={4} sx={{ backgroundColor: "white",height:'100%'}}>
         <Box p={2}>
           <div>
            <Typography variant="h6">Do you use a channel manager?</Typography>
            <Typography variant="p" sx={{ fontSize: "13px" }}>
              A channel manager is a tool that lets you choose what you sell
              across all the different sites you list your place on. You can
              then set your prices and open/close dates in your calendar on all
              of these sites in one place.
            </Typography>
          </div>
          <div style={{ marginTop: "20px" }}>
            <Typography variant="p" fontSize="14px">
              if you use a channel manager, tell us below. We’ll use this info
              to help you connect it to Verhuren in the future. The brand name
              of your channel manager is also helpful.
            </Typography>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                width: "80%",
                margin: "20px 0px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: "40%",
                  border: "solid 1px gray",
                }}
              >
                <Checkbox
                  label="CheckCircleIcon"
                  icon={<RadioButtonUncheckedIcon />}
                  checkedIcon={<CheckCircleIcon />}
                  onChange={(e, val) => {
                    handleTestCheckYes(val);
                  }}
                  checked={testCheckYes}
                />
                <Typography sx={{ fontSize: "12px" }} variant="body1">
                  I use a channel manager
                </Typography>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: "40%",
                  border: "solid 1px gray",
                  marginLeft: "10px",
                }}
              >
                <Checkbox
                  onChange={(e, val) => {
                    handleTestCheckNo(val);
                  }}
                  label="CheckCircleIcon"
                  icon={<RadioButtonUncheckedIcon />}
                  checkedIcon={<CheckCircleIcon />}
                  checked={testCheckNO}
                />
                <Typography sx={{ fontSize: "12px" }} variant="body1">
                  I don’t use a channel manager
                </Typography>
              </div>
            </div>
          </div>
         </Box>
        </Box>
      </Grid>
      <Grid item md={6} sm={12} xs={12}>
        <Box boxShadow={4}  sx={{
          width: "100%",
          margin: "0% auto",
         
          background: "white",
        }}>
         <Box p={2}>
         <Footer />
         </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default StepperHeader;
