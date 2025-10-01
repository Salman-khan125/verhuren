import React from "react";
import { Box, Typography } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { FaqsArr } from "./Mock";

const Faqs = () => {
  return (
    <>
      <Box sx={{ paddingTop: "0.5rem" }}>
        <Typography
          sx={{ fontSize: "24px", fontWeight: 600, color: "#0c2c44" }}
        >
          FAQs about Continental Girls Hostel Muhafiz Town Phase 2
        </Typography>
      </Box>
      <Box>
        {FaqsArr.map((item) => {
          return (
            <>
              <Accordion>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls="panel1a-content"
                  id="panel1a-header"
                >
                  <Typography
                    sx={{ fontSize: "16px", fontWeight: 600, color: "#0c2c44" }}
                  >
                    {item.ques}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography
                    sx={{ fontSize: "14px", fontWeight: 500, color: "#0c2c44" }}
                  >
                    {item.ans}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </>
          );
        })}
      </Box>
    </>
  );
};

export default Faqs;
