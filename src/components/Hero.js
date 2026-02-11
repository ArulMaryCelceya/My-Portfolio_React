import React from 'react';

function Hero() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-6 bg-slate-900 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl">
        <span className="inline-block py-1 px-3 mb-6 text-sm font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 border border-blue-500/20 rounded-full">
          Based in Bangalore, India
        </span>
        
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight text-white">
          Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">Celceya</span> 👋
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
          <span className="text-white font-medium">M.Sc. Computer Science student</span> specializing in building responsive 
          <span className="text-blue-400"> Frontend </span> interfaces and 
          <span className="text-emerald-400"> DevOps </span> automation.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 transform hover:-translate-y-1"
          >
            View My Work
          </a>
          <a 
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all transform hover:-translate-y-1"
          >
            Let's Talk
          </a>
        </div>

        {/* Quick Tech Stack Pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 text-gray-500 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          <span className="text-sm font-bold tracking-widest uppercase">React</span>
          <span className="text-sm font-bold tracking-widest uppercase">Tailwind</span>
          <span className="text-sm font-bold tracking-widest uppercase">Docker</span>
          <span className="text-sm font-bold tracking-widest uppercase">Azure</span>
          <span className="text-sm font-bold tracking-widest uppercase">CI/CD</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;