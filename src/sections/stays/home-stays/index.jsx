"use client";

import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Image } from "semantic-ui-react";
import { Box, Typography, CardContent, Card } from "@mui/material";
import { homeArr } from "./Mock";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
    paritialVisibilityGutter: 60,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    paritialVisibilityGutter: 50,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    paritialVisibilityGutter: 30,
  },
};

const HomeStays = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          paddingBottom: "1rem",
        }}
      >
        <Typography
          sx={{ color: "#0c2c44", fontWeight: 600, fontSize: "26px" }}
        >
          Homes guests love
        </Typography>
        <Typography
          sx={{ color: "#47a0f1", fontWeight: 600, fontSize: "14px" }}
        >
          Discover Homes
        </Typography>
      </Box>
      <Box>
        <Carousel
          ssr
          partialVisbile
          itemClass="image-item"
          responsive={responsive}
        >
          {homeArr.map((item) => {
            return (
              <>
                <Card
                  sx={{
                    width: "380px",
                    height: "500px",
                    borderRadius: "16px",
                  }}
                >
                  <Image src={item.img.src} alt="green iguana" width={380} />
                  <CardContent>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "16px",
                        color: "#0c2c44",
                      }}
                    >
                      {item.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: "12px",
                        color: "#0c2c44",
                      }}
                    >
                      {item.country}, {item.city}
                    </Typography>
                    <Box
                      sx={{ display: "flex", gap: "5px", alignItems: "center" }}
                    >
                      <Box
                        sx={{
                          borderRadius: "4px",
                          background: "#47a0f1",
                          padding: "5px",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#fff",
                            fontWeight: 600,
                            fontSize: "14px",
                          }}
                        >
                          {item.rate}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 400,
                            fontSize: "12px",
                            color: "#0c2c44",
                          }}
                        >
                          {item.remarks}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 400,
                            fontSize: "12px",
                            color: "#0c2c44",
                          }}
                        >
                          {item.reviews} reviews
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </>
            );
          })}
        </Carousel>
      </Box>
    </>
  );
};

export default HomeStays;
