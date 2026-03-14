import React from 'react';
import { Zap, Wrench, Package, PenTool } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Rapid Prototyping",
      description: "Fast turnaround for functional and visual prototypes to validate your designs quickly."
    },
    {
      icon: <Wrench className="w-8 h-8 text-blue-600" />,
      title: "End-Use Parts",
      description: "Durable components for real-world applications with precision and reliability."
    },
    {
      icon: <Package className="w-8 h-8 text-blue-600" />,
      title: "Small-Batch Production",
      description: "Short runs without tooling costs, perfect for limited production needs."
    },
    {
      icon: <PenTool className="w-8 h-8 text-blue-600" />,
      title: "Design Support",
      description: "Expert guidance on preparing models for 3D printing and optimizing designs."
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-lg text-slate-600">
            From rapid prototyping to production parts, we deliver quality 3D printing solutions tailored to your needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
