function Skills() {
  const skills = [
    {
      title: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Express.js"],
    },
    {
      title: "Database",
      items: ["MongoDB", "MySQL"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "VS Code"],
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="section-heading">
        <p className="section-label">My Skills</p>

        <h2>Technologies I Work With</h2>

        <p>
          I use modern technologies to build reliable and user-friendly
          web applications.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.title}>
            <h3>{skill.title}</h3>

            <div className="skill-list">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;