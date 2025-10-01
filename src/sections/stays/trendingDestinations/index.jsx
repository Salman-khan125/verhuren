"use client";
import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import Image from "next/image";
import lahore from "../../../assets/stays/trending/lahirenight.jpg";
import pkFlag from "../../../assets/stays/trending/pkflag.png";
import dbFlag from "../../../assets/stays/trending/dubaiflag.png";
import dubai from "../../../assets/stays/trending/Dubainight.webp";
import Isb from "../../../assets/stays/trending/islamabadnight.jpg";
import karachi from "../../../assets/stays/trending/karachinight.webp";
import turkey from "../../../assets/stays/trending/turkeynight.jpg";
import turkFlag from "../../../assets/stays/trending/turkflag.png";
import maldive from "../../../assets/stays/trending/maldive.png";
import { useRouter } from "next/navigation";

const trendingDestinations = [
  {
    id: "1",
    img: lahore,
    city: "Lahore",
    flag: pkFlag,
    xs: 12,
    sm: 12,
    md: 3,
  },
  {
    id: "2",
    img: dubai,
    city: "Dubai",
    flag: dbFlag,
    xs: 12,
    sm: 12,
    md: 6,
  },
  {
    id: "3",
    img: Isb,
    city: "Islamabad",
    flag: pkFlag,
    xs: 12,
    sm: 6,
    md: 3,
  },
  {
    id: "4",
    img: karachi,
    city: "Karachi",
    flag: pkFlag,
    xs: 12,
    sm: 6,
    md: 3,
  },
  {
    id: "5",
    img: turkey,
    city: "Turkey",
    flag: turkFlag,
    xs: 12,
    sm: 6,
    md: 6,
  },
  {
    id: "5",
    img: maldive,
    city: "Maldive",
    flag: turkFlag,
    xs: 12,
    sm: 6,
    md: 3,
  },
];

const TrendingDestination = () => {
  const router = useRouter();
  return (
    <>
      <Box sx={{ paddingBottom: "1rem" }}>
        <Typography
          sx={{ color: "#0c2c44", fontWeight: 600, fontSize: "26px" }}
        >
          Trending destinations
        </Typography>
        <Typography>
          Most popular choices for travellers from Pakistan
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {trendingDestinations.map((item, i) => {
          return (
            <Grid
              item
              xl={item.md}
              lg={item.md}
              md={item.md}
              sm={item.sm}
              xs={item.xs}
            >
              <Box
                onClick={() => router.push("/hotels")}
                key={i}
                sx={{
                  background: `url(${item.img.src})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  cursor: "pointer",
                  borderRadius: "8px",
                  height: "300px",
                  paddingTop: "0.8rem",
                  paddingLeft: "1rem",
                  "&:hover": {
                    boxShadow:
                      "18px 18px 36px #bababa, -18px -18px 36px #ffffff",
                  },
                }}
              >
                <Box
                  sx={{
                    background:
                      "linear-gradient(90deg, #FFFFFF 0%, rgba(19, 113, 251, 0.00) 100%)",
                    borderRadius: "16px",
                    width: "150px",
                    padding: "0.8rem",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: "18px",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      color: "#0c2c44",
                    }}
                  >
                    {item.city}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default TrendingDestination;
