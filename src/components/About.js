import React from 'react';
import { Zap, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-cyan-200/20 to-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-gradient-to-br from-purple-300/15 to-pink-400/15 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-tr from-indigo-200/25 to-cyan-300/25 rounded-full blur-2xl animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get to know the developer behind the code
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16">
            {/* Left Content */}
            <div className="space-y-6">
              {/* Introduction Cards */}
              <div className="bg-white/70 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Passionate Developer</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  With experience in MERN Stack development, I specialize in creating
                  innovative web applications including e-commerce platforms, admin panels, and management systems that solve real-world problems.
                </p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Continuous Learner</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Staying up-to-date with the latest technologies and trends, I believe in continuous learning
                  and adapting to new challenges in the ever-evolving tech landscape.
                </p>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-3">
                {[
                  { text: 'Problem Solver', color: 'from-cyan-400 to-blue-500' },
                  { text: 'Team Player', color: 'from-green-400 to-emerald-500' },
                  { text: 'Fast Learner', color: 'from-purple-400 to-pink-500' },
                  { text: 'Creative Thinker', color: 'from-orange-400 to-red-500' }
                ].map((skill, index) => (
                  <span
                    key={index}
                    className={`bg-gradient-to-r ${skill.color} text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 cursor-default`}
                  >
                    {skill.text}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Content - Stats Cards */}
            <div className="space-y-6">
              {[
                { number: '2+', label: 'Years Experience', icon: '🕒', color: 'from-blue-400 to-cyan-500' },
                { number: '4+', label: 'Projects Completed', icon: '🚀', color: 'from-purple-400 to-pink-500' },
                { number: '10+', label: 'Technologies', icon: '⚡', color: 'from-green-400 to-emerald-500' },
                { number: 'MERN', label: 'Stack Expert', icon: '⚡', color: 'from-orange-400 to-red-500' }
              ].map((stat, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm border border-white/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}>
                      {stat.icon}
                    </div>
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.number}
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</h4>
                  <div className={`w-full h-1 bg-gradient-to-r ${stat.color} rounded-full opacity-50`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
