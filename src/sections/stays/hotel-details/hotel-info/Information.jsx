import React from "react";
import { Box, Typography } from "@mui/material";
import CreditCardOffIcon from "@mui/icons-material/CreditCardOff";
import Leave from "../../../../assets/stays/trending/leave";
import Link from "next/link";

const Information = () => {
  return (
    <>
      <Box
        sx={{
          border: "1px solid #0c2c44",
          borderRadius: "8px",
          padding: "1rem",
          marginBottom: "1rem",
        }}
      >
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "14px",
            fontWeight: 500,
            color:"#0c2c44"
          }}
        >
          <CreditCardOffIcon sx={{ color: "green" }} />
          <b>No credit card needed to book.</b> We'll send you an email
          confirming your reservation.
        </Typography>
      </Box>
      <Box
        sx={{
          border: "1px solid #0c2c44",
          borderRadius: "8px",
          padding: "1rem",
        }}
      >
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "14px",
            fontWeight: 600,
            color:"green"
          }}
        >
          <Leave /> Travel Sustainable Level 2
        </Typography>
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "14px",
            fontWeight: 500,
            marginTop: "0.5rem",
            color:"#0c2c44"
          }}
        >
          This property has told us they’re making considerable investments and
          efforts towards sustainability by taking steps that can have
          environmental and social impact. We’ve worked with experts including
          Travalyst and Sustainalize to create the Travel Sustainable programme
          – making it easier for you to experience the world more sustainably.
        </Typography>
        <Typography sx={{fontSize:'14px', fontWeight:600, marginTop:"1rem",color:"#0c2c44"}}>

        <Link href="/">Learn More</Link>
        </Typography>
      </Box>
    </>
  );
};

export default Information;
