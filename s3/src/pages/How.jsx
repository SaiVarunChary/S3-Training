import React from "react";

import "../styles/How.css";

const How = () => {
  return (
    <>
      <section id="how">
        <div className="main">
          <div className="left">
            <h6>How We Build . Six Stages</h6>
            <p>From a real problem to a product people use.</p>
          </div>
          <div className="right">
            <p>
              Every S3 product follows the same path. The dial turns one notch
              at a time, and nothing moves forward until the people it's built
              for say it works.
            </p>
          </div>
          <div className="boxes">
            <div className="box">01 Listen</div>
            <div className="box">02 Imagine</div>
            <div className="box">03 Build</div>
            <div className="box">04 Prove</div>
            <div className="box">05 Launch</div>
            <div className="box">06 Evolve</div>
          </div>
        </div>
      </section>
    </>
  );
};

export default How;
