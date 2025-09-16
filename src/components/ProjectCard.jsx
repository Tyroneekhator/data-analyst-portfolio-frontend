import React from "react";

// This is a reusable component to display a single project card.
// It receives a 'project' object as a prop.
const ProjectCard = ({ project }) => {
  return (
    <div className="bg-[#1a202c] p-6 rounded-xl shadow-lg border border-gray-700 transform hover:scale-105 transition duration-300">
      {/* Project Dashboard Image */}
      <img
        src={project.imageUrl}
        alt={project.name}
        className="w-full h-auto rounded-lg mb-4"
      />

      {/* Project Name */}
      <h3 className="text-xl font-bold mb-2 text-white">{project.name}</h3>

      {/* Project Description */}
      <p className="text-sm mb-4">{project.description}</p>

      {/* Skills Used */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.skills.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-900 text-sm px-3 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* GitHub Link */}
      <a
        href={project.githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
      >
        View on GitHub
      </a>
    </div>
  );
};

export default ProjectCard;
