"use client"
import { Grid, Box,Button} from '@mui/material'
import React, { useRef,useState } from 'react';
import PropertyCard from './property-type-card'
import HorizontalNonLinearStepper from './select-type-stepper'
import CreateContactNavbar from '../../../../components/list-your-property-Navbar/create-contact-navbar'
import StepperHeader from './select-type-header'
import Facilities from '../facilities-and-services/facilities-and-services'
import LayoutPricing from '../layout-pricing/layout-pricing'
import PropertyPhotos from '../property-photos/properties-photos'
import Payment from '../payment/payment'
import PoliciesMain from '../policies/policiesMain'
export default function SelectTypeOfProperty() {
  const [count,setCount]=useState(0)
  const childRef = useRef(null);
  // const callChildMethod = () => {
  //   if (childRef.current) {
  //     // Call the method in the child component
  //     childRef.current.handleNext();
  //   }
  // };
  const catchChild=(v)=>{
    setCount(v)
  }
  switch (count) {
    case 0:
      return (
        <>
        <div style={{width:'100%',height:'auto',}}>
          <CreateContactNavbar/>
        <div style={{width:"90%",margin:"0% auto",marginTop:"10px",backgroundColor:'transparent'}}>
        <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
        </div>
        <Grid container sx={{width:'100%',margin:"0% auto",padding:"3% 0%",background:'transparent',px:1}}>
          <Grid md={12} item>
          <StepperHeader/>
         
          </Grid>
          <Box sx={{marginTop:"10px",width:'100%',display:'flex',justifyContent:'end'}}>
        <Button onClick={()=>{childRef.current()}} sx={{width:'200px',textAlign:'center',background:"#47a0f1",":hover": { bgcolor:"#47a0f1",color: "white"}}} variant="contained" >Continue</Button>
        </Box>
        </Grid>
        </div>
        </>
      )
      
      break;
      case 1:
      return (
        <>
        <div style={{width:'100%',height:'auto'}}>
          <CreateContactNavbar/>
        <div style={{width:"90%",margin:"0% auto",marginTop:"10px"}}>
        <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
        </div>
        <Grid container sx={{width:'100%',margin:"0% auto",}}>
          <LayoutPricing/>
        </Grid>
       
        </div>
        
        </>
      )
      
      break;
      case 2:
        return (
          <>
          <div style={{width:'100%',height:'auto'}}>
            <CreateContactNavbar/>
          <Box sx={{width:"95%",margin:"0% auto",marginTop:"10px"}}>
          <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
          </Box>
            
          <Grid container sx={{width:'100%',p:1}}>
          <Grid sm={12} >
          <Facilities/>
          </Grid>
        </Grid>
          
         
          </div>
          
          </>
        )
        
        break;
        case 3:
        return (
          <>
          <div style={{width:'100%',height:'auto'}}>
            <CreateContactNavbar/>
          <div style={{width:"95%",margin:"0% auto",marginTop:"10px"}}>
          <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
          </div>
            
          <h1>Amenties</h1>
          
         
          </div>
          
          </>
        )
        
        break;
        case 4:
        return (
          <>
          <div style={{width:'100%',height:'auto',}}>
            <CreateContactNavbar/>
          <div style={{width:"95%",margin:"0% auto",marginTop:"10px"}}>
          <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
          </div>
            
          <Grid container sx={{width:'100%',padding:2}}>
          <PropertyPhotos/>
        </Grid>
          
         
          </div>
          
          </>
        )
        break;
        case 5:
          return (
            <>
            <div style={{width:'100%',height:'auto',}}>
              <CreateContactNavbar/>
            <div style={{width:"95%",margin:"0% auto",marginTop:"10px"}}>
            <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
            </div>
              
            <Grid container sx={{width:'100%',margin:"0% auto",padding:2}}>
            <PoliciesMain/>
            <Box sx={{width:'100%',display:'flex',justifyContent:'end'}}>
           <Button variant="contained" sx={{marginTop:1,width:'200px',padding:2,background:"#47a0f1",":hover": { bgcolor:"#47a0f1",color: "white"}}} >Continue</Button>
           </Box>
          </Grid>
            
           
            </div>
            
            </>
          )
          
          break;
  
        break;
        case 6:
          return (
            <>
            <div style={{width:'100%',height:'auto',}}>
              <CreateContactNavbar/>
            <div style={{width:"95%",margin:"0% auto",marginTop:"10px"}}>
            <HorizontalNonLinearStepper ParentActivePage={catchChild} childRef={childRef} />
            </div>
              
            <Grid container sx={{width:'100%',margin:"0% auto",padding:'3%'}}>
            <Payment/>
          </Grid>
            
           
            </div>
            
            </>
          )
          
          break;
  
    default:
      break;
  }
  
   
  
}
