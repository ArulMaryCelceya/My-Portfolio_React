import React from 'react';

function Skills() {
  const skillGroups = [
    {
      category: "Frontend & Web",
      items: ["React", "Angular", "Tailwind CSS", "HTML5", "CSS3", "Web Development"], // 
      color: "from-blue-500 to-cyan-400"
    },
    {
      category: "DevOps & Cloud",
      items: ["Docker", "Docker Volume", "Kubernetes Basics", "Azure Static Web Apps", "CI/CD (GitHub Actions)"], // 
      color: "from-emerald-500 to-teal-400"
    },
    {
      category: "Tools & Languages",
      items: ["Python", "Git & GitHub", "Docker Hub", "Kotlin (Android)"], // [cite: 37, 67, 69]
      color: "from-purple-500 to-indigo-400"
    },
    {
      category: "Professional Qualities",
      items: ["Creative Problem-Solving", "Curiosity", "Adaptability", "Leadership", "Quick Learner"], // 
      color: "from-orange-500 to-red-400"
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Technical <span className="text-blue-500">Expertise</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my skills in building modern web interfaces 
            and managing cloud-native deployment environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <div 
              key={index} 
              className="p-8 bg-slate-800/40 border border-slate-700 rounded-2xl hover:border-slate-600 transition-all duration-300"
            >
              <h3 className={`text-xl font-bold mb-6 bg-gradient-to-r ${group.color} bg-clip-text text-transparent`}>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-slate-900 text-gray-300 text-sm font-medium rounded-lg border border-slate-700 hover:text-white hover:border-blue-500/50 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;