"use client";
import React, { useState } from "react";
import { Typography } from "@mui/material";
import Image from "next/image";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import flag from "../../assets/stays/trending/pak2.jpg";
import CustomizedDialogs from "../../sections/stays/list-your-property/list-property-header/list-property-dialog-box";
export default function CreateContactNavbar() {
  const [openDialog, setOpenDialog] = useState(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };
  return (
    <>
      <div style={{ backgroundColor: "#47a0f1", padding: "0px 10%" }}>
        <div
          style={{
            width: "100%",
            height: "70px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography
            sx={{ color: "white", fontWeight: "bold", fontSize: "18px" }}
            variant="p"
          >
            Verhuren
          </Typography>
          <div style={{ display: "flex", alignItems: "center" }}>

            <CustomizedDialogs open={openDialog} onclose={handleCloseDialog} />
            <span style={{ marginLeft: "40px" }}>
              <HelpOutlineIcon
                style={{ width: "30px", height: "30px", color: "white" }}
              />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
