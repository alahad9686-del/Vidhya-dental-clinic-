
import React from 'react';
import { Link } from 'react-router-dom';
import { HOSPITAL_INFO, SERVICES, PHOTO_URLS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* High-End Hero Section */}
      <section className="relative min-h-screen lg:min-h-[90vh] flex items-center bg-white overflow-hidden pt-28">
        <div className="absolute top-0 right-0 w-full lg:w-[45%] h-full hidden lg:block">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/10 to-transparent"></div>
          <img
            src={PHOTO_URLS.building}
            alt="Vijaya Dental Hospital Premium Facility"
            className="w-full h-full object-cover scale-105"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-emerald-50 border border-emerald-100 text-[#7eb244] rounded-full text-[11px] font-bold uppercase tracking-[0.2em] mb-8">
              <span className="w-2 h-2 bg-[#7eb244] rounded-full animate-pulse"></span>
              Gachibowli's Leading Dental Facility
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.95] mb-8 tracking-tighter">
              Exceptional <br/>Care for Every <br/><span className="text-sky-500">Unique Smile.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 mb-12 leading-relaxed max-w-xl font-medium">
              Experience specialized dentistry led by <span className="text-slate-900 font-bold underline decoration-sky-500/30 underline-offset-4">{HOSPITAL_INFO.doctor}</span>. We combine clinical precision with patient comfort.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Link
                to="/book"
                className="bg-sky-500 text-white px-12 py-5 rounded-full font-bold text-center hover:bg-sky-600 transition-all shadow-2xl shadow-sky-200 active:scale-95 flex items-center justify-center gap-3"
              >
                Book Appointment <i className="fas fa-chevron-right text-xs opacity-70"></i>
              </Link>
              <Link
                to="/services"
                className="bg-slate-50 text-slate-700 border border-slate-200 px-12 py-5 rounded-full font-bold text-center hover:bg-white hover:border-sky-300 transition-all active:scale-95"
              >
                Our Services
              </Link>
            </div>
            
            <div className="mt-20 flex items-center gap-16">
               <div className="flex flex-col">
                 <span className="text-4xl font-black text-slate-900 leading-none">12+</span>
                 <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mt-3">Years Expert</span>
               </div>
               <div className="w-[1px] h-12 bg-slate-200 hidden sm:block"></div>
               <div className="flex flex-col">
                 <span className="text-4xl font-black text-slate-900 leading-none">10k+</span>
                 <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mt-3">Smiles Crafted</span>
               </div>
               <div className="w-[1px] h-12 bg-slate-200 hidden sm:block"></div>
               <div className="flex flex-col">
                 <span className="text-4xl font-black text-[#7eb244] leading-none">4.9</span>
                 <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mt-3">Star Rating</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Section */}
      <section className="py-32 bg-[#fcfdfe]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-xl">
              <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-sky-500 mb-6">Expert Treatments</h2>
              <p className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">Advanced Solutions for Modern Dental Health</p>
            </div>
            <Link to="/services" className="text-sm font-bold text-slate-400 hover:text-sky-500 transition-colors uppercase tracking-widest flex items-center gap-2">
              View All Services <i className="fas fa-arrow-right-long"></i>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SERVICES.slice(0, 3).map((service, index) => (
              <div
                key={index}
                className="p-12 rounded-[3rem] bg-white border border-slate-50 shadow-premium hover-lift group"
              >
                <div className="w-20 h-20 bg-sky-50 rounded-[1.5rem] flex items-center justify-center text-sky-500 mb-10 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 shadow-inner">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-5">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-10 font-medium text-[15px]">{service.description}</p>
                <Link to="/services" className="inline-flex items-center gap-2 text-sky-500 font-bold text-sm tracking-widest uppercase hover:gap-4 transition-all">
                  Learn Details <i className="fas fa-arrow-right text-xs"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Clinical Standards */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[4rem] p-8 lg:p-20 overflow-hidden relative shadow-2xl">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px] -mr-48 -mb-48"></div>
          
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative z-10">
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[#7eb244] block mb-8">The Gold Standard</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight tracking-tight">Clinical Integrity <br/>Meets Patient Comfort</h2>
              <p className="text-slate-400 text-lg mb-12 leading-relaxed font-medium">
                Our Gachibowli facility is built to international sterilization standards. We utilize microscopic endodontic tech and digital imaging to ensure your treatment is as painless as it is precise.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
                {[
                  { title: "Class B Autoclave", desc: "Highest sterilization standards", icon: "shield-virus" },
                  { title: "Ergonomic Chairs", desc: "Maximum patient comfort", icon: "couch" },
                  { title: "Digital Workflow", desc: "Precise x-rays and scans", icon: "laptop-medical" },
                  { title: "Expert Team", desc: "Certified dental specialists", icon: "user-md" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 shrink-0">
                      <i className={`fas fa-${item.icon} text-sm`}></i>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 relative">
               <div className="rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                 <img
                   src={PHOTO_URLS.interiorChairs}
                   alt="Modern Dental Operatory"
                   className="w-full h-[550px] object-cover"
                 />
               </div>
               {/* Floating Badge */}
               <div className="absolute -left-10 top-20 bg-white p-8 rounded-[2rem] shadow-2xl animate-float hidden md:block">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <span className="font-black text-slate-900">ISO Certified</span>
                  </div>
                  <p className="text-xs text-slate-400 font-bold">Safe Clinical Practices</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="py-32 text-center bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tighter">Ready for a Healthy, <br/><span className="text-sky-500">Confident Smile?</span></h2>
          <p className="text-lg text-slate-500 mb-12 font-medium">Schedule your initial consultation today. Our team is ready to provide you with the personalized care you deserve.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link to="/book" className="w-full sm:w-auto bg-slate-900 text-white px-12 py-5 rounded-full font-bold hover:bg-slate-800 transition-all shadow-xl">Book Consultation</Link>
             <Link to="/contact" className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-12 py-5 rounded-full font-bold hover:border-sky-500 transition-all">Get Directions</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;