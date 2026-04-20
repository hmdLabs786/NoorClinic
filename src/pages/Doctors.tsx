import { motion } from 'motion/react';
import { DOCTORS } from '../constants';
import { Star, Calendar, MessageCircle, Mail, Phone, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Doctors = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-slate-background py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand font-bold uppercase tracking-widest text-sm"
          >
            Meet Our Experts
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold text-slate-dark tracking-tight"
          >
            Our Specialist <span className="text-brand">Doctors</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-muted max-w-2xl mx-auto leading-relaxed"
          >
            Highly qualified and compassionate specialists dedicated to providing top-quality healthcare services.
          </motion.p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-16">
          {DOCTORS.map((doctor, idx) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center bg-white p-6 lg:p-12 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-100/50 overflow-hidden relative group`}
            >
              {/* Image Section */}
              <div className="relative w-full lg:w-1/3 shrink-0">
                <div className="rounded-[3rem] overflow-hidden aspect-[4/5] relative">
                  <img
                    src={doctor.photo}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-all duration-700 sm:scale-105 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-brand text-white px-6 py-4 rounded-3xl font-bold shadow-xl flex flex-col items-center">
                  <span className="text-sm uppercase tracking-tighter opacity-80">Experience</span>
                  <span className="text-xl">{doctor.experience}</span>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-grow space-y-8 w-full">
                <div className="space-y-4">
                   <div className="flex flex-wrap items-center gap-3">
                      <span className="bg-brand-light text-brand px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{doctor.specialization}</span>
                   </div>
                   <h2 className="text-4xl font-bold text-slate-dark tracking-tight">{doctor.name}</h2>
                   <p className="text-lg font-semibold text-slate-muted">{doctor.qualification}</p>
                </div>

                <div className="border-t border-slate-50 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="flex items-center space-x-4">
                      <div className="bg-slate-50 p-3 rounded-2xl text-slate-600">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Availability</div>
                        <div className="text-sm font-semibold text-slate-700 tracking-tight">Mon - Fri: 5 PM - 8 PM</div>
                      </div>
                   </div>
                   <div className="flex items-center space-x-4">
                      <div className="bg-brand-light/20 p-3 rounded-2xl text-brand">
                        <MessageCircle size={20} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-brand uppercase tracking-widest">Consultation</div>
                        <div className="text-sm font-semibold text-slate-700 tracking-tight">Urdu, Punjabi, English</div>
                      </div>
                   </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row gap-4">
                   <Link
                    to="/booking"
                    className="flex-grow bg-brand text-white px-8 py-4 rounded-2xl font-bold text-center hover:bg-brand-dark transition-all flex items-center justify-center space-x-2 shadow-lg shadow-brand/20"
                   >
                     <Calendar size={20} />
                     <span>Request Appointment</span>
                   </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 text-center space-y-8">
         <div className="bg-sky-600 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl shadow-sky-100">
            <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500 rounded-full -mr-48 -mt-48 opacity-50" />
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight relative z-10">Can't Decide Which Doctor?</h2>
            <p className="text-sky-100 text-xl max-w-2xl mx-auto relative z-10 pt-4">Call us and our coordinator will help you choose the right specialist based on your needs.</p>
            <div className="pt-10 flex flex-col sm:flex-row justify-center items-center gap-6 relative z-10">
               <a href="tel:+923000000000" className="bg-white text-sky-700 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all flex items-center">
                 <Phone size={22} className="mr-2" /> Call Helpdesk
               </a>
               <Link to="/contact" className="text-white font-bold text-lg hover:underline flex items-center">
                 Contact Clinic Office <ChevronRight size={20} className="ml-1" />
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Doctors;
