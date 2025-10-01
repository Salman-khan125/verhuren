"use client";
import Image from "next/image";
import React from "react";
import { hotelDataArr } from "./Mock";
import { Box, Typography, CardContent, Button, Grid } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";

const HotelsMain = () => {
  const router = useRouter();
  return (
    <>
      <Box sx={{ paddingBottom: "1rem" }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            color: "#0c2c44",
          }}
        >
          Lahore: 248 properties
        </Typography>
      </Box>
      <Grid container spacing={[5, 5]}>
        {hotelDataArr?.map((item, i) => {
          return (
            <Grid item lg={6} md={6} sm={6} xs={12}>
              <Box
                onClick={() => router.push("/hotels/hotels-details")}
                key={i}
                sx={{
                  border: "1px solid #0c2c44",
                  padding: "1rem",
                  borderRadius: "16px",
                  cursor: "pointer",
                  boxShadow: "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    borderRadius: "16px",
                    flexWrap: "wrap",
                    flexDirection: {
                      lg: "row",
                      md: "row",
                      sm: "row",
                      xs: "column",
                    },
                  }}
                >
                  <Box position="relative">
                    <Image
                      src={item.img}
                      alt="img"
                      width={300}
                      height={300}
                      style={{ borderRadius: "16px" }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        display: {
                          lg: "block",
                          md: "block",
                          sm: "block",
                          xs: "none",
                        },
                        top: "1rem",
                        zIndex: 999,
                        color: "white",
                        right: 15,
                      }}
                    >
                      {item.heartIcon}
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <CardContent>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "20px",
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            color: "#0c2c44",
                          }}
                        >
                          {item.name <= 40
                            ? item.name
                            : item.name.substr(0, 40) + "..."}
                        </Typography>
                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 600,
                              fontSize: { lg: "16px", xs: "14px" },
                              color: "#0c2c44",
                            }}
                          >
                            {item.condition}
                            <span
                              style={{
                                background: " #47a0f1",
                                color: "white",
                                padding: "5px",
                                marginLeft: "10px",
                                fontSize: "14px",
                                fontWeight: 500,
                                borderRadius: "4px",
                              }}
                            >
                              {item.conditionrating}
                            </span>
                          </Typography>
                          <Typography
                            sx={{
                              color: "#0c2c44",
                              fontWeight: 600,
                              fontSize: { lg: "16px", xs: "14px" },
                            }}
                          >
                            {item.review} review
                          </Typography>
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "15px",
                          flexWrap: "wrap",
                        }}
                      >
                        <Link
                          href="/"
                          style={{ fontWeight: 600, color: "#0c2c44" }}
                        >
                          {item.city}
                        </Link>
                        <Link
                          href="/"
                          style={{ fontWeight: 600, color: "#0c2c44" }}
                        >
                          {item.map}
                        </Link>
                        <Typography sx={{ fontSize: "12px", color: "#0c2c44" }}>
                          {item.distance}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          fontSize: "14px",
                          paddingTop: "12px",
                          paddingBottom: "12px",
                          color: "#0c2c44",
                        }}
                      >
                        {item.leavesRating} Travel Sustainable Level 2
                      </Box>
                      <Typography
                        sx={{
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "#0c2c44",
                        }}
                      >
                        {item.roomType}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "#0c2c44",
                        }}
                      >
                        {item.totalBed}
                      </Typography>
                      {item.rules.map((items) => {
                        return (
                          <Box sx={{ paddingTop: "8px" }}>
                            <Typography
                              sx={{
                                display: "flex",
                                color: "green",
                                fontWeight: 500,
                                fontSize: "14px",
                                color: "#0c2c44",
                              }}
                            >
                              {item.iconOne} {items.rule}
                            </Typography>
                          </Box>
                        );
                      })}
                      <Box
                        sx={{
                          display: "flex",
                          gap: "1rem",
                          justifyContent: {
                            lg: "flex-end",
                            md: "flex-end",
                            sm: "center",
                            xs: "center",
                          },
                        }}
                      >
                        <Button
                          sx={{
                            background: "#47a0f1",
                            color: "#ffffff",
                            fontSize: "14px",
                            fontWeight: 600,
                            borderRadius: "8px",
                            textTransform: "capitalize",
                            "&: hover": {
                              background: "#47a0f1",
                            },
                          }}
                        >
                          See Availability
                        </Button>
                      </Box>
                    </CardContent>
                  </Box>
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default HotelsMain;
