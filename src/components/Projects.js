import React from 'react';
import { ExternalLink, Code } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Glizmed.com - E-commerce Platform',
      description: 'A comprehensive e-commerce website for medicine products, care home products, lab tests, and surgeries. Features include user authentication, product categories, shopping cart, customer details, and search functionality.',
      image: 'https://via.placeholder.com/400x250/4F46E5/FFFFFF?text=Glizmed',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
      liveUrl: 'https://www.glizmed.com/home/dashboard',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'Glizmed Management System',
      description: 'Comprehensive management system for Glizmed e-commerce platform including both Admin and Vendor panels. Admin features: product management (medicines, care products, lab tests, surgical items), CRUD operations, order approval/rejection. Vendor features: product management, order handling, secure OTP verification with JWT, order status updates.',
      image: 'https://via.placeholder.com/400x250/059669/FFFFFF?text=Glizmed+Management',
      technologies: ['React.js', 'Express.js', 'MongoDB', 'Node.js', 'JWT'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },

  ];

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-16 left-16 w-32 h-32 bg-gradient-to-br from-cyan-300/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-16 right-16 w-48 h-48 bg-gradient-to-br from-purple-300/15 to-pink-400/15 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-gradient-to-tr from-indigo-300/25 to-cyan-400/25 rounded-full blur-2xl animate-spin-slow"></div>
        <div className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-gradient-to-br from-orange-300/20 to-red-400/20 rounded-full blur-xl animate-ping"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Showcasing innovative solutions and creative implementations
            </p>
          </div>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Here are some of the projects I've worked on recently. Each project represents a unique challenge
            and showcases different aspects of my development skills.
          </p>

          {/* Featured Projects */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {projects.filter(project => project.featured).map((project, index) => (
              <div key={index} className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/30 hover:border-cyan-300/50 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="relative p-6 lg:p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg ${
                      index === 0 ? 'bg-gradient-to-br from-cyan-400 to-blue-500' :
                      'bg-gradient-to-br from-purple-400 to-pink-500'
                    }`}>
                      {index === 0 ? '🛒' : '📝'}
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1 group-hover:text-cyan-900 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-8 leading-relaxed text-lg group-hover:text-gray-700 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
                          techIndex % 2 === 0
                            ? 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-800 border-cyan-200 group-hover:shadow-cyan-200/50'
                            : 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border-purple-200 group-hover:shadow-purple-200/50'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <button className="flex-1 group/btn bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 px-6 rounded-2xl font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </button>
                    <button className="flex-1 border-2 border-gray-300 text-gray-700 py-4 px-6 rounded-2xl font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                      <span>View Code</span>
                      <Code className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {/* Other Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projects.filter(project => !project.featured).map((project, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h4>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-gray-500 text-xs">+{project.technologies.length - 3} more</span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={project.liveUrl}
                      className="flex-1 bg-blue-600 text-white text-center py-1 px-2 rounded text-sm hover:bg-blue-700 transition-colors duration-200"
                    >
                      Live
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex-1 border border-gray-300 text-gray-700 text-center py-1 px-2 rounded text-sm hover:bg-gray-50 transition-colors duration-200"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
