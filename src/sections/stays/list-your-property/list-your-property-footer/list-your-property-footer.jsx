import React from "react";
import {
  Grid,
  Typography,
  List,
  ListItem,
  Box,
  Divider,
  Flex,
} from "@mui/material";
import HeaderCard from "../list-property-header/list-property-header-card";
import MyComponent from "../../create-partner-account/parnter-home-section/partner-navbar-card";
const Footer = ({ componentName }) => {
  const footerArray = [
    {
      title: "Discover",
      list: ["Trust & Safety"],
    },
    {
      title: "Useful links",
      list: ["Extranet", "Pulse for Android", " Pulse for iOS"],
    },
    {
      title: "Support",
      list: ["Partner Help", "Partner Community", "How-to videos"],
    },
  ];
  return (
    <footer
      style={{ padding: "7%", backgroundColor: "#47a0f1", color: "white" }}
    >
      {/* Top Section */}
      <Grid
        container
        spacing={2}
        sx={{ display: "flex", alignItems: "center" }}
      >
        {/* Left Section */}
        <Grid item xs={7} alignContent="center" alignItems="center">
          {/* Add content for the left section */}
          <Typography variant="h3" fontWeight="bold">
            Sign up and start
          </Typography>
          <Typography variant="h3" fontWeight="bold">
            {" "}
            welcoming guests today!
          </Typography>
        </Grid>

        {/* Right Section */}
        <Grid item xs={5}>
          {/* Add content for the right section */}

          {componentName == "partnerSection" ? <MyComponent /> : <HeaderCard />}
        </Grid>
      </Grid>

      {/* Three Sections */}
      <Grid container spacing={2} marginTop={5}>
        {footerArray.map((section) => (
          <Grid key={section.title} item xs={4}>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                {section.title}
              </Typography>
              <List>
                {section.list.map((item) => (
                  <ListItem key={item}>
                    <a href="" style={{ color: "white", fontSize: "12px" }}>
                      {item}
                    </a>
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>
        ))}
        <Divider
          c
          sx={{
            mt: 4,
            mb: 2,
            marginTop: "20px",
            width: "100%",
            backgroundColor: "white",
          }}
        />
      </Grid>

      {/* Two Sections (Flex Layout) */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "white",
          marginTop: "25px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Content for the first flex section */}
          <a href="" style={{ color: "white", fontSize: "14px" }}>
            About Us
          </a>
          <span style={{ margin: "0px 10px" }}>|</span>
          <a href="" style={{ color: "white", fontSize: "14px" }}>
            Privacy & Cookie Statement
          </a>
        </div>
        <div>
          {/* Content for the second flex section */}
          <Typography variant="p">
            © Copyright{" "}
            <a href="" style={{ color: "white", fontSize: "14px" }}>
              Verhuren
            </a>{" "}
            2023
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
