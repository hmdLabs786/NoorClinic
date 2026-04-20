import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Clock, MapPin, Phone, Star, ShieldCheck, Activity, Users, ArrowRight } from 'lucide-react';
import { SERVICES, DOCTORS, TESTIMONIALS } from '../constants';
import * as Icons from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block bg-brand-light text-brand px-4 py-1.5 rounded-[20px] text-xs font-bold uppercase tracking-[1px]">
              Premier Care in Orangi Town
            </div>
            <h1 className="text-5xl lg:text-[64px] font-extrabold text-slate-dark leading-[1.1]">
              Your Health,<br />
              Our Priority
            </h1>
            <p className="text-lg text-slate-muted max-w-[480px] leading-relaxed">
              Experience world-class medical expertise with a personal touch. Noor Clinic is dedicated to the well-being of the Karachi community through advanced diagnostics and compassionate care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/booking"
                className="btn-primary flex items-center justify-center group"
              >
                Book Appointment
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="text-slate-text font-bold px-8 py-4 rounded-xl flex items-center gap-2 hover:translate-x-2 transition-all"
              >
                View Services <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[48px] overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                alt="Clinic Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Doctor Profile - "Natural Tones" style */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute bottom-10 left-[-40px] z-20 bg-white/80 backdrop-blur-md px-5 py-3 rounded-[40px] border border-white/30 shadow-lg flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-slate-muted/20 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=100" 
                  alt="Dr. Sarah Noor" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[12px]">
                <div className="font-extrabold text-slate-dark">Dr. Sarah Noor</div>
                <div className="text-slate-muted">Senior Child Specialist • 15+ Yrs Exp</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {SERVICES.slice(0, 4).map((service, idx) => {
             const IconComponent = (Icons as any)[service.icon] || Icons.Activity;
             // Custom icons mapping for natural tones theme
             const themeIcons: Record<string, string> = {
                '1': '🩺',
                '2': '👶',
                '3': '👩‍⚕️',
                '4': '🩸',
                '5': '❤️',
                '6': '🧪'
             };
             return (
               <motion.div
                 key={service.id}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="card-natural group"
               >
                 <div className="w-12 h-12 bg-brand-light/50 rounded-[14px] flex items-center justify-center mb-4 text-2xl">
                   {themeIcons[service.id] || <IconComponent size={24} />}
                 </div>
                 <h3 className="text-lg font-bold text-slate-text mb-2 tracking-tight">{service.title}</h3>
                 <p className="text-slate-muted text-sm leading-relaxed">
                   {service.description.substring(0, 80)}...
                 </p>
               </motion.div>
             )
          })}
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="bg-slate-dark py-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <div className="text-brand font-bold uppercase tracking-widest text-xs flex items-center justify-center">
              <Users className="mr-2" size={16} />
              Our Medical Specialists
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight">Expert Medical Team</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">Dedicated professionals committed to your family's health and wellness.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {DOCTORS.map((doctor, idx) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col items-center text-center space-y-6"
              >
                <div className="relative w-64 h-64 lg:w-72 lg:h-72 rounded-[48px] overflow-hidden border-2 border-white/10 group-hover:border-brand/50 transition-all duration-500 shadow-2xl">
                   <img
                    src={doctor.photo}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-dark via-transparent to-transparent opacity-40" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">{doctor.name}</h3>
                  <p className="text-brand font-bold text-sm uppercase tracking-wider mb-1 mt-1">{doctor.specialization}</p>
                  <p className="text-white/40 text-sm font-medium">{doctor.qualification}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link to="/doctors" className="btn-primary inline-flex items-center">
              Meet All Doctors
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-dark tracking-tight">Patient Stories</h2>
          <p className="text-slate-muted text-lg">Real feedback from the community we serve.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card-natural flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < t.rating ? 'fill-brand text-brand' : 'text-slate-200'}
                    />
                  ))}
                </div>
                <p className="text-slate-text italic leading-relaxed text-lg">"{t.text}"</p>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-50 flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand-light rounded-full flex items-center justify-center font-bold text-brand uppercase tracking-tighter shadow-sm">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-slate-dark">{t.name}</h4>
                  <p className="text-slate-muted text-xs font-bold uppercase tracking-tight">Verified Patient</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand rounded-[56px] p-12 lg:p-24 text-center space-y-8 relative overflow-hidden shadow-2xl shadow-brand/20">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-brand-dark/20 -skew-x-12" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-dark/30 rounded-full blur-3xl" />
          
          <h2 className="text-4xl lg:text-[56px] font-extrabold text-white leading-[1.1] relative z-10 tracking-tight">
            Comprehensive Care<br />
            Is Just a Click Away
          </h2>
          <p className="text-brand-light/90 text-xl max-w-2xl mx-auto relative z-10 leading-relaxed font-medium">
            Your journey to better health starts at Noor Clinic. Book your consultation today and experience difference in personalized medicine.
          </p>
          <div className="pt-6 relative z-10">
            <Link
              to="/booking"
              className="bg-white text-brand px-12 py-5 rounded-2xl text-xl font-extrabold hover:bg-brand-light transition-all shadow-2xl inline-flex items-center group"
            >
              Book My Appointment
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
