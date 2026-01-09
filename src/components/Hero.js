import React from 'react';
import { ChevronDown, Download, MessageCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Animated Particle Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-cyan-400/60 to-purple-400/60 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-12 w-20 h-20 border-2 border-cyan-400/30 rotate-45 animate-spin opacity-60"></div>
        <div className="absolute top-32 right-24 w-16 h-16 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full animate-bounce opacity-70"></div>
        <div className="absolute bottom-32 left-16 w-12 h-12 border border-pink-400/40 rotate-12 animate-pulse opacity-50"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-tl from-cyan-400/15 to-purple-500/15 rounded-lg animate-ping opacity-40"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-gradient-to-r from-yellow-400/30 to-orange-500/30 rounded-full animate-pulse opacity-60"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center min-h-screen py-8">
        {/* Profile Image with Advanced Effects */}
        <div className="relative mb-8 group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 rounded-full blur-xl opacity-10 animate-spin-slow"></div>
          <img
            src="https://via.placeholder.com/150x150/ffffff/6366f1?text=DK"
            alt="Divya Kerekar"
            className="relative w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full mx-auto border-4 border-white/30 shadow-2xl ring-4 ring-cyan-400/20 group-hover:ring-cyan-300/40 transition-all duration-500"
          />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-4 border-slate-900 animate-pulse shadow-lg">
            <div className="w-full h-full bg-green-300 rounded-full animate-ping"></div>
          </div>
        </div>

        {/* Animated Name with Multi-Color Gradient */}
        <div className="mb-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 animate-fade-in-up">
            <span className="bg-gradient-to-r from-white via-cyan-200 via-purple-300 via-pink-300 to-orange-300 bg-clip-text text-transparent animate-gradient-x bg-300%">
              Divya Kerekar
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full animate-pulse"></div>
        </div>

        {/* Title with Typing Effect */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-cyan-300 font-medium mb-3">
            MERN Stack Developer
          </p>
          <div className="flex justify-center items-center gap-3 text-sm text-purple-300">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="font-medium">Available for opportunities</span>
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></span>
          </div>
        </div>

        {/* Description Card */}
        <div className="max-w-4xl mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 hover:bg-white/10">
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed">
              Crafting <span className="text-cyan-300 font-semibold bg-cyan-500/10 px-2 py-1 rounded-lg">innovative digital experiences</span> with modern technologies.
              Specialized in <span className="text-purple-300 font-semibold bg-purple-500/10 px-2 py-1 rounded-lg">MERN Stack development</span>,
              creating scalable applications that deliver exceptional user experiences and drive business growth.
            </p>
          </div>
        </div>

        {/* Interactive CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-full font-semibold text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-110 overflow-hidden cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get In Touch
              <MessageCircle className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </button>

          <button
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/resume.pdf'; // Place your resume PDF file in the public folder
              link.download = 'Divya_Kerekar_Resume.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-600 to-orange-600 rounded-full font-semibold text-white shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-110 overflow-hidden cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2">
              Download Resume
              <Download className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </button>

          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 border-2 border-cyan-300/50 text-cyan-200 rounded-full font-semibold backdrop-blur-sm hover:bg-cyan-400/10 hover:border-cyan-300 transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-white/60">
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-1 h-1 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
            <span className="text-sm font-medium">Explore More</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
