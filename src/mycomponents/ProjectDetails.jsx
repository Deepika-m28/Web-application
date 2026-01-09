import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  // AJAX call
  useEffect(() => {
    fetch("/data/projects.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedProject = data.find(
          (item) => item.id === parseInt(id)
        );
        setProject(selectedProject);
      });
  }, [id]);

  if (!project) return <p style={{ padding: "20px" }}>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p>
        <strong>Technologies Used:</strong> {project.tech.join(", ")}
      </p>
    </div>
  );
}

export default ProjectDetails;
