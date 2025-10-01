import React from "react";
import { itemData } from "./Mock";
import Image from "next/image";
import { Grid } from "@mui/material";

const ImageGallery = () => {
  return (
    <>
      <Grid
        container
        spacing={1}
        sx={{
          border: "1px solid #efefef",
          height: "65vh",
          overflowY: "scroll",
        }}
      >
        {itemData.map((item) => {
          return (
            <>
              <Grid item lg={4} xs={6}>
                <Image
                  src={item.img}
                  width={300}
                  height={300}
                  style={{ borderRadius: "16px" }}
                />
              </Grid>
            </>
          );
        })}
      </Grid>
    </>
  );
};

export default ImageGallery;
