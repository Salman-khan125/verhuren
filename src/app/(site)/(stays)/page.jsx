import React from "react";
import { Box } from "@mui/material";
import TrendingDestination from "../../../sections/stays/trendingDestinations";
import ExplorePakistan from "../../../sections/stays/explore-pakistan";
import InstantDiscounts from "../../../sections/stays/instants-discount";
import TopUniqueProperties from "../../../sections/stays/top-unique-properties";
import InspirationOfNextTrip from "../../../sections/stays/inspiration-next-trip";
import HomeStays from "../../../sections/stays/home-stays";
import FindNextTrip from "../../../sections/stays/find-trip";
import SubscribeForm from "../../../sections/stays/subscribe-form";
import Offers from "../../../sections/stays/offers";
import DeginationData from "../../../sections/stays/degination";
import PropertyType from "../../../sections/stays/property-type";
import DestinationWeLove from "../../../sections/stays/destination-we-love";

const Stays = () => {
  return (
    <>
      <Box sx={{ padding: "20px" }}>
        <Box sx={{ paddingBottom: "3rem" }}>
          <Offers />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <TrendingDestination />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <ExplorePakistan />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <InspirationOfNextTrip />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <PropertyType />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <InstantDiscounts />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <TopUniqueProperties />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <HomeStays />
        </Box>
        <Box sx={{ paddingBottom: "1rem" }}>
          <DestinationWeLove />
        </Box>
        <Box>
          <FindNextTrip />
        </Box>
      </Box>
    </>
  );
};

export default Stays;
