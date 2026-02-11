import React from 'react';

function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          {/* Main Content */}
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold mb-8 inline-block bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              About Me
            </h2>
            
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                I am an <span className="text-white font-medium">M.Sc. Computer Science student</span> at Kristu Jayanti University with a unique blend of 
                <strong> Frontend Development</strong> and <strong>DevOps Engineering</strong> skills. 
                My focus is on bridging the gap between beautiful user interfaces and robust, scalable deployment workflows.
              </p>
              
              <p>
                During my internships, I’ve contributed to logistics projects like <strong>GearGo</strong> and 
                honed my ability to create responsive, component-based architectures using 
                <span className="text-blue-400"> React</span>, <span className="text-cyan-400"> Tailwind CSS</span>, 
                and <span className="text-red-500"> Angular</span>.
              </p>
              
              <p>
                On the operations side, I am passionate about automation. I’ve successfully containerized 
                applications with <strong>Docker</strong> and managed persistent data using <strong>Docker Volumes</strong>, 
                while streamlining deployments via <strong>GitHub Actions</strong> and <strong>Azure</strong>.
              </p>
            </div>
          </div>

          {/* Quick Stats / Highlights Sidebar */}
          <div className="w-full md:w-80 bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-6 text-white">Technical Focus</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Responsive UI/UX Design</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>CI/CD & Automation</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span>Cloud Infrastructure (Azure/IBM)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span>Containerization (Docker)</span>
              </li>
            </ul>
            
            <div className="mt-8 pt-6 border-t border-slate-700">
              <p className="text-sm text-gray-400 italic">
                Currently pursuing M.Sc. at Kristu Jayanti (Deemed to be University).
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
