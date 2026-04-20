import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-brand py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl font-extrabold text-white tracking-tight"
          >
            Comprehensive <br />
            <span className="text-brand-light italic">Medical Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-light/90 text-xl max-w-2xl mx-auto"
          >
            Explore our wide range of services designed to provide you with the best healthcare in Orangi Town.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.Activity;
            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="card-natural group scroll-mt-32"
              >
                <div className="bg-brand-light w-20 h-20 rounded-[20px] flex items-center justify-center mb-8 group-hover:bg-brand transition-colors duration-300">
                  <IconComponent size={40} className="text-brand group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-dark mb-4">{service.title}</h3>
                <p className="text-slate-muted leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-10">
                  {['Expert Specialists', 'Modern Equipment', 'Affordable Testing'].map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-slate-muted font-medium">
                      <div className="w-1.5 h-1.5 bg-brand rounded-full mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className="inline-flex items-center space-x-2 text-brand font-bold hover:translate-x-2 transition-transform duration-300"
                >
                  <span>Schedule This Service</span>
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="space-y-8 relative z-10">
              <h2 className="text-4xl font-bold text-white tracking-tight">Why Choose Noor Clinic for Your Care?</h2>
              <div className="space-y-6">
                {[
                  { title: 'Advanced Facilities', desc: 'Equipped with the latest medical technology for accurate diagnoses.' },
                  { title: 'Patient Safety First', desc: 'Strict protocols for hygiene and patient safety in all procedures.' },
                  { title: 'Experienced Staff', desc: 'Our team comprises dedicated professionals with years of expertise.' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="bg-emerald-600/20 p-2 rounded-lg shrink-0 mt-1">
                      <Icons.CheckCircle className="text-emerald-400" size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>
           <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl skew-x-1">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
                  alt="Medical Lab"
                  className="w-full aspect-video object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-600 rounded-full -z-10 animate-pulse" />
           </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
