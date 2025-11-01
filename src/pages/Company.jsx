import React from 'react'
import companyimg1 from "../assets/Image 1c.png"
import companyimg2 from "../assets/Image 2c.png";
import companyimg3 from "../assets/Image 3c.png";

const Company = () => {
  return (
    <section className="company">
      <div className="container">
        <p className="sub-title">COMPANY</p>
        <h2>
          Award-winning Company <br />
          seen and used by millions <br />
          around the world.
        </h2>
        <p className="desc">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The Maker is a
          decentralized.
        </p>

        <div className="company-images">
          <img src={companyimg1} alt="team1" />
          <img src={companyimg2} alt="team2" />
          <img src={companyimg3} alt="team3" />
        </div>
      </div>
    </section>
  );
}

export default Company