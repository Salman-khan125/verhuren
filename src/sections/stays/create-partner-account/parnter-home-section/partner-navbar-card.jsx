"use client";
import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";

const MyComponent = () => {
  const Route = useRouter();
  return (
    <Card p={2} sx={{ width: "80%" }}>
      <CardContent>
        <Typography variant="h6" fontWeight="bold" component="div">
          Continue your registration
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, Jhon Deo!
        </Typography>
        {/* Short Scrollbar Section */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            height: "50px",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <div>
            <Typography variant="p">Jhon Deo</Typography>
            <br />
            <Typography variant="p" sx={{ fontSize: "12px" }}>
              Last edited: October 19, 2023
            </Typography>
          </div>
          <div>
            <Button
              variant="contained"
              color="primary"
              style={{
                marginTop: "10px",
                background: "#47a0f1",
                ":hover": { bgcolor: "#cd5c5c", color: "white" },
              }}
            >
              Continue
            </Button>
          </div>
        </div>
        {/* Button in the card */}
        <div>
          <Typography sx={{ fontSize: "15px", fontWeight: "bold" }}>
            Welcome back, Jhon Deo!
          </Typography>
          <a
            onClick={() => {
              Route.push("/register/select-booking-type");
            }}
            style={{ fontSize: "13px", color: "#0083eb", cursor: "pointer" }}
          >
            Create new listing
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default MyComponent;
