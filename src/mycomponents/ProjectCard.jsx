import React from "react";
import { useNavigate } from "react-router-dom";

function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/project/${project.id}`)}
      style={{
        cursor: "pointer",
        background: "#fff",
        padding: "20px",
        marginBottom: "15px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
      }}
    >
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <strong>Tech:</strong> {project.tech.join(", ")}
    </div>
  );
}

export default ProjectCard;
