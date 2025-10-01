import React from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import { questionAns } from "./Mock";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ForumIcon from "@mui/icons-material/Forum";

const PropertyQuestion = () => {
  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box>
          <Typography
            sx={{
              fontSize: "24px",
              fontWeight: 600,
              paddingBottom: "0.5rem",
              color: "#0c2c44",
            }}
          >
            Property questions and answers
          </Typography>
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 500,
              paddingBottom: "0.2rem",
              color: "#0c2c44",
            }}
          >
            Browse questions from guests for anything extra you want to know
            about the property
          </Typography>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              color: "green",
              paddingBottom: "0.5rem",
              color: "#0c2c44",
            }}
          >
            The property usually replies within a few days
          </Typography>
        </Box>
        <Box>
          <Button
            sx={{
              background: "#47a0f1",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 600,
              borderRadius: "8px",
              textTransform: "capitalize",
              "&: hover": {
                background: "#47a0f1",
              },
            }}
          >
            See availbility
          </Button>
        </Box>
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
        {questionAns.map((item) => {
          return (
            <>
              <Box
                sx={{
                  border: "1px solid #0c2c44",
                  borderRadius: "8px",
                  padding: "2rem",
                  minWidth: "300px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    paddingBottom: "1rem",
                  }}
                >
                  <AccountCircleIcon sx={{ color: "green" }} />
                  <Typography
                    sx={{ fontWeight: 600, fontSize: "16px", color: "#0c2c44" }}
                  >
                    {" "}
                    {item.question}
                  </Typography>
                </Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <ForumIcon sx={{ color: "green" }} />
                  <Typography
                    sx={{ fontWeight: 600, fontSize: "16px", color: "#0c2c44" }}
                  >
                    {item.ans}
                  </Typography>
                </Box>
                <Box sx={{ paddingTop: "24px", textAlign: "end" }}>
                  <Typography
                    sx={{ fontWeight: 500, fontSize: "14px", color: "#0c2c44" }}
                  >
                    {item.answerdDate}
                  </Typography>
                </Box>
              </Box>
            </>
          );
        })}
      </Box>
    </>
  );
};

export default PropertyQuestion;
