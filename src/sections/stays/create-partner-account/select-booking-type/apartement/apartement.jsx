"use client";
import React from "react";
import { Container, Typography, Button, ButtonGroup ,Box} from "@mui/material";
import { experimentalStyled as styled } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { useRouter } from "next/navigation";
import CreateContactNavbar from "@/components/list-your-property-Navbar/create-contact-navbar";


const Item = styled(Paper)(({ theme }) => ({
  justifyItems: "flex-start",
  textAlign: "center",
}));



const Book = () => {
  const Route = useRouter();


  return (
    <>
      <CreateContactNavbar/>
     
        <Grid container sx={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%',height:'calc(100vh - 70px)'}}>
          <Grid sm={4} items sx={{boxShadow:4,display:'flex',justifyContent:'center',flexDirection:'column',textAlign:'center',p:2,borderRadius:3,background:'white'}}>
            <Typography >You're listing</Typography>
            <Box>
            <ApartmentIcon
              color="primary"
              sx={{ fontSize: 30 }}
            />
            </Box>
            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{ marginRight: 5, marginLeft: 5 }}
            >
              One apartments where guest can book the entire place{" "}
            </Typography>
            <Typography sx={{ fontSize: 15, marginTop: 9 }}>
              Does this sound like your property?
            </Typography>
           
            <Box
              
              sx={{ marginTop: 3,display:'flex',justifyContent:'center' ,flexDirection:'column',mx:'auto',textAlign:'center'}}
            >
              <Button
                onClick={() => {
                  Route.push("/select-type-of-property");
                }}
                variant="contained"
                sx={{
                  fontSize: 15,
                  textTransform: "none",
                  borderColor: "red",
                  height: 40,
                  width: 410,
                  color: "white",
                  background: "#47a0f1",
                  ":hover": { bgcolor: "#47a0f1", color: "white" },
                }}
              >
                Continue
              </Button>
               <Button
                variant="outlined"
                sx={{
                  fontSize: 15,
                  textTransform: "none",
                  mt:2,
                  height: 40,
                  width: 410,
                  borderColor: "white",
                  color: "white",
                  background: "#47a0f1",
                  ":hover": { bgcolor: "#47a0f1", color: "white" },
                }}
              >
                No, I need to make a change
              </Button>
            </Box>
          </Grid>
        </Grid>
    </>
  );
};

export default Book;
