import React from "react";
import { Box, Divider, Typography } from "@mui/material";
import NumberOfBed from './NumberOfBed'
import NumberOfBathroom from './NumberOfBathroom'
import {
  PropertyRating,
  previosFilter,
  popularFilter,
  sustainabilityArr,
  cancellationPolicy,
  funThingToDo,
  mealArr,
  propertyTypeArr,
  landMarksArr,
  bedPreference,
  facilitiesArr,
  roomFacilitiesArr,
  neighbourHoodArr,
  roomAccessibility,
  propertyAccessibility,
  brandArr,

} from "./Mock";

const Filters = () => {
  return (
    <Box sx={{ border: "1px solid #47a0f1", borderRadius: "16px" }}>
      <Typography sx={{fontWeight: 600, fontSize: "16px",margin:"10px"}}>Filter by:</Typography>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
          Your previous filters
        </Typography>
        {previosFilter.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
          Popular filters
        </Typography>
        {popularFilter.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
          Sustainability
        </Typography>
        {sustainabilityArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
          Property rating
        </Typography>
        {PropertyRating.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Fun things to do
        </Typography>
        {funThingToDo?.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Cancellation policy
        </Typography>
        {cancellationPolicy.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>

      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Meals
        </Typography>
        {mealArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>

      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Property Type
        </Typography>
        {propertyTypeArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider/>
      <Box sx={{padding:"10px"}}>
        <NumberOfBed/>
      </Box>
      <Divider />
      <Box sx={{padding:"10px"}}>
        <NumberOfBathroom/>
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Landmarks
        </Typography>
        {landMarksArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Bed preference
        </Typography>
        {bedPreference.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Facilities
        </Typography>
        {facilitiesArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Room facilities
        </Typography>
        {roomFacilitiesArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Neighbourhood
        </Typography>
        {neighbourHoodArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Brands
        </Typography>
        {brandArr.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Property accessibility
        </Typography>
        {propertyAccessibility.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
      <Divider />
      <Box>
        <Typography sx={{ fontWeight: 600, fontSize: "16px", margin: "10px" }}>
        Room accessibility
        </Typography>
        {roomAccessibility.map((item) => {
          return (
            <>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginX: "10px",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  {item.checkBox}
                  <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                    {item.name}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "14px", fontWeight: 400 }}>
                  {item.number}
                </Typography>
              </Box>
            </>
          );
        })}
      </Box>
    </Box>
  );
};

export default Filters;
