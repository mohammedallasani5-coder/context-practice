import React from "react";
import { Link } from "react-router";

const home = () => {
  return (
    <div style={{ background: "yellow" }}>
      <ul>
        <li>Welcom Mohammed to Home Pages</li>
        <li>Welcom Mohammed to Home Pages</li>
        <li>Welcom Mohammed to Home Pages</li>
      </ul>
   <div style={{ display: "flex", gap: "10px" }}>
        <Link to="/home">
          <div>
            <h5>Go To Home Page</h5>
          </div>
        </Link>
        <Link to="/hello">
          <div>
            <h5>Go To Hello Page</h5>
          </div>
        </Link>
        <Link to="/posts">
          <div>
            <h5>Go To Posts Page</h5>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default home;
