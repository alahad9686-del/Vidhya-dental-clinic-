
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Booking', path: '/book' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled ? 'glass-nav shadow-lg h-20' : 'bg-transparent h-28'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 bg-gradient-to-br from-[#7eb244] to-[#6a9a38] rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition-transform">
            <i className="fas fa-hand-holding-medical text-xl"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
              VIJAYA DENTAL
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-sky-500 mt-1.5 opacity-80">
              Healthcare
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[13px] font-bold uppercase tracking-widest transition-all relative py-2 ${
                isActive(link.path)
                  ? 'text-sky-600'
                  : 'text-slate-500 hover:text-sky-600'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-sky-500 rounded-full animate-in slide-in-from-left duration-300"></span>
              )}
            </Link>
          ))}
          <Link
            to="/book"
            className="bg-sky-500 text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-sky-600 transition-all shadow-xl shadow-sky-200 active:scale-95 ml-4"
          >
            Schedule Visit
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-800"
        >
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars-staggered'} text-lg`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-4 right-4 bg-white rounded-[2.5rem] shadow-2xl p-8 space-y-4 border border-slate-100 animate-in zoom-in-95 duration-200 origin-top">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block text-xl font-extrabold p-4 rounded-2xl ${
                isActive(link.path) ? 'bg-sky-50 text-sky-600' : 'text-slate-800 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/book"
            onClick={() => setIsOpen(false)}
            className="block w-full bg-sky-500 text-white py-5 rounded-2xl text-center font-bold text-lg shadow-lg"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;