
import React from 'react';
import { GALLERY_IMAGES, HOSPITAL_INFO, PHOTO_URLS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-fadeIn pt-24">
      {/* Brighter Header */}
      <section className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">Professional <br/><span className="text-sky-500">Dental Excellence</span></h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed">Vijaya Dental Hospital is a dedicated facility focusing on precision endodontics and cosmetic rehabilitation.</p>
        </div>
      </section>

      {/* Modern Spacing Layout */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto rounded-[3.5rem] overflow-hidden shadow-2xl h-[600px] relative border-8 border-white">
          <img 
            src={PHOTO_URLS.consultationRoom} 
            alt="Clinic Interior" 
            className="w-full h-full object-cover brightness-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sky-900/40 via-transparent to-transparent"></div>
        </div>
      </section>

      {/* Doctor Profile with Blue Accents */}
      <section className="py-24 bg-white border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] bg-slate-50 rounded-[3rem] overflow-hidden border-4 border-sky-50">
                 <img 
                   src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800" 
                   alt="Dr. Swathi Chaitanya" 
                   className="w-full h-full object-cover"
                 />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-10 rounded-[2.5rem] shadow-medical border border-slate-50 hidden md:block">
                <p className="text-xs uppercase tracking-widest font-black text-sky-500 mb-2">Practice Since</p>
                <p className="text-4xl font-black text-slate-900">2012</p>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-3 mb-8">
                <span className="h-[2px] w-8 bg-sky-500"></span>
                <span className="font-bold text-sky-500 tracking-[0.3em] uppercase text-xs">Principal Specialist</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{HOSPITAL_INFO.doctor}</h2>
              <p className="text-xl text-[#7eb244] font-bold mb-10">{HOSPITAL_INFO.specialization}</p>
              <p className="text-slate-500 mb-8 text-lg leading-relaxed font-medium">
                Dr. Swathi Chaitanya is a highly skilled Endodontist and Implantologist dedicated to providing conservative dental treatments. Her expertise lies in complex root canals and aesthetic reconstructions, ensuring every patient leaves with a healthy, natural smile.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {[
                   "Microscopic Endodontics",
                   "Digital Implant Planning",
                   "Laser Gum Treatments",
                   "Full Mouth Rehabilitation"
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-3">
                     <div className="w-6 h-6 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 text-[10px]">
                       <i className="fas fa-check"></i>
                     </div>
                     <span className="text-slate-700 font-bold">{item}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery with Soft Shadows */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-2">Our Modern <span className="text-sky-500">Facility</span></h2>
            <p className="text-slate-400 font-medium">Equipped for excellence and patient comfort.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {GALLERY_IMAGES.map((img, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-3xl aspect-square shadow-medical border-4 border-white">
                <img src={img} alt={`Facility View ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" />
                <div className="absolute inset-0 bg-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
