import React from 'react';

function Certifications() {
  const certs = [
    { name: "Microsoft Azure Fundamentals", provider: "Microsoft", category: "Cloud" },
    { name: "IBM Cloud Essentials", provider: "IBM", category: "Cloud" },
    { name: "Google Cyber Security", provider: "Google", category: "Security" },
    { name: "Oracle Cloud Infrastructure 2025 AI Foundations", provider: "Oracle", category: "AI & Cloud" },
    { name: "Introduction to Cloud Computing", provider: "IBM", category: "Cloud" },
    { name: "Getting started with Db2 on Cloud", provider: "IBM", category: "Data" },
    { name: "DevOps Tools", provider: "Global", category: "DevOps" }
  ];

  return (
    <section id="certifications" className="py-24 px-6 md:px-20 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Professional <span className="text-blue-500">Certifications</span>
          </h2>
          <p className="text-gray-400 max-w-2xl">
            A collection of industry-recognized credentials demonstrating my proficiency 
            in cloud architecture, cybersecurity, and modern DevOps practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, index) => (
            <div 
              key={index} 
              className="group p-6 bg-slate-800/40 border border-slate-700 rounded-xl hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300 shadow-lg"
            >
              <div className="flex flex-col h-full">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                  {cert.category}
                </span>
                <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                  {cert.name}
                </h3>
                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-sm text-gray-500 font-medium">{cert.provider}</span>
                  <div className="h-1 w-12 bg-slate-700 group-hover:w-20 group-hover:bg-blue-500 transition-all duration-500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;