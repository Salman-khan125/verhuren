"use client";

import { Box, Typography, Card, CardContent } from "@mui/material";
import React from "react";
import { propertyTypeArr } from "./Mock";
import { useRouter } from "next/navigation";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Image } from "semantic-ui-react";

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

const PropertyType = () => {
  const router = useRouter();
  return (
    <>
      <Box>
        <Typography
          sx={{
            fontSize: "24px",
            fontWeight: 600,
            paddingBottom: "1rem",
            color: "#0c2c44",
          }}
        >
          Browse by property type
        </Typography>
      </Box>
      <Box>
        <Carousel
          ssr
          partialVisbile
          itemClass="image-item"
          responsive={responsive}
        >
          {propertyTypeArr.map((item) => {
            return (
              <>
                <Card
                  sx={{
                    width: "380px",
                    cursor: "pointer",
                    borderRadius: "16px",
                  }}
                  onClick={() => router.push(`${item.link}`)}
                >
                  <Image src={item.img.src} alt="green iguana" width={380} height={ 250} />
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

export default PropertyType;
