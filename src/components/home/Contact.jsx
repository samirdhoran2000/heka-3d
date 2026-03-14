import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Request a Quote</h2>
          <p className="text-lg text-slate-600">Tell us about your project and we'll get back to you within 24 hours.</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 lg:p-10">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                <input type="text" className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                <input type="email" className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" required />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
              <input type="text" className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Project Type *</label>
                <select className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all bg-slate-50 focus:bg-white" required>
                  <option value="">Select project type</option>
                  <option>Rapid Prototyping</option>
                  <option>End-Use Parts</option>
                  <option>Small-Batch Production</option>
                  <option>Design Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Material *</label>
                <select className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all bg-slate-50 focus:bg-white" required>
                  <option value="">Select material</option>
                  <option>PLA / ABS</option>
                  <option>PETG</option>
                  <option>Nylon</option>
                  <option>Standard Resin</option>
                  <option>Tough Resin</option>
                  <option>Metal-Filled</option>
                  <option>Flexible TPU</option>
                  <option>Not Sure</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                <input type="number" min="1" className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all bg-slate-50 focus:bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Target Deadline</label>
                <input type="date" className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all bg-slate-50 focus:bg-white text-slate-600" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Project Description *</label>
              <textarea rows="4" className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-600 outline-none transition-all bg-slate-50 focus:bg-white resize-none" required></textarea>
            </div>

            <button type="submit" className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-blue-600/20">
              Submit Request
            </button>
            <p className="text-xs text-slate-500 text-center mt-4">* Required fields. We'll respond within 24 hours.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
