import React from "react";
import female from "../../../../assets/stays/trending/female.png";
import GlobalComponent from "../list-property-Global-component/list-property-Globale-Component";
function QualityBooking() {
  const descriptionArray = [
    "Your review scores on other travel websites are converted and displayed on your property page until you receive your first Verhuren guest review",
    'Stand out in search results with the "New to Verhuren" label on your property  ',
    "Our listing strength checklist helps you complete your property set-up to attract more guests ",
    "Get discovered quickly with our innovative Quality Rating system ",
    "Sell up to 30% more nights with the Smart Flex Reservations program, which adds flexibility to some of your existing cancellation policies to attract more guests. If a guest cancels, we’ll look for a replacement",
  ];
  const cardImage = {
    image: female,
    width: "540",
    height: "500",
  };
  return (
    <>
      <GlobalComponent
        descriptionArray={descriptionArray}
        title={"Get quality bookings quickly"}
        cardImage={cardImage}
      />
    </>
  );
}

export default QualityBooking;
