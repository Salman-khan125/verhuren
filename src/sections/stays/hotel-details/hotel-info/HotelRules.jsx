import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box, Button, Typography } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CancelIcon from "@mui/icons-material/Cancel";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import AccessibleForwardIcon from "@mui/icons-material/AccessibleForward";
import PetsIcon from "@mui/icons-material/Pets";
import CreditCardIcon from "@mui/icons-material/CreditCard";

function createData(name, calories) {
  return { name, calories };
}

const rows = [
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <LoginIcon /> Check-in
    </Box>,
    "From 17:00 to 22:00"
  ),
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <LogoutIcon /> Check-out
    </Box>,
    "From 11:00 to 12:00"
  ),
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <CancelIcon />
      Cancellation/prepayment
    </Box>,
    "Cancellation and prepayment policies vary according to accommodation type. Please enter the dates of your stay and check the conditions of your required room."
  ),
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <ChildCareIcon /> Children and beds
    </Box>,

    "Children are not allowed.All cots and extra beds are subject to availability "
  ),
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <AccessibleForwardIcon /> Age restriction
    </Box>,
    "The minimum age for check-in is 18"
  ),
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <PetsIcon /> Pets
    </Box>,
    "Pets are not allowed."
  ),
  createData(
    <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
      <CreditCardIcon /> Cash only
    </Box>,
    "This property only accepts cash payments."
  ),
];

const HotelRules = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
        }}
      >
        <Typography
          sx={{ fontSize: "24px", fontWeight: 600, color: "#0c2c44" }}
        >
          House rules
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, color: "#0c2c44" }}
          >
            Continental Girls Hostel Muhafiz Town Phase 2 takes special requests
            - add in the next step!
          </Typography>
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
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} size="large" aria-label="a dense table">
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell
                  component="th"
                  scope="row"
                  sx={{ fontSize: "14px", fontWeight: 600, color: "#0c2c44" }}
                >
                  {row.name}
                </TableCell>
                <TableCell
                  align="left"
                  sx={{ fontSize: "14px", fontWeight: 600, color: "#0c2c44" }}
                >
                  {row.calories}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default HotelRules;
