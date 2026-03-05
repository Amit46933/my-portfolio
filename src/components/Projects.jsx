const Projects = ({ data }) => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="project-title">My Projects</h2>
      <div className="projects-container">
        {data.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button className="project-btn">View Project</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Projects;
