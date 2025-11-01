import React from 'react'
import { useNavigate } from "react-router-dom";
const Contact = () => {
    const navigate = useNavigate();

    function handleCardClick(id) {
      navigate(`/contact/$(id)`);
    }
  
  return (
    <section className="contact">
      <div className="container">
        <div className="contact-left">
          <p className="sub-title">CONTACT US</p>
          <h2>
            Have a Question ? <br /> Let’s Get in Touch with us
          </h2>
          <p className="desc">
            Fill up the Form and our team will get back to within 24 hrs
          </p>

          <form>
            <label>Name</label>
            <input type="text" placeholder="Paresh Srichandan" />

            <label>E-mail</label>
            <input type="email" placeholder="Paresh@pixeto.com" />

            <label>Subject</label>
            <input type="text" placeholder="For web design work Enquire" />

            <label>Message</label>
            <textarea placeholder="Type your Message"></textarea>

            <button onClick={() => handleCardClick(2)} className="send-btn">
              Send Message →
            </button>
          </form>
        </div>

        <div className="contact-right">
          <div className="info">
            <p className="info-title">Location</p>
            <p>DLF Cybercity, Bhubaneswar, India, &52050</p>

            <p className="info-title">Working Hour</p>
            <p>
              Monday To Friday <br />
              <strong>9:00 AM to 8:00 PM</strong> <br />
              Our Support Team is available 24Hrs
            </p>

            <p className="info-title">Contact Us</p>
            <p>
              <strong>020 7993 2905</strong> <br />
              Hello@ether.com
            </p>

            <div className="socials">
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-twitter"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-linkedin-in"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact