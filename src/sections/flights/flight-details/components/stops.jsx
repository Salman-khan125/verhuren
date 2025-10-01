import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Checkbox from "@mui/material/Checkbox";

export default function stops() {
  const arr = [1, 2, 3];
  const label = { inputProps: { "aria-label": "Checkbox demo" } };
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };
  return (
    <>
      <ul
        style={{
          listStyle: "none",
          padding: "0px",
          margin: "0px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
        }}
      >
        {arr.map((item) => (
          <li
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              display: "flex",
              cursor: "pointer",
              height: "25px",
              width: "100%",
              backgroundColor: "transparent",
              justifyContent: "space-between",
              alignItems: "center",
              paddingRight: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
                color: "#47a0f1",
              }}
            >
              <Checkbox {...label} defaultChecked />
              <Typography sx={{ fontSize: "12px", fontWeight: "bold" }}>
                NonStop
              </Typography>
            </div>
            <div>
              <span>Rs89,016</span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
