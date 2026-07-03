import { MdArrowOutward } from "react-icons/md";
import { projects } from "../data/portfolio";
import "./styles/Work.css";

const Work = () => {
  return (
    <section className="work-section" id="projects">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <p className="projects-intro">
          Academic and applied analytics projects spanning machine learning,
          experimentation, risk modeling, and production deployment.
        </p>

        <div className="projects-list">
          {projects.map((project, index) => (
            <article className="project-item" key={project.title}>
              <div className="project-number">0{index + 1}</div>
              <div className="project-main">
                <div className="project-heading">
                  <div>
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-period">{project.period}</span>
                </div>

                <div className="project-tools">
                  <span>Tools</span>
                  <p>{project.tools}</p>
                </div>

                <ul className="project-points">
                  {project.description.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {project.link.startsWith("http") && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                  >
                    View project <MdArrowOutward />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
