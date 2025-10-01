import React from "react";
import { Grid, Typography, Card, CardContent, CardMedia } from "@mui/material";
import register from "../../../../assets/stays/trending/paper.png";
import robust from "../../../../assets/stays/trending/robust.png";
import secure from "../../../../assets/stays/trending/secure.png";
import streamline from "../../../../assets/stays/trending/streamline.png";
import transparent from "../../../../assets/stays/trending/transparent.png";
import property from "../../../../assets/stays/trending/property.png";
import Image from "next/image";
import Box from "@mui/material/Box";

const ManageServices = () => {
  const cardData = [
    {
      id: 1,
      imageUrl: register,
      title: "Quick registration",
      description: "Set up your property listing in 15 minutes",
      // Replace with actual image URL
    },
    {
      id: 2,
      imageUrl: property,
      description:
        "Quickly import your property information from other travel sites",
      title: "Easy property import", // Replace with actual image URL
    },
    {
      id: 3,
      imageUrl: robust,
      description:
        "We offer customer support in 45 languages and provide partners with Pulse, our booking management app",
      title: "Robust support", // Replace with actual image URL
    },
    {
      id: 4,
      imageUrl: secure,
      description:
        "Get guaranteed payouts and fraud protection with Online Payments by Verhuren",
      title: "Secure growth", // Replace with actual image URL
    },
    {
      id: 5,
      imageUrl: streamline,
      description:
        " Manage your property efficiently by working with one of our 600+ trusted Connectivity providers",
      title: "Streamlined work", // Replace with actual image URL
    },
    {
      id: 6,
      imageUrl: transparent,
      description:
        "Understand what and who you’re paying with transparent commission",
      title: "Transparent commission", // Replace with actual image URL
    },
  ];

  return (
    <div style={{ padding: "10%" }}>
      {/* Top Header */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Manage your property with ease
      </Typography>

      {/* Card Section */}
      <Grid container spacing={2}>
        {cardData.map((card) => (
          <Grid
            item
            key={card.id}
            xs={12}
            md={6}
            sx={{ background: "inherit" }}
          >
            <Card
              sx={{
                boxShadow: "none",
                width: "80%",
                padding: "10px",
                borderRadius: "15px",
              }}
            >
              <Image
                src={card.imageUrl}
                alt="Your Image"
                width={100}
                height={100}
              />

              <CardContent>
                <Typography
                  variant="h5"
                  component="div"
                  sx={{ fontWeight: "bold" }}
                >
                  {card.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default ManageServices;
