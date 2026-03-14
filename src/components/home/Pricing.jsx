import React from 'react';

const Pricing = () => {
  const plans = [
    {
      title: "Per-Project Quotes",
      desc: "Custom quotes based on your specific design, material, and timeline requirements.",
      ideal: "Ideal for one-off prototypes and custom jobs requiring personalized attention."
    },
    {
      title: "Small-Batch Packages",
      desc: "Pre-negotiated rates for production runs of 5-100+ units at competitive pricing.",
      ideal: "Perfect for small manufacturers and regular clients with volume needs."
    },
    {
      title: "Design Assistance",
      desc: "Consultation services to optimize your designs for 3D printing and manufacturability.",
      ideal: "Expert review, material recommendations, and design modifications included."
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pricing & Engagement</h2>
          <p className="text-lg text-slate-600">Flexible options for projects of any size. Transparent pricing, no hidden costs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex flex-col">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{plan.title}</h3>
              <p className="text-slate-600 mb-6 flex-grow">{plan.desc}</p>
              <div className="bg-blue-50 text-blue-800 rounded-lg p-4 text-sm font-medium">
                {plan.ideal}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
