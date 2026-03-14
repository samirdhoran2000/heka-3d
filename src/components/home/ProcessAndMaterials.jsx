import React from 'react';
import { UploadCloud, Search, CheckCircle, Truck, ChevronRight } from 'lucide-react';

const ProcessAndMaterials = () => {
  const steps = [
    { num: "1", icon: <UploadCloud />, title: "Upload Your Design", desc: "Submit your 3D model in standard formats (STL, OBJ, STEP)." },
    { num: "2", icon: <Search />, title: "Expert Review", desc: "Our team reviews your design for printability and optimization." },
    { num: "3", icon: <CheckCircle />, title: "Print & Quality Check", desc: "Precision printing with rigorous quality control standards." },
    { num: "4", icon: <Truck />, title: "Ship Your Parts", desc: "Carefully packaged and delivered to your door." }
  ];

  const materials = [
    { category: "Thermoplastics", items: ["PLA / ABS", "PETG", "Nylon"] },
    { category: "Resins", items: ["Standard Resin", "Tough Resin", "Clear Resin"] },
    { category: "Metal-Filled", items: ["Aluminum", "Stainless Steel", "Bronze"] },
    { category: "Specialty", items: ["Flexible TPU", "Carbon Fiber", "Translucent"] },
  ];

  return (
    <section id="materials" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Process Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Our Process</h2>
            <p className="text-lg text-slate-400">A streamlined workflow to get your parts manufactured quickly and accurately.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-slate-700 z-0"></div>
            
            {steps.map((step, index) => (
              <div key={index} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-600 border-4 border-slate-900 flex items-center justify-center text-xl font-bold mb-6 shadow-lg shadow-blue-900/50">
                  {step.icon}
                </div>
                <div className="bg-slate-800/50 rounded-xl p-6 w-full border border-slate-700/50 hover:bg-slate-800 transition-colors h-full">
                  <span className="text-blue-400 font-bold mb-2 block">Step {step.num}</span>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Materials Section */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Available Materials & Technologies</h2>
            <p className="text-lg text-slate-400">A wide selection of materials to suit both visual and functional requirements.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {materials.map((mat, index) => (
              <div key={index} className="bg-slate-800 rounded-xl p-8 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-4">{mat.category}</h3>
                <ul className="space-y-3">
                  {mat.items.map((item, i) => (
                    <li key={i} className="flex items-center text-slate-300">
                      <ChevronRight className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProcessAndMaterials;
