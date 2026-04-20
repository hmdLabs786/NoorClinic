import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, DOCTORS } from '../constants';
import { Calendar as CalendarIcon, Clock, User, Phone, Stethoscope, ChevronRight, CheckCircle, ShieldCheck } from 'lucide-react';

const Booking = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    doctor: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 lg:p-16 rounded-[4rem] shadow-2xl shadow-emerald-100 border border-emerald-50 text-center max-w-2xl w-full space-y-8"
        >
          <div className="w-24 h-24 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} className="text-brand" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-dark tracking-tight">Appointment Requested!</h1>
          <p className="text-xl text-slate-muted leading-relaxed">
            Thank you, <span className="text-brand font-bold">{formData.name}</span>! Our staff at Noor Clinic will call you within <span className="font-bold">2 hours</span> to confirm your appointment details.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button
               onClick={() => setIsSubmitted(false)}
               className="bg-brand text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-dark transition-all shadow-xl shadow-brand/20"
            >
              Book Another
            </button>
            <button
               onClick={() => window.location.href = '/'}
               className="bg-slate-100 text-slate-muted px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pb-24 grid grid-cols-1 lg:grid-cols-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 gap-16">
      {/* Left Column: Info */}
      <div className="lg:col-span-5 space-y-12">
        <div className="space-y-6">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-block bg-brand-light text-brand px-4 py-1.5 rounded-[20px] text-xs font-bold uppercase tracking-[1px]"
          >
            <ShieldCheck size={14} className="inline mr-1" />
            <span>Fast & Secure Booking</span>
          </motion.div>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-dark tracking-tight leading-[1.1]">
            Schedule Your <span className="text-brand">Consultation</span> Easily.
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Fill in the form to request an appointment. Our team is dedicated to providing you with the best experience from the moment you book.
          </p>
        </div>

        <div className="space-y-8 bg-white p-8 lg:p-12 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-50">
           <h3 className="text-2xl font-bold text-slate-900">Why book online?</h3>
           <ul className="space-y-6">
              {[
                { title: 'Skip the Queue', desc: 'Pre-book to avoid long waiting times at the clinic.', icon: <Clock size={24} className="text-emerald-600" /> },
                { title: 'Choice of Specialists', desc: 'Select your preferred doctor based on their field.', icon: <CheckCircle size={24} className="text-emerald-600" /> },
                { title: 'WhatsApp Reminders', desc: 'Get confirmation and reminders directly on your phone.', icon: <User size={24} className="text-emerald-600" /> }
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-5">
                   <div className="bg-emerald-50 p-4 rounded-2xl shrink-0">{item.icon}</div>
                   <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                   </div>
                </li>
              ))}
           </ul>
        </div>
      </div>

      {/* Right Column: Form */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="bg-white p-8 lg:p-16 rounded-[4rem] shadow-2xl border border-slate-100 space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Patient Name */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <User size={16} className="mr-2 text-emerald-600" /> Patient Name
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ali Ahmed"
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-emerald-200 focus:bg-white outline-none p-4 rounded-2xl transition-all text-slate-900 font-medium"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <Phone size={16} className="mr-2 text-emerald-600" /> Phone Number
                </label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 0300 0000000"
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-emerald-200 focus:bg-white outline-none p-4 rounded-2xl transition-all text-slate-900 font-medium"
                />
              </div>

              {/* Select Service */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <Stethoscope size={16} className="mr-2 text-emerald-600" /> Preferred Service
                </label>
                <select
                  required
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-emerald-200 focus:bg-white outline-none p-4 rounded-2xl transition-all text-slate-900 font-medium appearance-none"
                >
                  <option value="">Select a service</option>
                  {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
              </div>

              {/* Select Doctor */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <User size={16} className="mr-2 text-emerald-600" /> Preferred Doctor
                </label>
                <select
                  required
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-emerald-200 focus:bg-white outline-none p-4 rounded-2xl transition-all text-slate-900 font-medium appearance-none"
                >
                  <option value="">Select a doctor</option>
                  {DOCTORS.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </div>

              {/* Date */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <CalendarIcon size={16} className="mr-2 text-emerald-600" /> Preferred Date
                </label>
                <input
                  required
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-emerald-200 focus:bg-white outline-none p-4 rounded-2xl transition-all text-slate-900 font-medium"
                />
              </div>

              {/* Time */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center">
                  <Clock size={16} className="mr-2 text-emerald-600" /> Preferred Time
                </label>
                <select
                  required
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 focus:border-emerald-200 focus:bg-white outline-none p-4 rounded-2xl transition-all text-slate-900 font-medium appearance-none"
                >
                  <option value="">Select a slot</option>
                  {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className={`w-full bg-brand text-white p-6 rounded-2xl font-bold text-xl hover:bg-brand-dark transition-all shadow-2xl shadow-brand/20 flex items-center justify-center space-x-3 group ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Request My Appointment</span>
                  <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <p className="text-center text-slate-400 text-sm">
              Note: This is a request, not a final booking. We will confirm shortly.
            </p>
          </motion.form>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;
