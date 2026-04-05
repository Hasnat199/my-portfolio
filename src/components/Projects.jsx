const Projects = () => {
  const myProjects = [
    { id: 1, title: "E-commerce Website", tech: "React & Tailwind" },
    { id: 2, title: "Weather App", tech: "JavaScript & API" },
    { id: 3, title: "Chat Application", tech: "Firebase & React" },
  ];

  return (
    <section className="py-20 bg-white px-10">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {myProjects.map((project) => (
          <div key={project.id} className="p-6 bg-gray-50 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">
            <h3 className="text-xl font-bold mb-2 text-blue-600">{project.title}</h3>
            <p className="text-gray-600 mb-4">{project.tech}</p>
            <button className="text-sm font-semibold text-blue-500 hover:underline">View Details →</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
