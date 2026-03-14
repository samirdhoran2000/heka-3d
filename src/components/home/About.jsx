import React from 'react';
import { Mail } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">About HEKA 3D</h2>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed text-left">
            <p>
              HEKA 3D provides 3D printing services focused on quality, reliability, and clear communication from file to finished part. We believe that precision manufacturing shouldn't be complicated or inaccessible.
            </p>
            <p>
              With state-of-the-art equipment and a team of experienced technicians, we deliver exceptional results across a wide range of materials and applications. Whether you're a startup validating an MVP, an established manufacturer looking for on-demand parts, or a designer bringing concepts to life, we're here to support your vision.
            </p>
            <p>
              Our commitment to transparency, quality control, and responsive customer service sets us apart. Every part that leaves our facility meets our rigorous standards for dimensional accuracy, surface finish, and material properties.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
