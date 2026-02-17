
import React from 'react';
import { HOSPITAL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">We are conveniently located in Gachibowli, easily accessible from the ORR and major tech parks.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info Cards */}
            <div className="space-y-8">
              <div className="flex gap-6 items-start p-8 rounded-3xl bg-emerald-50/50 border border-emerald-100">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl shrink-0">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Our Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {HOSPITAL_INFO.address}
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    className="inline-block mt-4 text-emerald-600 font-bold hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex gap-6 items-start p-8 rounded-3xl bg-teal-50/50 border border-teal-100">
                <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center text-white text-2xl shrink-0">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Phone & Email</h3>
                  <p className="text-gray-600 font-medium">{HOSPITAL_INFO.phone}</p>
                  <p className="text-gray-600">{HOSPITAL_INFO.email}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start p-8 rounded-3xl bg-gray-50 border border-gray-100">
                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center text-white text-2xl shrink-0">
                  <i className="fas fa-clock"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Working Hours</h3>
                  <p className="text-gray-600">{HOSPITAL_INFO.hours}</p>
                  <p className="text-sm text-gray-400 mt-1">Sundays by appointment only</p>
                </div>
              </div>
            </div>

            {/* Map Area */}
            <div className="h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border border-gray-100">
              <iframe
                src={HOSPITAL_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Button Area */}
      <section className="py-20 bg-emerald-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Need Immediate Assistance?</h2>
          <p className="text-xl text-emerald-100 mb-10">
            For dental emergencies, please call us directly for a priority appointment.
          </p>
          <a
            href={`tel:${HOSPITAL_INFO.phone}`}
            className="inline-flex items-center gap-3 bg-white text-emerald-600 px-10 py-4 rounded-full font-bold text-xl hover:bg-emerald-50 transition-all shadow-2xl"
          >
            <i className="fas fa-phone"></i> Call Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
