import React from "react";
import blogImg from "../assets/blog2.png";
import blog1 from "../assets/blog1.png";
import { useNavigate } from "react-router-dom";

const Blog = () => {
  const navigate = useNavigate()
  

  function handleCardClick(id) {
navigate(`/blog/$(id)`)
  }
  return (
    <section className=" container ">
      <div className="blog">
        <div className="blog-left">
          <p className="blog-trending">TRENDING</p>
          <h2 className="blog-title">
            Breaking the code How did we build our Figma plugin
          </h2>
          <p className="blog-desc">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The Maker
            is a decentralized. We aim to attain the.
          </p>
          <a onClick={() => handleCardClick(1)} href="#" className="blog-readmore">
            Read More →
          </a>

          <div className="blog-author">
            <img src={blog1} alt="author" />
            <p>
              <strong>Andrew Jonson</strong> | Posted on 27th January 2021
            </p>
          </div>

          <img src={blogImg} alt="office" className="blog-main-img" />
        </div>

        <div className="blog-right">
          <div className="blog-card">
            <h4>
              Great design expectations prejudice in digital products in Next
              Year
            </h4>
            <div className="blog-card-author">
              <img src={blog1} alt="author" />
              <div>
                <p>Andrew Jonson</p>
                <span>Jan 19, 2021</span>
              </div>
            </div>
          </div>

          <div className="blog-card">
            <h4>
              Great design expectations prejudice in digital products in Next
              Year
            </h4>
            <div className="blog-card-author">
              <img src={blog1} alt="author" />
              <div>
                <p>Mathew Jasele</p>
                <span>Jan 19, 2021</span>
              </div>
            </div>
          </div>

          <div className="blog-card">
            <h4>
              Great design expectations prejudice in digital products in Next
              Year
            </h4>
            <div className="blog-card-author">
              <img src={blog1} alt="author" />
              <div>
                <p>Hussen Abakas</p>
                <span>Jan 19, 2021</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
