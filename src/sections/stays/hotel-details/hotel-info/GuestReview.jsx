import React from "react";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import ProgreesBar from "./ProgreesBar";

const GuestReview = () => {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          sx={{ fontSize: "24px", fontWeight: 600, color: "#0c2c44" }}
        >
          Guest reviews
        </Typography>
        <Button
          sx={{
            background: "#47a0f1",
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: 600,
            borderRadius: "8px",
            textTransform: "capitalize",
            "&: hover": {
              background: "#47a0f1",
            },
          }}
        >
          See availbility
        </Button>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Box
          sx={{
            border: "1px solid #47a0f1",
            background: "#47a0f1",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: 600,
            color: "#fff",
            padding: "0.5rem",
          }}
        >
          8.5
        </Box>
        <Typography
          sx={{ fontWeight: 600, fontSize: "14px", color: "#0c2c44" }}
        >
          Very Good
        </Typography>
        <Typography
          sx={{ fontWeight: 500, fontSize: "14px", color: "#0c2c44" }}
        >
          2 reviews
          <Link href="/"> Read all reviews</Link>
        </Typography>
      </Box>
      <Box>
        <ProgreesBar />
      </Box>
      <Button
        sx={{
          border: "1px solid #47a0f1",
          color: "#47a0f1",
          fontSize: "14px",
          fontWeight: 400,
          marginTop: "1rem",
        }}
      >
        {" "}
        Read All Reviews
      </Button>
    </>
  );
};

export default GuestReview;
