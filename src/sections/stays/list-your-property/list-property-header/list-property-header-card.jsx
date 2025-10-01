"use client";
import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
// import { useRouter } from 'next/navigation ';
import { useRouter } from "next/navigation";

const HeaderCard = ({ Havingregistration, Noregistration }) => {
  const Router = useRouter();
  const array = [
    "45% of partners get their first booking within a week",
    "More than 1.1 billion vacation rental guests since 2010",
    "Full control over your property and finances",
    "Registration is free and takes 15 minutes",
  ];
  // const navigation = useNavigation();

  return (
    <Card sx={{ width: "400px" }}>
      <CardContent>
        {/* Title */}
        <Typography
          variant="h6"
          component="div"
          gutterBottom
          sx={{ fontWeight: "bold", width: "70%", paddingLeft: "20px" }}
        >
          Earn more with consistent bookings
        </Typography>

        {/* List with Check Icons */}
        <List>
          {array.map((item) => (
            <ListItem sx={{ marginY: "-10px" }}>
              <ListItemIcon sx={{ color: "#53a959" }}>
                <CheckIcon />
              </ListItemIcon>
              <ListItemText>
                <Typography sx={{ fontSize: "15px" }}>{item}</Typography>
              </ListItemText>
            </ListItem>
          ))}
        </List>

        {/* Get Started Now Button */}

        <Box display="flex" justifyContent="center" mt={2}>
          <Button
            onClick={() => {
              Router.push("./register/create-partner-account");
            }}
            variant="contained"
            color="primary"
            sx={{
              width: "85%",
              background: "#47a0f1",
              height: "50px",
              textAlign: "center",
              marginTop: "15px",
              ":hover": {
                bgcolor: "#47a0f1",
                color: "white",
              },
            }}
          >
            Get Started Now
            <ArrowRightAltIcon style={{ marginLeft: "7px" }} />
          </Button>
        </Box>

        {/* Already Registered and Continue Registration Links */}
        <Typography variant="body2" component="div">
          <p style={{ fontWeight: "bold" }}>{Havingregistration}</p>

          <a href="#">{Noregistration}</a>
        </Typography>
      </CardContent>
    </Card>
  );
};

export default HeaderCard;
