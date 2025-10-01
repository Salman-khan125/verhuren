// ChangingText.js
"use client"; 
// ChangingText.js
import React, { useState, useEffect } from 'react';

const ChangingText = () => {
  const alternateTexts = ["Anything", "apartment", "hotel",'vacation home','guest house','bed & breakFast'];
  const [displayText, setDisplayText] = useState("Any Thing");

  useEffect(() => {
    const intervalId = setInterval(() => {
      setDisplayText((prevText) => {
        const currentIndex = alternateTexts.indexOf(prevText);
        const nextIndex = (currentIndex + 1) % alternateTexts.length;
        return alternateTexts[nextIndex];
      });
    }, 2000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div style={{  color: '#041425' }}>
      <div
        id="changingText"
        style={{
          fontSize: '1em',
          fontWeight: 'bold',
          animation: 'fadeInOut 3s infinite alternate',
        }}
      >
        {displayText}
      </div>
      <style jsx>{`
        @keyframes fadeInOut {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default ChangingText;
