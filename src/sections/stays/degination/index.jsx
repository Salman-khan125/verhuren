"use client";
import React, { useState } from "react";
import styled from "styled-components";
import DeginationData from "./DeginationData";

const Tab = styled.div`
  padding: 11px 15px;
  color: black;
  border-radius: 999px;
  margin-left: 15px;
  margin-right: 15px;
  ${({ active }) =>
    active &&
    `
    padding:11px 15px;
    color:#0071C2;
    border-radius:999px;
    border: 2px solid #0071C2;
    margin-left: 15px;
    margin-right:15px;
  `}
`;

const types = ["Regions", "Cities", "Place of interests"];

export default function Degination() {
  const [active, setActive] = useState(types[0]);
  return (
    <div>
      <h2>Destinations we love</h2>
      <div style={{ marginLeft: "1.3px", display: "flex" }}>
        {types.map((type) => (
          <Tab
            key={type}
            active={active === type}
            onClick={() => setActive(type)}
          >
            {type}
          </Tab>
        ))}
      </div>
      <hr style={{ border: "0.1px solid #0071C2", marginTop: "4px" }} />
      <DeginationData v={active}></DeginationData>
    </div>
  );
}
