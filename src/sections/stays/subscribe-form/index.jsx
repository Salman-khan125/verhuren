import React from "react";
import { Box, TextField, Typography, Button } from "@mui/material";

const SubscribeForm = () => {
  return (
    <Box
      sx={{
        background: "#47a0f1",
        display: "flex",
        justifyContent: "center",
        padding: "60px",
      }}
    >
      <Box>
        <Typography
          sx={{
            fontSize: "24px",
            fontWeight: 400,
            lineHeight: "32px",
            color: "#fff",
          }}
        >
          Save time, save money!
        </Typography>
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "24px",
            color: "#bdbdbd",
          }}
        >
          Sign up and we'll send the best deals to you
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <TextField
            id="filled-password-input"
            label="Enter Your Email here"
            type="text"
            sx={{ background: "#fff", marginTop: "1rem" }}
          />
          <Button
            sx={{
              background: "#47a0f1",
              color: "#fff",
              borderRadius: "3px",
              fontSize: "20px",
              fontWeight: 300,
              padding: "5px",
              marginTop: "1rem",
            }}
          >
            Subscribe
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default SubscribeForm;
