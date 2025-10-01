"use client";
import styled from "styled-components";
import style from "./Footer.module.css";
import { Link } from "react-router-dom";

const FooterBox = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  background: rgb(255, 255, 255);
  align-items: center;
  padding-bottom: 50px;
  background: #47a0f1;
`;

export default function Footer() {
  return (
    <FooterBox>
      <div className={style.box1}>
        <h3>Save time, save money!</h3>
        <p>Sign up and we'll send the best deals to you</p>
        <div className={style.text}>
          <div className={style.box}>
            <input
              type="text"
              placeholder="Your email"
              className={style.inputBox}
            />
            <button className={style.btn}>Subscribe</button>
          </div>
          <div>
            <input type="checkbox" />
            <label>Send me a link to get the FREE Verhuren app!</label>
          </div>
        </div>
      </div>
      <div className={style.box2}>
        <button className={style.btn1}>List your property</button>
      </div>
      <div className={style.box3}>
        <p className={style.a}>Mobile Version</p>
        <p className={style.a}>Manage your bookings</p>
        <p className={style.a}>Contact Customer Service</p>
        <p className={style.a}>Become an affiliate</p>
        <p className={style.a}>Verhuren for Business</p>
      </div>
      <div className={style.footer}>
        <div>
          <div>
            <p className={style.link}>Countries</p>
          </div>
          <div>
            <p className={style.link}>Regions</p>
          </div>
          <div>
            <p className={style.link}>Cities</p>
          </div>
          <div>
            <p className={style.link}>Districts</p>
          </div>
          <div>
            <p className={style.link}>Airports</p>
          </div>
          <div>
            <p className={style.link}>Hotels</p>
          </div>
          <div>
            <p className={style.link}>Places of interest</p>
          </div>
        </div>
        <div>
          <div>
            <p className={style.link}>Homes</p>
          </div>
          <div>
            <p className={style.link}>Apartments</p>
          </div>
          <div>
            <p className={style.link}>Resorts</p>
          </div>
          <div>
            <p className={style.link}>Villas</p>
          </div>
          <div>
            <p className={style.link}>Hostels</p>
          </div>
          <div>
            <p className={style.link}>B&Bs</p>
          </div>
          <div>
            <p className={style.link}>Guest houses</p>
          </div>
        </div>
        <div>
          <div>
            <p className={style.link}>Unique places to stay</p>
          </div>
          <div>
            <p className={style.link}>Reviews</p>
          </div>
          <div>
            <p className={style.link}>Unpacked: Travel articles</p>
          </div>
          <div>
            <p className={style.link}>Travel Communities</p>
          </div>
          <div>
            <p className={style.link}>Seasonal and holiday deals</p>
          </div>
        </div>
        <div>
          <div>
            <p className={style.link}>Car hire</p>
          </div>
          <div>
            <p className={style.link}>Flight finder</p>
          </div>
          <div>
            <p className={style.link}>Restaurant reservations</p>
          </div>
          <div>
            <p className={style.link}>Verhuren for Travel Agents</p>
          </div>
        </div>
        <div>
          <div>
            <p className={style.link}>Coronavirus (COVID-19)FAQS</p>
          </div>
          <div>
            <p className={style.link}>About Verhuren</p>
          </div>
          <div>
            <p className={style.link}>Contact Customer Service</p>
          </div>
          <div>
            <p className={style.link}>Partner help</p>
          </div>
          <div>
            <p className={style.link}>Careers</p>
          </div>
          <div>
            <p className={style.link}>Sustainability</p>
          </div>
          <div>
            <p className={style.link}>Press Centre</p>
          </div>
          <div>
            <p className={style.link}>Saftey resource centre</p>
          </div>
          <div>
            <p className={style.link}>Investor relations</p>
          </div>
          <div>
            <p className={style.link}>Terms & Conditions</p>
          </div>
          <div>
            <p className={style.link}>Partner dispute</p>
          </div>
          <div>
            <p className={style.link}>Privacy & Cookie Statement</p>
          </div>
          <div>
            <p className={style.link}>Corporate contact</p>
          </div>
        </div>
      </div>
      <div className={style.text2}>
        <h4 className={style.h}>Extranet login</h4>
        <p className={style.p}>
          Copyright © 2023–2023 Verhuren™. All rights reserved.
        </p>
        <p className={style.p}>
          Verhuren is part of Booking Holdings Inc., the world leader in online
          travel and related services.
        </p>
        <div className={style.logo}>
          <img
            src="https://t-cf.bstatic.com/static/img/tfl/group_logos/logo_booking/27c8d1832de6a3123b6ee45b59ae2f81b0d9d0d0.png"
            alt=""
          />
          <img
            src="https://t-cf.bstatic.com/static/img/tfl/group_logos/logo_priceline/f80e129541f2a952d470df2447373390f3dd4e44.png"
            alt=""
          />
          <img
            src="https://t-cf.bstatic.com/static/img/tfl/group_logos/logo_kayak/83ef7122074473a6566094e957ff834badb58ce6.png"
            alt=""
          />
          <img
            src="https://t-cf.bstatic.com/static/img/tfl/group_logos/logo_agoda/1c9191b6a3651bf030e41e99a153b64f449845ed.png"
            alt=""
          />
          <img
            src="https://t-cf.bstatic.com/static/img/tfl/group_logos/logo_rentalcars/6bc5ec89d870111592a378bbe7a2086f0b01abc4.png"
            alt=""
          />
          <img
            src="https://t-cf.bstatic.com/static/img/tfl/group_logos/logo_opentable/a4b50503eda6c15773d6e61c238230eb42fb050d.png"
            alt=""
          />
        </div>
      </div>
    </FooterBox>
  );
}
