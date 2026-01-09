import React from 'react';

const Skills = () => {
  const technicalSkills = [
    { name: 'React.js', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'JavaScript', level: 90 },
    { name: 'MongoDB', level: 85 },
    { name: 'Express.js', level: 80 },
    { name: 'HTML5', level: 90 },
    { name: 'CSS3', level: 85 },
    { name: 'MySQL', level: 75 }
  ];

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React.js', 'JavaScript', 'ES6', 'HTML5', 'CSS3', 'Bootstrap']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT Authentication']
    },
    {
      title: 'Tools & Technologies',
      skills: ['Postman', 'Git', 'REST APIs', 'CRUD Operations', 'OTP Verification']
    }
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute top-16 right-16 w-48 h-48 bg-gradient-to-br from-cyan-300/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-16 left-16 w-64 h-64 bg-gradient-to-br from-purple-300/15 to-pink-400/15 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-tr from-indigo-300/25 to-cyan-400/25 rounded-full blur-2xl animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>

          {/* Technical Skills with Animated Progress Bars */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Technical Proficiency</h3>
              {/* Skill Categories */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="group bg-white/90 backdrop-blur-sm p-6 lg:p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/30 hover:scale-105 hover:border-cyan-300/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl ${
                    index === 0 ? 'bg-gradient-to-br from-cyan-400 to-blue-500' :
                    index === 1 ? 'bg-gradient-to-br from-purple-400 to-pink-500' :
                    'bg-gradient-to-br from-green-400 to-emerald-500'
                  }`}>
                    {index === 0 ? '💻' : index === 1 ? '⚙️' : '🛠️'}
                  </div>
                  <h4 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
                    {category.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`inline-block px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-110 cursor-default border ${
                        skillIndex % 3 === 0 ? 'bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-800 border-cyan-200 hover:shadow-cyan-200/50' :
                        skillIndex % 3 === 1 ? 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 border-purple-200 hover:shadow-purple-200/50' :
                        'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200 hover:shadow-green-200/50'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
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

export default Skills;
