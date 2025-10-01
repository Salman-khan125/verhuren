"use client";
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Box,
} from "@mui/material";
import Image from "next/image";
import flag from "../../../../assets/stays/trending/pak2.jpg";
import CustomizedDialogs from "../../list-your-property/list-property-header/list-property-dialog-box";
import HelpIcon from "@mui/icons-material/Help";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
function PartnerNavbar() {
  const [openDialog, setOpenDialog] = useState(false);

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

        <CustomizedDialogs open={openDialog} onclose={handleCloseDialog} />
        <Box
          variant="body2"
          noWrap
          sx={{
            marginRight: 1,
            fontWeight: "bold",
            background: "transparent",
            padding: "5px 15px",
          }}
        >
          <HelpIcon />
        </Box>

        <Box
          variant="outlined"
          color="inherit"
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "30px",
            height: "30px",
            textDecoration: "none",
            borderRadius: "50%",
            backgroundColor: "black",
          }}
        >
          <AccountCircleIcon />
        </Box>
        <Typography sx={{ fontWeight: "bold", marginLeft: "5px" }}>
          jhon Deo
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default PartnerNavbar;
