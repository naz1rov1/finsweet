import React from 'react'
import blog1 from "../assets/blog1.png";

const Blogdetail = () => {
  return (
    <div className="container">
      <div className="post">
        <h1>Breaking the code How did we build our Figma plugin</h1>
        <p className="desc">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The Maker is a
          decentralized. We aim to attain the greatest satisfaction for our
          clients
        </p>
        <div className="author">
          <img src={blog1} alt="author" />
          <span>Andrew Jonson</span>
          <span className="dot">•</span>
          <span>Posted on 27th January 2021</span>
        </div>
      </div>
    </div>
  );
}

export default Blogdetail