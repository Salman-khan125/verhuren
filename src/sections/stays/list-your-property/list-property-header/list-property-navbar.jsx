"use client";
import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Avatar } from "@mui/material";
import CustomizedDialogs from "./list-property-dialog-box";

function ListPropertyNavbar() {
  const [openDialog, setOpenDialog] = useState(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "transparent",
        paddingX: "5%",
        paddingY: "7px",
        boxShadow: "none",
      }}
    >
      <Toolbar>
        <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          Verhuren
        </Typography>
        <CustomizedDialogs />
        <Typography
          variant="body2"
          color="inherit"
          noWrap
          sx={{ marginRight: 1, fontWeight: "bold" }}
        >
          Already a partner?
        </Typography>

        <Button
          variant="outlined"
          color="inherit"
          sx={{
            fontSize: "13px",
            fontWeight: "bold",
            minWidth: "65px",
            paddingX: "4px",
            textDecoration: "none",
          }}
        >
          Sign In
        </Button>
        <Button
          variant=""
          sx={{
            backgroundColor: "#47a0f1",
            marginLeft: "10px",
            minWidth: "50px",
            paddingX: "4px",
            fontSize: "13px",
            fontWeight: "bold",
          }}
        >
          Help
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default ListPropertyNavbar;
