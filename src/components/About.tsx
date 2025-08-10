import React from 'react';
import { CheckCircle, Target, Zap, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Precision Engineering',
      description: 'Every project is executed with meticulous attention to detail and engineering excellence.'
    },
    {
      icon: Zap,
      title: 'Fast Response',
      description: 'Quick turnaround times and 24/7 emergency support when you need it most.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'All work meets industry standards with comprehensive testing and certification.'
    }
  ];

  const achievements = [
    'ISO 9001:2015 Certified',
    'Licensed Professional Engineers',
    '500+ Successful Projects',
    '15+ Years Industry Experience',
    '24/7 Emergency Support',
    'Full Insurance Coverage'
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About SM Eng Hydraulics Works</h2>
            <p className="text-lg text-gray-600 mb-6">
              With over 15 years of experience in hydraulic systems engineering, SM Eng Hydraulics Works 
              has established itself as a trusted partner for businesses across various industries. 
              Our team of certified engineers and technicians delivers innovative solutions that maximize 
              efficiency, reliability, and performance.
            </p>
            
            <p className="text-lg text-gray-600 mb-8">
              From small-scale repairs to large industrial installations, we bring the same level of 
              expertise and commitment to every project. Our comprehensive approach ensures that your 
              hydraulic systems operate at peak performance while minimizing downtime and maintenance costs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span className="text-gray-700">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src="https://t3.ftcdn.net/jpg/01/18/64/94/360_F_118649455_ICym5Us4alcvkR5RCsaTkolHUsGSGMYO.jpg"
              alt="Hydraulic engineering team at work"
              className="rounded-2xl shadow-2xl mb-8"
            />

            <div className="grid grid-cols-1 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                  <div className="flex items-start">
                    <div className="bg-blue-100 rounded-lg p-2 mr-4">
                      <value.icon className="h-6 w-6 text-blue-700" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                      <p className="text-gray-600 text-sm">{value.description}</p>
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

export default About;