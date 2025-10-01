"use client";
import { Container, Typography, Button, Box } from "@mui/material";
import { experimentalStyled as styled } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import ApartmentIcon from "@mui/icons-material/Apartment";
import HomeIcon from "@mui/icons-material/Home";
import HotelIcon from "@mui/icons-material/Hotel";
import MuseumIcon from "@mui/icons-material/Museum";
import CreateContactNavbar from "../../../../components/list-your-property-Navbar/create-contact-navbar";
import { useRouter } from "next/navigation";

const Item = styled(Paper)(({ theme }) => ({
  justifyItems: "flex-start",
  textAlign: "center",
}));

function Booking() {
  const Route = useRouter();
  const BookingType=[
    {
    title:'Apartment',
    description:' Furnished and self-catring accommodations where guests rent the entire place.',
    buttonName:'List your property',
    Icon:ApartmentIcon
  },
  {
    title:'Homes',
    description:'Properties like apartments, vacation homes, villas, etc.',
    buttonName:' List your property',
    Icon:HomeIcon
  },
  {
    title:'Hotel, B&Bs & More.',
    description:'Properties like hotels, B&Bs, guest house, hotels, condo hotels, etc.;Hotel, B&Bs & More   ',
    buttonName:' List your property',
    Icon:HotelIcon
  },
  {
    title:'Alternative Places',
    description:' Properties like boats, campgrounds, luxury tents, etc.',
    buttonName:'List your property',
    Icon:MuseumIcon
  },
]

  return (
    <>
      <CreateContactNavbar />
      <Grid sx={{p:2}}>
        
      <Grid xs={12} my={2}>
        <Typography variant="h6" sx={{ color: "#535454" }}>
          {" "}
          List your property on Verhuren and start welcoming huests in no time!{" "}
        </Typography>
        <br />
        <Typography sx={{  fontSize: 15, color: "#7c7d7d" }}>
          {" "}
          To get started, select the type of property you want to list on
          Verhuren{" "}
        </Typography>
        </Grid>

          <Grid xs={12}  >
           <Grid   container spacing={2} >
           {BookingType.map((item,index)=>(
            <Grid item md={3} sm={6} xs={12}>
              <Box sx={{
              minHeight: 240,
             background:'white',
             display:'flex',
             justifyContent:'center',
             alignItems:'center',
             flexDirection:'column',
             textAlign:'center',
             boxShadow:'4',
             borderRadius:3
            }}   >
              {item.Icon && <item.Icon color="primary" sx={{ marginTop: 3, fontSize: 45, color: "#47a0f1" }}/> }
              
              <Typography variant="h7" fontWeight="bold">
                {item.title}
              </Typography>
              <Typography sx={{ fontSize: 11, padding: 2, paddingTop: 1 ,width:'70%'}}>
               {item.description}
              </Typography>
              <Box >
              <Button
                onClick={() => {
                  Route.push("apartement");
                }}
                sx={{
                  
                  width: 180,
                  fontSize: 10,
                  textTransform: "none",
                  background: "#47a0f1",
                  ":hover": { bgcolor: "#47a0f1", color: "white" },
                }}
                variant="contained"
              >
                {item.buttonName}
              </Button>
              </Box>
              </Box>
            </Grid>
))}
           </Grid>
          </Grid>
        
      </Grid>
      
    </>
  );
}

export default Booking;
