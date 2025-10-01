"use client";
import React from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Typography,
  Grid,
  Button,
  InputAdornment,
  TextField,
  Box,
  Divider,
} from "@mui/material";
import CreateContactNavbar from "../../../../components/list-your-property-Navbar/create-contact-navbar";
import PasswordInputField from "../../../../components/account-password-inputField/account-password-inputField";
export default function PartnerPassword() {
  const Route = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <>
      <CreateContactNavbar />
      <Container
        maxWidth="sm"
        sx={{ display: "flex", justifyContent: "center", marginTop: "10px" }}
      >
        {/* Top Bar */}

        {/* Center Content */}
        <Box my={1} sx={{ width: "70%" }} textAlign="center">
          <Box textAlign="start">
            <Typography variant="h6" fontWeight="bold">
              Create password
            </Typography>
            <Typography variant="p" color="textSecondary" fontSize={12}>
              Use a minimum of 10 characters, including uppercase letters,
              lowercase letters, and numbers.
            </Typography>
          </Box>

          {/* Email Address Input */}
          <div>
            <PasswordInputField label="Password" />
            <PasswordInputField label="Confirm Your Password" />
          </div>
          {/* {error ? <span style={{fontSize:"13px",color:'red',textAlign:"start"}}>{error}</span>:''} */}

          {/* Continue Button */}
          <Button
            onClick={() => {
              Route.push("/partner-home-section");
            }}
            textAlign="center"
            sx={{
              marginTop: "10px",
              width: "100%",
              height: "45px",
              fontWeight: "bold",
              background: "#47a0f1",
              ":hover": { bgcolor: "#47a0f1", color: "white" },
            }}
            variant="contained"
            color="primary"
          >
            Create Account
          </Button>

          {/* {textFieldTitle='Username' ? (<div style={{marginTop:"30px"}}><span style={{color:'#0083eb',fontSize:"13px",fontWeight:"bold"}}>{problemTitle} </span></div>) : ''} */}

          {/* Additional Information */}
          <Divider sx={{ mt: 4, mb: 2, marginTop: "20px" }} />

          {/* Terms & Conditions */}
          <Typography
            variant="body2"
            color="textSecondary"
            mt={2}
            sx={{ fontSize: "12px" }}
          >
            By signing in or creating an account, you agree with our Terms &
            Conditions and Privacy Statement.
          </Typography>

          {/* Horizontal Divider */}
          <Divider sx={{ mt: 4, mb: 2 }} />

          {/* Copyright Information */}
          <Typography variant="body2" color="textSecondary">
            All rights reserved.
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Copyright (2006-2023) – Verhuren™
          </Typography>
        </Box>
      </Container>
    </>
  );
}
