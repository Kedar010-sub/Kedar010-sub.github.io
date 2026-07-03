import { PropsWithChildren } from "react";
import { profile } from "../data/portfolio";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {profile.firstName.toUpperCase()}
              <br />
              <span>{profile.lastName.toUpperCase()}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>{profile.headline}</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{profile.rolePrimary}</div>
              <div className="landing-h2-2">{profile.roleSecondary}</div>
            </h2>
            <h2>
              <div className="landing-h2-info">{profile.roleSecondary}</div>
              <div className="landing-h2-info-1">{profile.rolePrimary}</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
