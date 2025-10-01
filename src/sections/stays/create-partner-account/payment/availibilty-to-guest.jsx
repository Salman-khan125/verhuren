import { Grid, Typography, Box, Button } from "@mui/material";
import React from "react";
import Image from "next/image";
import img from "../../../../assets/stays/trending/glyphicons_062_attach@2x.v12bed2av.png";
import PaymentFooter from "./payment-footer";
export default function AvailibiltyToGuest() {
  return (
    <>
      <Grid container p={2} boxShadow={4} sx={{background:'white'}}>
        <Grid item>
          <Typography sx={{ fontSize: "18px", fontWeight: "550" }}>
            You’re almost done – just a couple last things to consider
          </Typography>
          <Box>
            <Typography sx={{ fontWeight: "500", fontSize: "19px", my: 1.3 }}>
              Your availability to guests
            </Typography>
            <Typography sx={{ fontSize: "14px" }}>
              To help you start earning, we automatically open your property for
              bookings for the next 18 months. To make changes to your
              availability before opening, select "Complete registration and
              open later." Your availability can also be adjusted after you open
              for bookings
            </Typography>
          </Box>
          <Box
            sx={{ display: "flex", justifyContent: "space-around", mt: "10px" }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image src={img} width="100px" height="100px" />
            </Box>
            <Box width="85%">
              <Typography sx={{ fontSize: "14px", fontWeight: "500" }}>
                You've already signed your Accommodation Agreement with
                Verhuren. When you signed your agreement, we sent a confirmation
                email and a copy of the agreement as a PDF.
              </Typography>
              <Typography
                sx={{ mt: "10px", fontSize: "14px", fontWeight: "500" }}
              >
                To receive another copy of your agreement, click here.
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
      <Grid item my={2} textAlign="center">
        <Box>
          <Button
            fullWidth
            sx={{
              height: "48px",
              background: "#47a0f1",
              ":hover": { bgcolor: "#47a0f1", color: "white" },
            }}
            variant="contained"
          >
            Complete Registration and Open For Booking
          </Button>
        </Box>
        <Box my={2}>
          <span
            style={{ color: "#0071c2", cursor: "pointer", fontSize: "14px" }}
          >
            Complete Registration and open later{" "}
          </span>
          <Typography
            sx={{ fontWeight: "500", fontSize: "14px", marginTop: "20px" }}
          >
            Almost done! You can always change the info even after you complete
            the registration.
          </Typography>
        </Box>
      </Grid>
    </>
  );
}
