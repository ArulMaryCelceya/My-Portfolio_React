import React from 'react';

function Projects() {
  const projectData = [
    {
      title: "EduPort Web App",
      subtitle: "Containerized Registration System",
      description:
        "A student registration application created using HTML, CSS, and JavaScript. The system uses Docker volumes for persistent data storage instead of a traditional database and includes an admin interface for managing registrations. Integrated with GitHub Actions and hosted via GitHub.",
      tags: ["HTML", "CSS", "JavaScript", "Docker", "Docker Volume", "GitHub Actions"],
      highlight: "Persistent Storage Without Database"
    },
    {
      title: "Javlo Herbal Soap Website",
      subtitle: "Cloud Deployment & CI/CD",
      description:
        "A static website created using HTML, Tailwind CSS, and React. The project was pushed to GitHub with automated CI/CD pipelines configured using GitHub Actions and hosted for seamless deployment and updates.",
      tags: ["HTML", "Tailwind CSS", "React", "GitHub", "GitHub Actions"],
      highlight: "Automated Deployment via GitHub Actions"
    },
    {
      title: "Earth Awareness App",
      subtitle: "Responsive Sustainability Platform",
      description:
        "A responsive environmental awareness website built using HTML, Tailwind CSS, and React. The application was containerized using Docker, pushed to GitHub, integrated with GitHub Actions, and hosted for easy deployment and portability.",
      tags: ["HTML", "Tailwind CSS", "React", "Docker", "GitHub Actions"],
      highlight: "Dockerized & CI/CD Enabled"
    },
    {
      title: "Personal Portfolio",
      subtitle: "Developer Showcase Website",
      description:
        "A modern personal portfolio website created using HTML, Tailwind CSS, and React to showcase projects, skills, and experience. The project was pushed to GitHub, automated with GitHub Actions, and hosted online for public access.",
      tags: ["HTML", "Tailwind CSS", "React", "GitHub", "GitHub Actions"],
      highlight: "Live Hosted Portfolio"
    },
    {
      title: "Leave & Notice System",
      subtitle: "Mobile Application",
      description:
        "An Android application developed using Kotlin and XML to manage leave requests and official notices. Designed to streamline communication workflows between users and administrators.",
      tags: ["Kotlin", "XML", "Android Studio"],
      highlight: "Android Workflow Management"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">
            A selection of my work ranging from frontend interfaces to cloud-based automation and DevOps practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/40 border border-slate-700 rounded-2xl p-8 hover:bg-slate-800 transition-all duration-300 shadow-xl"
            >
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                    {project.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6 p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
                  <p className="text-sm text-blue-300 font-medium">
                    🚀 <span className="ml-2 text-gray-300">{project.highlight}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-bold px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
