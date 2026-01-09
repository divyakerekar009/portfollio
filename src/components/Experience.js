import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'MERN STACK DEVELOPER',
      company: 'Destino Infotech',
      period: 'August 2022 - November 2023 - Present',
      location: 'Mumbai, India',
      description: [
        'Developed full-stack web applications using MERN stack technologies',
        'Built e-commerce platforms for medicine products, care home products, lab tests, and surgeries',
        'Implemented user authentication, product management, and shopping cart functionality',
        'Created admin panels with CRUD operations for product and order management',
        'Developed vendor panels for product management and order handling',
        'Integrated payment processing and secure authentication systems',
        'Worked on Human Resource Management System for employee and project management'
      ]
    },
    {
      title: 'React Developer',
      company: 'Neel Network',
      period: '2023 - 2026',
      location: 'Mumbai, India',
      description: [
        'Specialized in React.js development for modern web applications',
        'Built responsive user interfaces with advanced React patterns',
        'Implemented state management and component optimization',
        'Collaborated on frontend architecture and development best practices',
        'Worked on scalable React applications with modern JavaScript features'
      ]
    }
  ];

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-white via-blue-50 to-indigo-50 relative">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent mb-12 text-center">Professional Experience</h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 bg-blue-200 h-full"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                  {/* Content */}
                  <div className={`w-full md:w-1/2 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">{exp.title}</h3>
                          <p className="text-blue-600 font-medium mb-1">{exp.company}</p>
                          <p className="text-gray-500 text-sm">{exp.location}</p>
                        </div>
                        <span className="text-gray-600 font-medium mt-2 md:mt-0">{exp.period}</span>
                      </div>

                      <ul className="space-y-2">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start">
                            <span className="text-blue-500 mr-2 mt-1">•</span>
                            <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
