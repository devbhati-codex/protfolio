function ProjectCard({ title, description, category }) {
  return (
    <div className="project-card">
      <h2 className="gradient-text">{title}</h2>
      <p>{description}</p>
      <span className="project-tag">{category}</span>
    </div>
  );
}

export default ProjectCard;