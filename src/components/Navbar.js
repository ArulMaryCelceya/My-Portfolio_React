import React from 'react';

function Navbar() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex justify-between items-center">
        
        {/* Brand/Logo */}
        <div className="group cursor-pointer">
          <h1 className="text-2xl font-extrabold tracking-tighter text-white group-hover:text-blue-500 transition-colors">
            CELCEYA<span className="text-blue-500 group-hover:text-white">.</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-gray-400 hover:text-white transition-all duration-300 relative group"
            >
              {link.name}
              {/* Animated underline */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Call to Action */}
        <div className="md:hidden">
           <button className="text-gray-400 focus:outline-none">
             {/* Simple Hamburger placeholder */}
             <div className="w-6 h-0.5 bg-current mb-1.5"></div>
             <div className="w-6 h-0.5 bg-current mb-1.5"></div>
             <div className="w-6 h-0.5 bg-current"></div>
           </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;