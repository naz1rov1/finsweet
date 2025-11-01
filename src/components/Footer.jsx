import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <h2>
            Let's make
            <br />
            something special
          </h2>

          <div className="footer-contact">
            <h4>Let's talk! 👋</h4>
            <p>020 7993 2905</p>
            <p>hi@finsweet.com</p>
            <p>
              DLF Cybercity, Bhubaneswar,
              <br />
              India, 652050
            </p>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-links">
            <div>
              <h4>Home</h4>
              <p>Service</p>
              <p>Company</p>
              <p>Career</p>
              <p>News</p>
            </div>

            <div>
              <h4>Service</h4>
              <p>Technical support</p>
              <p>Testing</p>
              <p>Development</p>
              <p>AWS/Azure</p>
              <p>Consulting</p>
              <p>Information Technology</p>
            </div>

            <div>
              <h4>Resources</h4>
              <p>About Us</p>
              <p>Testimonial</p>
              <p>Privacy Policy</p>
              <p>Terms of use</p>
              <p>Blog</p>
            </div>
          </div>

          <div className="footer-contact-btn">
            <button>Contact Us →</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className='footer-end'>
            <div className="footer-brand">
              <span className="footer-logo">{`{Finsweet}`}</span>
              <p>©2021 Finsweet</p>
            </div>

            <div className="footer-socials">
              <a href="#">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer