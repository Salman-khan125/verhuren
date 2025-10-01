"use client"
import React, { useState } from 'react';
import QAdropdown from './question-answer-dropdown';
import { Typography, Grid } from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

export default function QuestionAnswer() {
  const [expandedItems, setExpandedItems] = useState([]);

  const names = [
    {
      my: 'descriptionFirst',
      title: 'What happens if my property is damaged by a guest?',
      description:
        'Property owners can request damage deposits from guests. Deposits help cover any potential damage caused by a guest, offering some reassurance that your property will be treated respectfully. If anything goes wrong, it can be reported to our team through our misconduct reporting feature',
    },
    {
      my: 'descriptionSecond',
      title: 'When will my property go online?',
      description:
        'Once you finish creating your listing, you can open your property for bookings on our site. We may ask you to verify your property before you can start accepting bookings, but you can use this time to get familiar with the Extranet and get prepared for your first guests.',
    },
  ];

  const toggleDescription = (itemId) => {
    setExpandedItems((prevExpandedItems) => {
      if (prevExpandedItems.includes(itemId)) {
        // Item is expanded, so collapse it
        return prevExpandedItems.filter((id) => id !== itemId);
      } else {
        // Item is collapsed, so expand it
        return [...prevExpandedItems, itemId];
      }
    });
  };

  return (
    <>
      <div style={{ width: '100', height: '400px', padding: '5%' }}>
        <Typography variant='h4' fontWeight='bold'>Your questions answered</Typography>
        <Grid container spacing={2} sx={{ marginTop: '20px' }}>
          {names.map((myitem, index) => (
            
            <>
            <Grid key={index} md={6} sm={12} sx={{}}>
                
              <div style={{ display: 'flex' }}>
               
                <Typography variant='h6' sx={{ marginLeft: '10px',fontWeight:'bold',}}
                  onClick={() => toggleDescription(myitem.my)}><hr style={{width:'550px',color:'red',height:'0.5px'}} />{myitem.title} <span><ArrowDropDownIcon /></span></Typography>
              </div>
              {expandedItems.includes(myitem.my) ? (
                <Typography sx={{width:'90%'}}>{myitem.description}</Typography>
              ) : (
                ''
              )}
              <hr style={{width:'550px',marginLeft:'10px'}}/>
            </Grid>
            </>
          ))}
        </Grid>
        <Typography marginTop={6}>Still have questions? Find answers to all your questions in our FAQ</Typography>
      </div>
    </>
  );
}
