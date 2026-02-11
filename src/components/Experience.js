import React from 'react';

function Experience() {
  const internships = [
    {
      role: "Frontend Intern",
      company: "Software Development Cell (KJU)",
      location: "Bengaluru, India",
      duration: "June 2024 - Present",
      description: [
        "Developing responsive UI components for the GearGo logistics project using React, Angular, and Tailwind CSS.",
        "Implementing modern UI design practices to ensure seamless usability across mobile and desktop devices.",
        "Gaining hands-on experience with version control workflows and cloud deployment concepts."
      ],
      tech: ["React", "Angular", "Tailwind CSS", "Git"]
    },
    {
      role: "Web Developer Intern",
      company: "Velozion Technologies",
      location: "Bengaluru, India",
      duration: "June 2024 - July 2024",
      description: [
        "Created and maintained functional, visually consistent web pages using HTML, CSS, and JavaScript.",
        "Collaborated on code updates and followed standard development workflows for iterative UI improvements.",
        "Contributed to enhancing user interface functionality through consistent design feedback loops."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "UI/UX"]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-20 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-extrabold text-white mb-16 text-center">
          Work <span className="text-blue-500">Experience</span>
        </h2>

        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0">
          {internships.map((job, index) => (
            <div key={index} className="mb-16 ml-8 relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-slate-900"></div>
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{job.role}</h3>
                  <p className="text-blue-400 font-medium">{job.company}</p>
                </div>
                <div className="text-gray-500 text-sm font-semibold mt-2 md:mt-0 bg-slate-800 px-3 py-1 rounded-full">
                  {job.duration}
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {job.description.map((point, i) => (
                  <li key={i} className="text-gray-400 flex items-start gap-2">
                    <span className="text-blue-500 mt-1.5">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.tech.map((skill, i) => (
                  <span key={i} className="text-xs font-bold px-3 py-1 bg-slate-800 text-slate-300 rounded-md border border-slate-700">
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

export default Experience;
