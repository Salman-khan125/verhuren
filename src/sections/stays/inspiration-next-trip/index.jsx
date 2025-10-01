"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Box, Typography, Card, CardContent } from "@mui/material";
import { inspireOfNextTrip } from "./Mock";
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

const InspirationOfNextTrip = () => {
  const router = useRouter();
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <Typography
          sx={{ fontSize: "24px", fontWeight: 600, color: "#0c2c44" }}
        >
          Get inspiration for your next trip
        </Typography>
        <Link href="/" style={{ color: "#0c2c44" }}>
          View More
        </Link>
      </Box>
      <Box>
        <Carousel
          ssr
          partialVisbile
          itemClass="image-item"
          responsive={responsive}
        >
          {inspireOfNextTrip.map((item) => {
            return (
              <>
                <Card
                  sx={{
                    width: "380px",
                    borderRadius: "16px",
                    cursor: "pointer",
                  }}
                  onClick={() => router.push(`${item.link}`)}
                >
                  <Image src={item.img.src} alt="green iguana" width={380} height={280} />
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
                      {item.description}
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

export default InspirationOfNextTrip;
