import React from "react";
import { Box, Button, Divider, TextField } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import AppleIcon from "@mui/icons-material/Apple";
import Google from "../../../assets/auth/googleIcon.png";
import Image from "next/image";

const SocialData = [
  {
    name: "facebook",
    icon: AppleIcon,
  },
  {
    name: "google",
    icon: Google,
  },
  {
    name: "Apple",
    icon: AppleIcon,
  },
];

const Login = () => {
  return (
    <center>
      <Box
        sx={{
          width: { xl: "50%", lg: "40%", sm: "60%", xs: "80%" },
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            fontSize: "20px",
            fontWeight: "700",
            marginTop: "2rem",
            marginBottom: "3rem",
            textAlign: "start",
          }}
        >
          Sign in or create an account
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <label
            style={{
              textAlign: "start",
              fontSize: "14px",
              fontWeight: "500",
              lineHeight: "20px",
              color: "#1a1a1a",
            }}
          >
            Email address
          </label>
          <TextField placeholder="Enter your email address" size="small" />
        </Box>

        <Box>
          <Button
            sx={{
              background: "#006ce4",
              color: "white",
              padding: "8px 16px",
              borderRadius: "4px",
              width: "100%",
              textTransform: "capitalize",
              fontSize: "16px",
              fontWeight: "600",
              marginY: "2rem",
              "&:hover": {
                background: "#006ce4",
                color: "white",
              },
            }}
          >
            Continue with email
          </Button>
        </Box>

        <Divider sx={{ fontSize: "14px", fontWeight: "400" }}>
          or use of these option
        </Divider>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: { lg: 10, xs: 4, md: 10, sm: 8 },
            padding: "8px",
            marginY: "2rem",
          }}
        >
          <Box
            sx={{
              padding: "10px",
              border: "1px solid #47a0f1",
              borderRadius: "4px",
              "&:hover": {
                border: "1px solid #4267b2",
              },
            }}
          >
            <FacebookIcon
              sx={{ width: "50px", height: "50px", color: "#4267b2" }}
            />
          </Box>
          <Box
            sx={{
              padding: "10px",
              border: "1px solid #47a0f1",
              borderRadius: "4px",
              "&:hover": {
                border: "1px solid #4267b2",
              },
            }}
          >
            <AppleIcon sx={{ width: "50px", height: "50px" }} />
          </Box>
          <Box
            sx={{
              padding: "10px",
              border: "1px solid #47a0f1",
              borderRadius: "4px",
              "&:hover": {
                border: "1px solid #4267b2",
              },
            }}
          >
            <Image src={Google} alt="googleIcon" />
          </Box>
        </Box>

        <Divider />
        <Box
          sx={{
            marginY: "1rem",
            fontSize: "12px",
            fontWeight: "400",
            lineHeight: "18px",
          }}
        >
          By signing in or creating an account, you agree with our
          <span style={{ color: "#4267b2", cursor: "pointer" }}>
            Terms & conditions
          </span>{" "}
          and
          <span style={{ color: "#4267b2", cursor: "pointer" }}>
            Privacy statement
          </span>
        </Box>
        <Divider />
        <Box
          sx={{
            marginY: "1rem",
          }}
        >
          <Box
            sx={{
              fontSize: "12px",
              fontWeight: "400",
              lineHeight: "18px",
            }}
          >
            All rights reserved.
            <br />
            Copyright (2023 - 2023) - Verhuren
          </Box>
        </Box>
      </Box>
    </center>
  );
};

export default Login;
