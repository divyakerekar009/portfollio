import React from 'react';
import { BookOpen, Check } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'University of Mumbai',
      period: '2016 - 2019',
      location: 'Mumbai, India',
      achievements: [
        'Completed Bachelor\'s degree in Information Technology',
        'Focused on software development and computer science fundamentals',
        'Gained comprehensive knowledge in programming and system design'
      ]
    }
  ];

  const certifications = [
    'MERN STACK DEVELOPER - TRYCATCH CLASSES (Dec 2021 - July 2022)',
    'React.js Development',
    'Node.js & Express.js',
    'MongoDB Database Management',
    'Full Stack Web Development'
  ];

  return (
    <section id="education" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-purple-50 via-indigo-50 to-cyan-50 relative">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-purple-300/20 to-indigo-400/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-gradient-to-br from-cyan-300/15 to-blue-400/15 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-900 via-indigo-900 to-cyan-900 bg-clip-text text-transparent mb-12 text-center">Education & Certifications</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {education.map((edu, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{edu.degree}</h3>
                    <p className="text-blue-600 font-medium mb-1">{edu.school}</p>
                    <p className="text-gray-500 text-sm mb-2">{edu.location} • {edu.period}</p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {edu.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start">
                      <Check className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 text-sm leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Professional Certifications</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
