import React from 'react'

const Service = () => {
  return (
    <section className="services">
      <div className="container">
        <div className='services-all'>
          <div className="services-left">
            <p className="sub-title">OUR SERVICES</p>
            <h2>
              We Build Software <br />
              Solution that Solve Clients <br />
              Business Challenges
            </h2>
            <p className="desc">
              Through True Rich Attended does no end it his mother since
              favourable real had half every him case in packages enquire we up
              ecstatic.
            </p>
            <button className="quote-btn">Request A Quote →</button>
          </div>

          <div className="services-right">
            <ul>
              <li>Technical support</li>
              <li>Development →</li>
              <li>AWS/Azure</li>
              <li>Consulting</li>
              <li>Information Technology</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Service