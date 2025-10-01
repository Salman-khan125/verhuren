"use client";
import React, { useState } from "react";
import { Box, Button, useMediaQuery, createTheme } from "@mui/material";
import HelpOutlineSharpIcon from "@mui/icons-material/HelpOutlineSharp";
import Image from "next/image";
import StayIcon from "../../../assets/navbar/stay.png";
import flightIcon from "../../../assets/navbar/flight.png";
import MenuIcon from "@mui/icons-material/Menu";
import SearchBox from "../../../components/search-box/searchBox";
import { usePathname, useRouter } from "next/navigation";
import bgMain from "../../../assets/stays/bgmain.png";
import logo from "../../../assets/navbar/logos-1.png";
import CustomizedDialogs from "@/sections/stays/list-your-property/list-property-header/list-property-dialog-box";

const SaleHearder = () => {
  const router = useRouter();

  const pathname = usePathname();

  const [activeItem, setActiveItem] = useState("Stays");
  const theme = createTheme();
  const isMd = useMediaQuery(theme.breakpoints.up("md"));

  const handleItemClick = (item) => {
    setActiveItem(item);
    if (item === "Flights") {
      router.push("/flights");
    } else {
      router.push("/");
    }
  };

  const onSubmitHandler = (queryData) => {
    _search(queryData);
  };

  return (
    <>
      <Box
        sx={{
          backgroundImage: `url(${bgMain.src})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          // background: "#003b95",
          color: "white",
          padding: "20px",
          position: "relative",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ fontSize: "26px", fontWeight: "600", color: "#47a0f1" }}>
            Verhuren
          </Box>
          {isMd ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: "36px" }}>
              <Box
                sx={{ fontSize: "16px", fontWeight: 500, cursor: "pointer" }}
              >
                TRY
              </Box>
              <Box sx={{ cursor: "pointer" }}>
                <CustomizedDialogs />
              </Box>
              <Box>
                <HelpOutlineSharpIcon
                  sx={{
                    width: "20px",
                    height: "20px",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Button
                  sx={{
                    background: "#47a0f1",
                    color: "white",
                    textTransform: "capitalize",
                    fontSize: "16px",
                    fontWeight: 700,
                    borderRadius: "50px",
                    padding: "10px 30px 10px 30px",
                    cursor: "pointer",
                    "&:hover": {
                      background: "#47a0f1",
                      color: "white",
                    },
                  }}
                  onClick={() => router.push("/sign-in")}
                >
                  Sign In
                </Button>
              </Box>
            </Box>
          ) : (
            <MenuIcon fontSize="large" />
          )}
        </Box>

        <Box
          sx={{
            paddingY: "20px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              borderRadius: "100px",
              padding: "12px 16px 12px 16px",
              cursor: "pointer",
              border: activeItem === "Stays" ? "1px solid white" : "none",
              background: activeItem === "Stays" ? "#47a0f1" : "",
              "&:hover": {
                background: "#47a0f1",
                borderRadius: "100px",
                padding: "12px 16px 12px 16px",
              },
            }}
            onClick={() => handleItemClick("Stays")}
          >
            <Image src={StayIcon} alt="stay" width={20} height={20} />
            <Box sx={{ fontSize: "14px", fontWeight: "500" }}>Stays</Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              borderRadius: "100px",
              padding: "12px 16px 12px 16px",
              cursor: "pointer",
              border: activeItem === "Flights" ? "1px solid white" : "none",
              background: activeItem === "Flights" ? "#47a0f1" : "",
              "&:hover": {
                background: "#47a0f1",
                borderRadius: "100px",
              },
            }}
            onClick={() => handleItemClick("Flights")}
          >
            <Image src={flightIcon} alt="flight" width={20} height={20} />
            <Box
              sx={{ fontSize: "14px", fontWeight: "500", marginLeft: "4px" }}
            >
              Flights
            </Box>
          </Box>
        </Box>

        <Box>
          <Box
            sx={{
              fontSize: { lg: "48px", xs: "30px" },
              fontWeight: 700,
              lineHeight: "62px",
              color: "#fff",
            }}
          >
            Explore Your Next Travel Destination.
          </Box>
          <Box
            sx={{
              fontSize: { md: "24px", xs: "18px" },
              fontWeight: 400,
              lineHeight: "32px",
              paddingBottom: "1rem",
              color: "#fff",
            }}
          >
            Search for Special Offers on Stays, Properties, and More...
          </Box>

          <Box
            sx={{
              paddingBottom: "3rem",
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <Button
              sx={{
                background: "trnsparents",
                border: "2px solid #47a0f1",
                color: "#47a0f1",
                textTransform: "capitalize",
                fontSize: "16px",
                fontWeight: 700,
                padding: "10px 30px 10px 30px",
                borderRadius: "50px",
                cursor: "pointer",
                "&:hover": {
                  background: "#47a0f1",
                  color: "white",
                },
              }}
              onClick={() => router.push("/list-your-property")}
            >
              List your property
            </Button>

            <Button
              sx={{
                background: "#47a0f1",
                color: "white",
                textTransform: "capitalize",
                fontSize: "16px",
                fontWeight: 700,
                borderRadius: "50px",
                padding: "10px 30px 10px 30px",
                cursor: "pointer",
                "&:hover": {
                  background: "#47a0f1",
                  color: "white",
                },
              }}
              onClick={() => router.push("/sign-in")}
            >
              Register
            </Button>
          </Box>
        </Box>
      </Box>
      {pathname == "/flights" || pathname == "/flights/flights-details" ? null : (
        <SearchBox searchType="stays" onSubmit={onSubmitHandler} />
      )}
    </>
  );
};

export default SaleHearder;
