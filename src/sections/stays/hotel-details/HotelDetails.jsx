import React from "react";
import { Grid } from "@mui/material";
import SideSearch from "./SideSearch/SideSearch";
import HotelInfo from "./hotel-info/HotelInfo";
import TableData from "../hotel-details/hotel-info/TableData/TableData";
import Information from "../hotel-details/hotel-info/Information";
import GuestReview from "../hotel-details/hotel-info/GuestReview";
import PropertyQuestion from "../hotel-details/hotel-info/PropertyQuestion";
import PropertySurrounding from "../hotel-details/hotel-info/PropertySurrounding";
import HostelFacilities from "./hotel-info/HostelFacilities";
import HostelRules from "./hotel-info/HotelRules";
import Faqs from "./hotel-info/Faqs";
import BestOfAll from './hotel-info/BestOfAll';


const HotelDetails = () => {
  return (
    <>
      <Grid
        container
        spacing={3}
        sx={{
          paddingX: {
            xl: "20rem",
            lg: "10rem",
            md: "5rem",
            sm: "2rem",
            xs: "1rem",
          },
          paddingTop: "4rem",
        }}
      >
        <Grid item lg={3}>
          <SideSearch />
        </Grid>
        <Grid item lg={9}>
          <HotelInfo />
        </Grid>
        <Grid item lg={12} xs={12}>
          <TableData />
        </Grid>
        <Grid item lg={12} xs={12}>
          <Information />
        </Grid>
        <Grid item lg={12} xs={12}>
          <GuestReview />
        </Grid>
        <Grid item lg={12} xs={12}>
          <PropertyQuestion />
        </Grid>
        <Grid item lg={12} xs={12}>
          <PropertySurrounding />
        </Grid>
        <Grid item lg={12} xs={12}>
          <HostelFacilities />
        </Grid>
        <Grid item lg={12} xs={12}>
          <HostelRules />
        </Grid>
        <Grid item lg={12} xs={12}>
          <Faqs />
        </Grid>
        <Grid item lg={12} xs={12}>
          <BestOfAll/>
        </Grid>
      </Grid>
    </>
  );
};

export default HotelDetails;
