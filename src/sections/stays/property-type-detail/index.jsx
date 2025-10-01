"use client";

import React, { useState } from "react";
import {
  Typography,
  Box,
  Grid,
  Tabs,
  Tab,
  Button,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import PropTypes from "prop-types";
import {
  tonightRate,
  weeEndRate,
  trendingHotelDestination,
  FaqsBookingArr,
  tourWorld,
} from "./Mock";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const PropertyTypeDetail = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ margin: "2rem" }}>
      <Box>
        <Typography sx={{ fontSize: "24px", fontWeight: 600 }}>
          Last minute hotels near you
          <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
            Find a great deal on a hotel for tonight or an upcoming trip
          </Typography>
        </Typography>
      </Box>
      <Grid container>
        <Grid item lg={12}>
          <Box sx={{ marginTop: "1rem" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              sx={{
                ".css-1h9z7r5-MuiButtonBase-root-MuiTab-root.Mui-selected": {
                  color: `#003b95`,
                  fontWeight: 600,
                  borderRadius: "24px",
                  border: "1px solid #003b95",
                },
              }}
              TabIndicatorProps={{
                sx: {
                  background: "transparent",
                },
              }}
            >
              <Tab label="Hotels for Tonight" {...a11yProps(0)} />
              <Tab label="Hotels for weekend" {...a11yProps(1)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <Grid container spacing={2}>
              {tonightRate.map((item) => {
                return (
                  <>
                    <Grid item lg={6}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 600 }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Grid container spacing={2}>
              {weeEndRate.map((item) => {
                return (
                  <>
                    <Grid item lg={6}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 600 }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
        </Grid>
      </Grid>
      <Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <Typography sx={{ fontSize: "24px", fontWeight: 600 }}>
            Trending hotel destinations
            <Typography sx={{ fontSize: "12px", fontWeight: 400 }}>
              Explore destinations currently popular with travellers from
              Pakistan
            </Typography>
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            overflowX: "scroll",
            gap: "1rem",
            width: "100%",
            "&::-webkit-scrollbar": {
              width: "0px",
            },
          }}
        >
          {trendingHotelDestination.map((item) => {
            return (
              <>
                <Card sx={{ minWidth: "280px", padding: "0.7rem" }}>
                  <Image src={item.img} alt="green iguana" height={280} />
                  <CardContent>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "16px",
                        color: "#1a1a1a",
                      }}
                    >
                      {item.name} ,{item.country}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: "14px",
                        color: "#1a1a1a",
                      }}
                    >
                      {item.description}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: "14px",
                        color: "green",
                      }}
                    >
                      {item.subDescription}
                    </Typography>
                  </CardContent>
                </Card>
              </>
            );
          })}
        </Box>
      </Box>
      <Box sx={{ paddingTop: "0.5rem" }}>
        <Typography sx={{ fontSize: "24px", fontWeight: 600 }}>
          FAQs about hotels on Verhuren
        </Typography>
      </Box>
      <Box sx={{ marginX: "4REM", marginY: "2REM" }}>
        {FaqsBookingArr.map((item) => {
          return (
            <>
              <Accordion>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls="panel1a-content"
                  id="panel1a-header"
                >
                  <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
                    {item.ques}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    {item.ans}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </>
          );
        })}
      </Box>
      <Box>
        <Typography
          sx={{ fontSize: "24px", fontWeight: 600, textAlign: "center" }}
        >
          A whole world of hotels
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, textAlign: "center" }}
          >
            Book the perfect room in the best hotel, wherever it is you're
            heading
          </Typography>
        </Typography>
      </Box>
      <Grid container>
        <Grid item lg={12}>
          <Box
            sx={{
              marginTop: "1rem",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              sx={{
                ".css-1h9z7r5-MuiButtonBase-root-MuiTab-root.Mui-selected": {
                  color: "#0c2c44",
                  fontWeight: 600,
                  borderRadius: "24px",
                  border: "1px solid #003b95",
                },
              }}
              TabIndicatorProps={{
                sx: {
                  background: "transparent",
                },
              }}
            >
              <Tab label="Africa" {...a11yProps(0)} />
              <Tab label="Asia" {...a11yProps(1)} />
              <Tab label="Europe" {...a11yProps(1)} />
              <Tab label="Noth America" {...a11yProps(1)} />
              <Tab label="Ocenia" {...a11yProps(1)} />
              <Tab label="South America" {...a11yProps(1)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <Grid container spacing={2}>
              {tourWorld.map((item) => {
                return (
                  <>
                    <Grid item lg={4}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          width: "500px",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#0c2c44",
                              }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#0c2c44",
                              }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Grid container spacing={2}>
              {tourWorld.map((item) => {
                return (
                  <>
                    <Grid item lg={4}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          width: "500px",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#0c2c44",
                              }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#0c2c44",
                              }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Grid container spacing={2}>
              {tourWorld.map((item) => {
                return (
                  <>
                    <Grid item lg={4}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          width: "500px",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#0c2c44",
                              }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#0c2c44",
                              }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                fontWeight: 500,
                                color: "#0c2c44",
                              }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={3}>
            <Grid container spacing={2}>
              {tourWorld.map((item) => {
                return (
                  <>
                    <Grid item lg={4}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          width: "500px",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 600 }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={4}>
            <Grid container spacing={2}>
              {tourWorld.map((item) => {
                return (
                  <>
                    <Grid item lg={4}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          width: "500px",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 600 }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={5}>
            <Grid container spacing={2}>
              {tourWorld.map((item) => {
                return (
                  <>
                    <Grid item lg={4}>
                      <Box
                        sx={{
                          display: "flex",
                          borderRadius: "16px",
                          justifyContent: "space-between",
                          padding: "1rem",
                          width: "500px",
                          boxShadow:
                            "20px 20px 60px #bebebe ,-20px -20px 60px #ffffff;",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: "5px",
                          }}
                        >
                          <Image src={item.img} alt="no image" />
                          <Box sx={{ marginLeft: "4px" }}>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 600 }}
                            >
                              {item.address}
                            </Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            alignContent: "space-between",
                          }}
                        >
                          <Box
                            sx={{
                              padding: "8px",
                              borderRadius: "8px",
                              background: "#003b95",
                            }}
                          >
                            <Typography
                              sx={{
                                textAlign: "center",
                                color: "white",
                              }}
                            >
                              {item.rate}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              From
                            </Typography>
                            <Typography
                              sx={{ fontSize: "16px", fontWeight: 600 }}
                            >
                              {item.charges}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "14px", fontWeight: 500 }}
                            >
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </>
                );
              })}
            </Grid>
          </CustomTabPanel>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PropertyTypeDetail;
