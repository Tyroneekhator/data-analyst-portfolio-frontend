import React, { useState, useEffect } from "react";

// The API_BASE_URL has been updated to your live backend URL on Render.
const API_BASE_URL = 'https://data-analyst-portfolio-api.onrender.com/api/projects'; 

const skills = {
  "Programming Languages": ["Python", "R", "SQL", "JavaScript"],
  "Business Intelligence & Visualization": [
    "Microsoft Power BI",
    "Tableau",
    "Microsoft Excel",
    "Matplotlib",
  ],
  "Data Manipulation & Analysis": [
    "Jupyter Notebooks",
    "NumPy",
    "Pandas",
    "Scikit-learn",
  ],
  "Databases & ETL": ["MySQL", "PostgreSQL", "MongoDB", "ETL Processes"],
  "Cloud & Big Data": [
    "AWS",
    "  Google Cloud Platform  ",
    "Apache Spark",
    "Databricks",
  ],
  "Statistical & Machine Learning": [
    "Regression",
    "Classification",
    "Clustering",
    "Python (for ML)",
  ],
};

const Portfolio = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    dashboardImage: "",
    skills: "",
    githubLink: "",
  });
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if the admin query parameter is present in the URL
    const params = new URLSearchParams(window.location.search);
    setIsAdmin(params.get("admin") !== null);

    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }
      const data = await response.json();
      setProjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewProject((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const skillsArray = newProject.skills.split(",").map((s) => s.trim());
      const projectData = { ...newProject, skills: skillsArray };

      if (editingProjectId) {
        await fetch(`${API_BASE_URL}/${editingProjectId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(projectData),
        });
        setEditingProjectId(null);
      } else {
        await fetch(API_BASE_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(projectData),
        });
      }
      setNewProject({
        name: "",
        description: "",
        dashboardImage: "",
        skills: "",
        githubLink: "",
      });
      fetchProjects();
    } catch (err) {
      setError("Failed to save project. Please check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (project) => {
    setNewProject({
      ...project,
      skills: project.skills.join(", "),
    });
    setEditingProjectId(project._id);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await fetch(`${API_BASE_URL}/${id}`, {
        method: "DELETE",
      });
      fetchProjects();
    } catch (err) {
      setError("Failed to delete project.");
    } finally {
      setLoading(false);
    }
  };

  const projectCard = (project) => (
    <div
      key={project._id}
      className="bg-[#1a202c] p-6 rounded-xl shadow-lg border border-gray-700"
    >
      <img
        src={project.dashboardImage}
        alt={project.name}
        className="w-full h-auto rounded-lg mb-4"
        onError={(e) => {
          e.target.onerror = null; // Prevents infinite loop
          e.target.src =
            "https://placehold.co/600x400/2d3748/ffffff?text=Image+Not+Found";
        }}
      />
      <h3 className="text-xl font-bold mb-2">{project.name}</h3>
      <p className="text-sm mb-4">{project.description}</p>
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
      <a
        href={project.githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
      >
        View on GitHub
      </a>
      {isAdmin && (
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => handleEdit(project)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-1 px-3 rounded-full"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(project._id)}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded-full"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-[#0d1521] text-white p-8">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-center">Admin Panel</h1>
          <form
            onSubmit={handleSubmit}
            className="bg-[#1a202c] p-6 rounded-xl shadow-lg mb-8"
          >
            <h2 className="text-2xl font-semibold mb-4">
              {editingProjectId ? "Edit Project" : "Add New Project"}
            </h2>
            {error && <div className="text-red-500 mb-4">{error}</div>}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Project Name
              </label>
              <input
                type="text"
                name="name"
                value={newProject.name}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-[#2d3748] border border-gray-600"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={newProject.description}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-[#2d3748] border border-gray-600"
                rows="3"
              ></textarea>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Dashboard Image URL
              </label>
              <input
                type="url"
                name="dashboardImage"
                value={newProject.dashboardImage}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-[#2d3748] border border-gray-600"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Skills (comma separated)
              </label>
              <input
                type="text"
                name="skills"
                value={newProject.skills}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-[#2d3748] border border-gray-600"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                GitHub Link
              </label>
              <input
                type="url"
                name="githubLink"
                value={newProject.githubLink}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-[#2d3748] border border-gray-600"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : editingProjectId
                ? "Update Project"
                : "Add Project"}
            </button>
          </form>

          <h2 className="text-2xl font-semibold mb-4">Current Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading && <p>Loading projects...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {projects.length > 0 ? (
              projects.map((project) => projectCard(project))
            ) : (
              <p className="text-center">
                No projects found. Please add some via the admin panel.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Public-facing portfolio view
  return (
    <div className="min-h-screen bg-[#0d1521] text-white">
      <div className="container mx-auto px-6 py-12">
        {/* Title Section */}
        <section className="bg-[#1a202c] p-8 rounded-xl shadow-lg text-center mb-16">
          <h1 className="text-6xl font-extrabold text-white drop-shadow-lg">
            Data Analyst Portfolio
          </h1>
        </section>

        {/* About Me Section */}
        <section
          id="about"
          className="bg-[#1a202c] p-8 rounded-xl shadow-lg mb-24"
        >
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h1 className="text-5xl font-extrabold mb-4">
                Hello, I'm a Data Analyst
              </h1>
              <p className="text-lg leading-relaxed">
                I am a passionate and detail-oriented data analyst with a strong
                foundation in data manipulation, visualization, and statistical
                analysis. I thrive on transforming complex datasets into
                actionable insights that drive business decisions. With
                expertise in a variety of tools and programming languages, I am
                committed to delivering high-quality, data-driven solutions.
              </p>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="w-64 h-64 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden border-4 border-sky-600">
                <span className="text-3xl text-gray-400">Profile Picture</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="bg-[#1a202c] p-8 rounded-xl shadow-lg mb-24"
        >
          <h2 className="text-4xl font-bold mb-8 text-center">My Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="flex flex-col items-center mb-8">
                <h3 className="text-2xl font-semibold mb-4 text-sky-400">
                  {category}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
                  {skillList.map((skill, index) => (
                    <div
                      key={index}
                      className="bg-[#2d3748] w-36 h-10 flex items-center justify-center rounded-full text-center text-sm text-white shadow-lg border border-gray-600 transition transform hover:scale-105"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="bg-[#1a202c] p-8 rounded-xl shadow-lg mb-24"
        >
          <h2 className="text-4xl font-bold mb-8 text-center">My Projects</h2>
          {loading && <p className="text-center">Loading projects...</p>}
          {error && <p className="text-center text-red-500">{error}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.length > 0 ? (
              projects.map((project) => projectCard(project))
            ) : (
              <p className="text-center">
                No projects found. Please add some via the admin panel.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;
