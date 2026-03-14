import React from 'react';
import { ChevronRight } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    { img: "https://cdn.b12.io/client_media/1EvoM8m6/ba588e66-054b-11f1-9154-0242ac110002-NXTiTZtztd_Dla333KqNx.jpg", title: "Functional Prototype" },
    { img: "https://cdn.b12.io/client_media/1EvoM8m6/ba2eb50e-054b-11f1-99c2-0242ac110002-asyReTZfmU8FExI4LQAft.jpg", title: "Custom Enclosure" },
    { img: "https://cdn.b12.io/client_media/1EvoM8m6/ba279388-054b-11f1-b8cb-0242ac110002-ZHCxfzfvXCZeeEEAWoK8f.jpg", title: "Precision Bracket" },
    { img: "https://cdn.b12.io/client_media/1EvoM8m6/ba318d57-054b-11f1-9586-0242ac110002-kNxaBi0TJ9eUIYlmWhW4V.jpg", title: "Batch Production" },
    { img: "https://cdn.b12.io/client_media/1EvoM8m6/ba3bf749-054b-11f1-9f25-0242ac110002-HP76Nf-mR30tWayXesdzJ.jpg", title: "Production Process" },
  ];

  return (
    <section id="work" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Work</h2>
            <p className="text-lg text-slate-600">A showcase of precision-printed parts and prototypes we've brought to life.</p>
          </div>
          <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center group">
            View All Projects 
            <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 ${index === 0 ? 'sm:col-span-2 lg:col-span-2 row-span-2' : ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity z-10"></div>
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
