import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {firstName.toUpperCase()}
              {' '}
              <br />
              {lastName && <span>{lastName.toUpperCase()}</span>}
            </h1>
          </div>

          <div className="landing-hero">
            <h2 className="hero-headline">Spatial Experiences, Simplified</h2>
            <p className="hero-subhead">Curating minimal, immersive environments that speak through form and light.</p>

            <div className="featured-actions">
              <a className="btn" href="https://www.behance.net/jmswork/projects" target="_blank" rel="noreferrer">View on Behance</a>
              <a className="btn outline" href="https://sketchfab.com/ahha.akhil" target="_blank" rel="noreferrer">Open Sketchfab</a>
            </div>

            <div className="hero-gallery">
              <img src="/images/portfolio-extract/ahha_1.webp" alt="Project render 1" />
              <img src="/images/portfolio-extract/ahha_2.webp" alt="Project render 2" />
              <img src="/images/portfolio-extract/ahha_3.webp" alt="Project render 3" />
              <img src="/images/portfolio-extract/ahha_4.webp" alt="Project render 4" />
            </div>
          </div>

          {/* Mobile photo - shows only on mobile when 3D character is hidden */}
          <div className="mobile-photo">
            <img src="/images/mypicnbg.png" alt={config.developer.fullName} />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
