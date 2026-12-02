import React from "react";
import "../styles/Navbar.css";
import {Link, useNavigate} from "react-router-dom";

const Page = () => {
  const navigate = useNavigate();
  const scrollToSection = (id)=>{
    navigate("/");
    setTimeout(()=>{
      const section=document.getElementById(id);
      if(section)
      {
        section.scrollIntoView({behavior:"smooth"});
      }
    },100);
  };
  return (
    <>
      <nav>
        <div className="Left">
          <div className="logo">
            <img src="s3.jpg" alt="S3" />
          </div>
          <div className="company">
            <h5>S3 DATACOM SOLUTIONS</h5>
            <h6>CONNECT . INTEGRATE . TRANSFORM</h6>
          </div>
        </div>

        <div className="Right">
          <ul>
            <li onClick={()=>scrollToSection("home")}>Home</li>
            <li onClick={()=>scrollToSection("what")}> What we build</li>
            <li on onClick={()=>scrollToSection("how")}>How we build</li>
            <li>Solutions</li>
            <li>Insights</li>
            <li>Careers</li>
          </ul>
        </div>
        <div className="button">
          <button>Talk to us <span>↗ </span></button>
        </div>
      </nav>
    </>
  );
};

export default Page;
