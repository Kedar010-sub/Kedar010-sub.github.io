import { coursework, skillGroups } from "../data/portfolio";
import "./styles/ResumeDetails.css";

const ResumeDetails = () => {
  return (
    <section className="resume-details section-container" id="resume-details">
      <div className="resume-details-container">
        <h2>
          Skills <span>&</span>
          <br /> coursework
        </h2>
        <div className="resume-skills-grid">
          {skillGroups.map((group) => (
            <div className="resume-skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="resume-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="coursework-panel">
          <h3>Relevant Coursework</h3>
          <div className="coursework-list">
            {coursework.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeDetails;
