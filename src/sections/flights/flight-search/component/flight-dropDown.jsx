import React,{useState} from 'react'
import {    Menu, MenuItem,Button } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Box,  Grid, TextField } from '@mui/material'

export default function FlightDropDown() {
    const [anchorEl, setAnchorEl] = useState(null);
    const [open, setOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("Return");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  const handleMenuItemClick = (value) => {
    setSelectedValue(value);
    handleClose();
  };
    const menuItems = [
        { label: "One-way", value: "One-way" },
        { label: "Return", value: "Return" },
        { label: "Multi-city", value: "Multi-city" },
      ];
  return (
   <>
   <Box>
              <Button
              
                id="basic-button"
                aria-controls={open ? "basic-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                onClick={handleClick}
                sx={{ color: "#041425", display: "flex", alignItems: "center",width:'100%'}}
              >
                {selectedValue}
                <span>
                  <ArrowDropDownIcon />
                </span>
              </Button>
              <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                  "aria-labelledby": "basic-button",
                  width:'400'
                }}
              >
                {menuItems.map((item, index) => (
                  <MenuItem
                    key={index}
                    onClick={() => handleMenuItemClick(item.value)}
                  >
                    {item.label}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
   </>
  )
}
