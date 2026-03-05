const About = ({ data, skills, education, hobbies }) => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-left">
          <h2>About Me</h2>
          <p>{data.text}</p>
        </div>

        <div className="about-right">
          <div className="about-card">
            <h3>Skills</h3>
            <ul>
              {skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="about-card">
            <h3>Education</h3>
            <p>{education.degree}</p>
            <p>{education.branch}</p>
          </div>

          <div className="about-card">
            <h3>Hobbies</h3>
            <ul>
              {hobbies.map((hobby, i) => (
                <li key={i}>{hobby}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
