
import React from 'react';
import { Link } from 'react-router-dom';
import { HOSPITAL_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-[#7eb244] to-[#6a9a38] rounded-2xl flex items-center justify-center text-white shadow-lg">
                <i className="fas fa-hand-holding-medical"></i>
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase">Vijaya Dental</span>
            </Link>
            <p className="text-slate-500 text-lg leading-relaxed mb-10 font-medium max-w-md">
              A premium multi-specialty dental facility in Gachibowli focusing on pain-free procedures and aesthetic excellence since 2012.
            </p>
            <div className="flex gap-4">
              {[ "facebook-f", "instagram", "linkedin-in", "whatsapp" ].map(icon => (
                <a key={icon} href="#" className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-sky-500 hover:border-sky-500 hover:bg-white transition-all">
                  <i className={`fab fa-${icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-slate-900 font-black uppercase tracking-[0.2em] text-[11px] mb-8">Explore</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li><Link to="/" className="hover:text-sky-500 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-sky-500 transition-colors">About Practice</Link></li>
              <li><Link to="/services" className="hover:text-sky-500 transition-colors">Treatments</Link></li>
              <li><Link to="/book" className="hover:text-sky-500 transition-colors">Book Visit</Link></li>
              <li><Link to="/contact" className="hover:text-sky-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-slate-900 font-black uppercase tracking-[0.2em] text-[11px] mb-8">Specialties</h4>
            <ul className="space-y-4 text-sm font-bold text-slate-500">
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Micro-Endodontics</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Dental Implants</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Smile Makeovers</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Orthodontics</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Pediatric Care</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-slate-900 font-black uppercase tracking-[0.2em] text-[11px] mb-8">Contact Information</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex gap-4">
                <i className="fas fa-location-dot text-sky-500 mt-1 shrink-0"></i>
                <span className="text-slate-500 font-medium leading-relaxed">{HOSPITAL_INFO.address}</span>
              </li>
              <li className="flex gap-4 items-center">
                <i className="fas fa-phone-volume text-[#7eb244] shrink-0"></i>
                <span className="text-slate-900 font-black text-lg">{HOSPITAL_INFO.phone}</span>
              </li>
              <li className="flex gap-4 items-center">
                <i className="fas fa-envelope text-sky-500 shrink-0"></i>
                <span className="text-slate-500 font-medium">{HOSPITAL_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
            © {new Date().getFullYear()} Vijaya Dental Hospital. Excellence in Healthcare.
          </p>
          <div className="flex gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Quality Assurance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;