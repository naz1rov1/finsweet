import React from "react";
import homeimg from "../assets/home.png";
import logo from "../assets/Logo (5).png";
import logo2 from "../assets/Logo (6).png";
import logo3 from "../assets/Logo (7).png";
import logo4 from "../assets/Logo (8).png";
import logo5 from "../assets/Logo (9).png";

const Home = () => {
  return (
    <section className="home">
      <div className="container">
        <div className="home-left">
          <div className="home-in">
            <h1>
              Transform Your Idea <br /> Into Reality with <br /> Finsweet
            </h1>
            <p>
              The entire Finsweet team knows what's good with Webflow and you
              can too with 1 week and a good attitude.
            </p>
            <button className="quote-btn">Request Quote →</button>
          </div>
          <div className="home-right">
            <img src={homeimg} alt="Team discussion" className="home-img" />
          </div>
        </div>

        <div className="clients">
          <div className="text-end">
            <p className="clients-title">Our Clients</p>
            <h5>We’ve Worked with</h5>
          </div>
          <div className="client-logos">
            <img src={logo} alt="logo" />
            <img src={logo2} alt="logo" />
            <img src={logo3} alt="logo" />
            <img src={logo4} alt="logo" />
            <img src={logo5} alt="logo" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
