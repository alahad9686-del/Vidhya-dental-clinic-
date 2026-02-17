
import React, { useState } from 'react';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Booking Data:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center bg-white p-12 rounded-[2.5rem] shadow-2xl border border-emerald-50 animate-bounceIn">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-8 text-5xl">
            <i className="fas fa-calendar-check"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Appointment Requested!</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Thank you, <strong>{formData.name}</strong>. We have received your request for <strong>{formData.date}</strong> at <strong>{formData.time}</strong>. Our team will call you shortly to confirm.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full bg-emerald-500 text-white py-4 rounded-full font-bold hover:bg-emerald-600 transition-all"
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-0 shadow-2xl rounded-[2.5rem] overflow-hidden">
        {/* Info Column */}
        <div className="lg:col-span-2 bg-emerald-600 p-10 text-white">
          <h2 className="text-3xl font-bold mb-6">Book Your Visit</h2>
          <p className="text-emerald-100 mb-10 leading-relaxed">
            Ready for a brighter smile? Fill in the form and choose your preferred slot. We will confirm your visit within 30 minutes.
          </p>

          <div className="space-y-8">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-emerald-500/30 rounded-lg flex items-center justify-center text-xl">
                <i className="fas fa-clock"></i>
              </div>
              <div>
                <h4 className="font-bold">Clinic Hours</h4>
                <p className="text-sm text-emerald-100">Mon - Sat: 10:00 - 20:00</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-emerald-500/30 rounded-lg flex items-center justify-center text-xl">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div>
                <h4 className="font-bold">Call Us Direct</h4>
                <p className="text-sm text-emerald-100">+91 98480 12345</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-3 bg-white p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input
                required
                type="text"
                placeholder="John Doe"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500 transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <input
                required
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500 transition-all"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                <input
                  required
                  type="date"
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time</label>
                <select
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500 transition-all appearance-none"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                >
                  <option value="">Select Time</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Message (Optional)</label>
              <textarea
                rows={3}
                placeholder="How can we help you?"
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-emerald-500 transition-all"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 text-white py-5 rounded-2xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-lg active:scale-95"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
