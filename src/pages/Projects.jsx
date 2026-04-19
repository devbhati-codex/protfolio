import { useState, useEffect } from "react";
import projectsData from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import FilterButtons from "../components/FilterButtons";

function Projects() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const filteredProjects = projectsData
    .filter((p) => (filter === "All" ? true : p.category === filter))
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

  if (loading) return <h2 className="center">Loading...</h2>;

  return (
    <div className="container fade-in">

      <h1 className="center">Projects</h1>

      <input
        className="search-bar"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="center">
        <FilterButtons setFilter={setFilter} />
      </div>

      <div className="grid">
        {filteredProjects.map((p) => (
          <ProjectCard
            key={p.id}
            title={p.title}
            description={p.description}
            category={p.category}
          />
        ))}
      </div>

    </div>
  );
}

export default Projects;