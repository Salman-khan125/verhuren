"use client";
import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Image } from "semantic-ui-react";
import { explorePk } from "./Mock";
// import Image from "next/image";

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


const ExplorePakistan = () => {
  return (
    <>
      <Box>
        <Typography
          sx={{ color: "#0c2c44", fontWeight: 600, fontSize: "26px" }}
        >
          Explore Pakistan
        </Typography>
        <Typography
          sx={{ color: "#0c2c44", fontWeight: 500, fontSize: "14px" }}
        >
          These popular destinations have a lot to offer
        </Typography>
      </Box>

      <Box>
        <Carousel
          ssr
          partialVisbile
          itemClass="image-item"
          responsive={responsive}
          
        >
          {explorePk.map((item) => {
            return (
              <>
                <Box>
                  <Box
                    sx={{
                      paddingTop: "1rem",
                      cursor: "pointer",
                    }}
                  >
                    <Image
                      src={item.img.src}
                      alt="noimage"
                      width={380}
                      height={350}
                      style={{ borderRadius: "16px" }}
                    />
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "16px",
                      color: "#0c2c44",
                    }}
                  >
                    {item.cityName}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: "14px",
                      color: "#0c2c44",
                    }}
                  >
                    {item.totalProperty} properties
                  </Typography>
                </Box>
              </>
            );
          })}
        </Carousel>
      </Box>
    </>
  );
};

export default ExplorePakistan;
