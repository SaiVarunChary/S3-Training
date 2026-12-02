import React from "react";
import "../styles/What.css";
const What = () => {
  return (
    <>
    <section id="what">
      <div className="content">
        <div className="left">
          <h6>What we build · six commitments</h6>
          <p>Technology that brings people and business closer.</p>
        </div>
        <div className="right">
          S3 Datacom Solutions builds its own AI-driven applications that
          simplify everyday life for citizens and give independent businesses
          the digital strength once reserved for large enterprises. Each product
          narrows the gap between communities, consumers and the establishments
          that serve them.
        </div>
        <div className="boxes">
          <div className="box">
            <p>01 / 06</p>
            <h2>Everyday life, simplified</h2>
            <p>
              AI-native applications that take the friction out of what people
              do every day: finding, comparing, deciding and getting things done
              in fewer steps.
            </p>
            <div className="inside">
              <p>Intent-aware search</p>
              <p>Personalised</p>
              <p>Mobile-first</p>
            </div>
          </div>

          <div className="box">
            <p>02 / 06</p>
            <h2>Vendors, empowered</h2>
            <p>
              A digital front door for independent businesses, with intelligent
              tools that give a neighbourhood shop the reach, insight and
              automation large enterprises take for granted.
            </p>
            <div className="inside">
              <p>Digital storefronts</p>
              <p>AI assistants</p>
              <p>Demand insight</p>
            </div>
          </div>

          <div className="box">
            <p>03 / 06</p>
            <h2>Communities, connected</h2>
            <p>
              Platforms that close the gap between citizens, consumers and the
              local businesses around them, built on verified identities and
              earned trust.
            </p>
            <div className="inside">
              <p>Trusted networks</p>
              <p>Verified participants</p>
              <p>Local discovery</p>
            </div>
          </div>

          <div className="box">
            <p>04 / 06</p>
            <h2>Commerce, reimagined</h2>
            <p>
              Marketplaces for high-trust sectors, where the right match between
              a buyer and a seller, or a person and an opportunity, changes
              everything.
            </p>
            <div className="inside">
              <p>Intelligent matching</p>
              <p>Secure transactions</p>
              <p>Verified listings</p>
            </div>
          </div>

          <div className="box">
            <p>05 / 06</p>
            <h2>AI in every layer</h2>
            <p>
              AI-powered intelligence across products, helping users discover,
              decide and interact more effectively.
            </p>
            <div className="inside">
              <p>Recommendation</p>
              <p>Natural language</p>
              <p>Fraud-aware</p>
            </div>
          </div>

          <div className="box">
            <p>06 / 06</p>
            <h2>Built for India's scale</h2>
            <p>
              Engineered in Hyderabad for a country of many cities, languages
              and devices, with security and scale designed in from the first
              line of code.
            </p>
            <div className="inside">
              <p>Cloud-native</p>
              <p>Secure by design</p>
              <p>Built to scale</p>
            </div>
          </div>
        </div>
      </div>
      </section>
    </>
  );
};

export default What;
