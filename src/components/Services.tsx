import React from 'react';
import { Wrench, Cog, Settings, Truck, Factory, Droplets } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: 'Hydraulic System Design',
      description: 'Custom hydraulic system design and engineering solutions tailored to your specific requirements and applications.',
      features: ['Custom Engineering', 'CAD Design', 'Performance Analysis', 'Cost Optimization']
    },
    {
      icon: Cog,
      title: 'Installation & Setup',
      description: 'Professional installation services ensuring optimal performance and safety compliance for all hydraulic systems.',
      features: ['Professional Installation', 'Safety Compliance', 'Testing & Commissioning', 'Documentation']
    },
    {
      icon: Settings,
      title: 'Maintenance & Repair',
      description: 'Comprehensive maintenance programs and emergency repair services to keep your hydraulic systems running efficiently.',
      features: ['Preventive Maintenance', 'Emergency Repairs', '24/7 Support', 'Parts Replacement']
    },
    {
      icon: Truck,
      title: 'Mobile Hydraulics',
      description: 'Specialized services for mobile hydraulic equipment including excavators, loaders, and construction machinery.',
      features: ['Heavy Machinery', 'Construction Equipment', 'Agricultural Systems', 'Fleet Maintenance']
    },
    {
      icon: Factory,
      title: 'Industrial Hydraulics',
      description: 'Complete hydraulic solutions for manufacturing, processing plants, and industrial automation systems.',
      features: ['Manufacturing Systems', 'Automation Integration', 'Process Optimization', 'Quality Control']
    },
    {
      icon: Droplets,
      title: 'Fluid Power Systems',
      description: 'Expert fluid power system design, analysis, and optimization for maximum efficiency and reliability.',
      features: ['System Analysis', 'Efficiency Optimization', 'Contamination Control', 'Performance Monitoring']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive hydraulic solutions from design to maintenance. 
            We provide expert services across all aspects of hydraulic systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300 group">
              <div className="bg-blue-100 rounded-lg p-3 w-fit mb-6 group-hover:bg-blue-200 transition-colors">
                <service.icon className="h-8 w-8 text-blue-700" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;