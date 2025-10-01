// components/ContactDetail.js
"use client";
import React, { useState } from "react";
import CountrySelect from "./country-label-code-selecter";
import {
  Typography,
  Box,
  TextField,
  Button,
  MenuItem,
  Grid,
  Divider,
} from "@mui/material";
import { MuiTelInput } from "mui-tel-input";
import { useRouter } from "next/navigation";
import CreateContactNavbar from "../../../../components/list-your-property-Navbar/create-contact-navbar";

const ContactDetail = () => {
  const Route = useRouter();

  const [selectedPhone, setSelectedPhone] = useState("");
  const [phone, setPhone] = React.useState("");

  const handleChange = (newPhone) => {
    setPhone(newPhone);
  };

  const handleCatchPhone = (phone) => {
    alert(phone);
    setSelectedPhone(phone);

    console.log("clicked", phone);
  };

  return (
    <>
      <CreateContactNavbar />
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Box p={4} sx={{ width: {lg:"25%",md:"30%",sm:"50%" }}}>
          {/* Title and Description */}
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Contact Details
          </Typography>
          <Typography variant="body1" sx={{ fontSize: "12px" }} paragraph>
            Your full name and phone number are needed to ensure the security of
            your Verhuren account.
          </Typography>

          {/* Form */}
          <form>
            {/* First Name */}
            <Typography
              sx={{ marginLeft: "5px", fontSize: "13px", fontWeight: "bold" }}
              variant="p"
            >
              First Name
            </Typography>
            <TextField
              label="First Name"
              variant="outlined"
              fullWidth
              inputProps={{ style: { height: "12px", fontSize: "12px" } }} // Adjust the height as needed
              sx={{
                "& .MuiFormLabel-root": {
                  fontSize: "0.8rem",
                  padding: "0px",
                },
                marginTop: "7px",
              }}
              required
              inputLabelProps={{ style: { fontSize: "5px" } }}
            />

            {/* Last Name */}
            <div style={{ marginTop: "15px" }}>
              <Typography
                margin="normal"
                sx={{ fontSize: "13px", fontWeight: "bold" }}
                variant="p"
              >
                Phone number
              </Typography>
              <TextField
                label="Last Name"
                variant="outlined"
                fullWidth
                inputProps={{ style: { height: "12px", fontSize: "12px" } }} // Adjust the height as needed
                sx={{
                  "& .MuiFormLabel-root": {
                    fontSize: "0.8rem",
                  },
                  marginTop: "7px",
                }}
                required
              />
            </div>

            {/* Phone Number */}
            <Typography
              sx={{
                margin: "5px 0px 20px 5px",
                fontSize: "13px",
                fontWeight: "bold",
              }}
              variant="p"
            >
              Phone number
            </Typography>
            <Grid container>
              <Grid item xs={12} md={12}>
                <CountrySelect catchPhoneParent={handleCatchPhone} />
              </Grid>
              <Grid my={1} item xs={12} md={12}>
                <MuiTelInput
                  fullWidth
                  value={phone}
                  onChange={handleChange}
                  inputProps={{ style: { height: "22px" } }}
                />
              </Grid>
            </Grid>

            {/* Description */}
            <Typography variant="body2" sx={{ fontSize: "12px" }} paragraph>
              We'll text a two-factor authentication code to this number when
              you sign in.
            </Typography>

            {/* Submit Button */}
            <Button
              onClick={() => {
                Route.push("/register/partner-password");
              }}
              fullWidth
              sx={{
                height: "50px",
                background: "#47a0f1",
                ":hover": { bgcolor: "#47a0f1", color: "white" },
              }}
              type="submit"
              variant="contained"
              color="primary"
            >
              Next
            </Button>
          </form>

          {/* Other content */}
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" sx={{ fontSize: "12px" }} paragraph>
            By signing in or creating an account, you agree with our Terms &
            Conditions and Privacy Statement.
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" sx={{ fontSize: "12px" }} paragraph>
            All rights reserved. Copyright (2006-2023) – Verhuren™
          </Typography>
        </Box>
      </div>
    </>
  );
};

export default ContactDetail;
