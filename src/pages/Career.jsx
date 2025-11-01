import React from "react";
import careerImg from "../assets/career.png";

const Career = () => {
  return (
    <section className="career container">
      <p className="career-subtitle">CAREER AT FINSWEET</p>
      <h1 className="career-title">
        We hired people who are <br />
        <span>Always Passionate about what they do</span>
      </h1>
      <p className="career-desc">
        Through True Rich Attended does no end it his mother since real had half 
        every him case in <br /> packages enquire we up ecstatic unsatiable saw.
      </p>

      <div className="careers-text1">
        <div className="career-text-img">
          <h1 className="career-bg-text">Careers</h1>
          <div
            className="career-bg-img"
            style={{ backgroundImage: `url(${careerImg})` }}
          ></div>
        </div>

        <a href="#" className="career-link">
          See Our open positions
        </a>
      </div>
    </section>
  );
};

export default Career;
