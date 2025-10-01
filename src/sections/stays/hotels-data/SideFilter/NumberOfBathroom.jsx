"use client";

import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";

const NumberOfBathroom = () => {
  let [num, setNum] = useState(0);
  let incNum = () => {
    if (num < 10) {
      setNum(Number(num) + 1);
    }
  };
  let decNum = () => {
    if (num > 0) {
      setNum(num - 1);
    }
  };
  let handleChange = (e) => {
    setNum(e.target.value);
  };
  return (
    <Box>
      <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Private Bathroom
      </Typography>
      <Box
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Box sx={{ marginRight: "5px" }}>
          <Button
            sx={{
              border: "1px solid #47a0f1",
              color: "#47a0f1",
              fontSize: "14px",
              fontWeight: 600,
              "&: hover": {
                background: "#47a0f1",
                color: "#ffffff",
              },
            }}
            type="Button"
            onClick={decNum}
          >
            -
          </Button>
        </Box>
        <TextField
          id="outlined-basic"
          value={num}
          onChange={handleChange}
          style={{ border: "tranparent" }}
        />
        <Box sx={{ marginLeft: "5px" }}>
          <Button
            sx={{
              border: "1px solid #47a0f1",
              color: "#47a0f1",
              fontSize: "14px",
              fontWeight: 600,
              "&: hover": {
                background: "#47a0f1",
                color: "#ffffff",
              },
            }}
            type="Button"
            onClick={incNum}
          >
            +
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default NumberOfBathroom;
