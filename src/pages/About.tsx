import { motion } from 'motion/react';
import { Target, Eye, Sparkles, Award, Clock, Heart, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="pb-24 space-y-24">
      {/* Hero Section */}
      <section className="bg-brand-light py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand font-bold uppercase tracking-widest text-sm"
          >
            Since 2012
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-bold text-slate-900"
          >
            Dedicated to <span className="text-brand">Your Wellness</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Noor Clinic has been a beacon of health in Orangi Town for over a decade, providing trusted medical expertise to families and individuals.
          </motion.p>
        </div>
      </section>

      {/* Story & Image Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-500">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
              alt="Medical Team"
              className="w-full aspect-[4/3] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl space-y-2 border border-brand-light max-w-[200px]">
            <div className="text-4xl font-bold text-brand">12+</div>
            <div className="text-sm font-semibold text-slate-600 leading-tight">Years of Clinical Excellence</div>
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-slate-900 leading-tight">Our Story of Trust and Compassion</h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            Founded in Orangi Town, Noor Clinic started with a simple belief: that every individual deserves access to high-quality, professional healthcare. Over the years, we have grown into a multi-specialty clinic, serving thousands of patients with dedication and care.
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            We don’t just treat symptoms; we care for people. Our environment is designed to be calming and welcoming, ensuring that your visit is stress-free and productive.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-4">
             <div className="space-y-2">
                <div className="w-12 h-12 bg-sky-500/20 rounded-xl flex items-center justify-center text-sky-600 mb-2">
                  <Award size={24} />
                </div>
                <h4 className="font-bold text-slate-900">Certified</h4>
                <p className="text-sm text-slate-500">Registered with Health Authorities</p>
             </div>
             <div className="space-y-2">
                <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center text-brand mb-2">
                  <Heart size={24} />
                </div>
                <h4 className="font-bold text-slate-900">Patient-First</h4>
                <p className="text-sm text-slate-500">Dedicated Personal Care</p>
             </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-900 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 p-12 rounded-[3.5rem] space-y-6 border border-slate-700/50"
          >
            <div className="w-16 h-16 bg-brand/20 rounded-2xl flex items-center justify-center text-brand">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-bold text-white">Our Mission</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              To provide accessible, affordable, and professional healthcare to the residents of Orangi Town, ensuring clinical excellence and patient safety in every procedure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/50 p-12 rounded-[3.5rem] space-y-6 border border-slate-700/50"
          >
            <div className="w-16 h-16 bg-sky-400/20 rounded-2xl flex items-center justify-center text-sky-400">
              <Eye size={32} />
            </div>
            <h3 className="text-3xl font-bold text-white">Our Vision</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              To be the leading healthcare provider in Pakistan’s urban communities, recognized for our compassionate care, modern infrastructure, and positive health outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold text-slate-900">What Drives Us</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Our values define our culture and the way we treat our patients every day.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Compassion', desc: 'Understanding and empathizing with every patient.', icon: <Heart className="text-rose-500" /> },
            { title: 'Excellence', desc: 'Striving for best-in-class medical standards.', icon: <Award className="text-amber-500" /> },
            { title: 'Integrity', desc: 'Honest and ethical practice in every treatment.', icon: <ShieldCheck className="text-brand" /> },
            { title: 'Innovation', desc: 'Utilizing modern techniques for better results.', icon: <Sparkles className="text-sky-400" /> }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 text-center space-y-4 hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
