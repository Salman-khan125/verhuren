"use client";
import React, { useState } from "react";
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
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import { useRouter } from "next/navigation";
import CreateContactNavbar from "../../../components/list-your-property-Navbar/create-contact-navbar";

const PartnerAccountGlobal = ({
  title,
  descritpion,
  textFieldTitle,
  buttonTitle,
  buttonTopTitle,
  problemTitle,
}) => {
  const [gmail, setGmail] = useState("");
  const [error, setError] = useState("");
  const Route = useRouter();
  const handleContinueLogin = () => {
    Route.push("/register/contact-detail");
  };

  const handleSignIn = () => {
    if (buttonTitle === "Sign in") {
      Route.push("/register/signin-to-manage-your-property");
    } else {
      return "";
    }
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
              {title}
            </Typography>
            <Typography variant="p" color="textSecondary" fontSize={12}>
              {descritpion}
            </Typography>
          </Box>

          {/* Email Address Input */}
          <div
            style={{
              textAlign: "start",
              marginTop: "20px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            <span>{textFieldTitle}</span>
          </div>
          <TextField
            variant="outlined"
            value={gmail}
            onChange={(e) => {
              setGmail(e.target.value);
            }}
            margin="normal"
            fullWidth
            sx={{
              "& .MuiFormLabel-root": {
                fontSize: ".7rem",
                padding: "0px",
              },
              marginTop: "7px",
            }}
            inputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutlineIcon />
                </InputAdornment>
              ),
              style: { height: "12px", fontSize: "13px" },
            }}
          />
          {error ? (
            <span
              style={{ fontSize: "13px", color: "red", textAlign: "start" }}
            >
              {error}
            </span>
          ) : (
            ""
          )}

          {/* Continue Button */}
          <Button
            onClick={handleContinueLogin}
            justifyContent="center"
            sx={{
              marginTop: "10px",
              width: "100%",
              height: "45px",
              background: "#47a0f1",
              ":hover": {
                bgcolor: "#47a0f1",
                color: "white",
              },
            }}
            variant="contained"
            color="primary"
          >
            {buttonTopTitle}
          </Button>

          {
            (textFieldTitle = "Username" ? (
              <div style={{ marginTop: "30px" }}>
                <span
                  style={{
                    color: "#0083eb",
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  {problemTitle}{" "}
                </span>
              </div>
            ) : (
              ""
            ))
          }

          {/* Additional Information */}
          <Divider sx={{ mt: 4, mb: 2, marginTop: "20px" }} />

          <Typography variant="p" fontSize={12} color="textSecondary" mt={7}>
            Questions about your property or the Extranet? Check out Partner
            Help or ask another partner in the Partner Community.
          </Typography>

          {/* Sign In Button */}
          <Button
            onClick={handleSignIn}
            sx={{
              marginTop: "20px",
              width: "100%",
              fontWeight: "bold",
              border: "solid 2px",
              ":hover": {
                bgcolor: "#47a0f1",
                color: "white",
                borderColor: "white",
              },
              borderColor: "#47a0f1",
              color: "black",
            }}
            variant="outlined"
            color="primary"
            mt={2}
            endIcon={<LockOpenIcon />}
          >
            {buttonTitle}
          </Button>

          {/* Terms & Conditions */}
          <Typography variant="body2" color="textSecondary" mt={2}>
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
};

export default PartnerAccountGlobal;
