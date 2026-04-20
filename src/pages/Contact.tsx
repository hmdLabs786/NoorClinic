import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Send, Clock, Globe, X, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
  };

  return (
    <div className="pb-24">
      {/* Success Popup */}
      <AnimatePresence>
        {isSubmitted && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSubmitted(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] p-8 lg:p-12 shadow-2xl relative z-10 max-w-lg w-full text-center space-y-6"
            >
              <button 
                onClick={() => setIsSubmitted(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>
              <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-brand" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-dark tracking-tight">Message Received!</h2>
              <p className="text-slate-muted text-lg leading-relaxed">
                Thank you for reaching out to Noor Clinic. Our representative will get back to you shortly during our working hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full btn-primary py-4 rounded-2xl font-bold"
              >
                Got it, thanks!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Header */}
      <section className="bg-slate-900 py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-brand font-bold uppercase tracking-widest text-sm"
           >
             Get in Touch
           </motion.div>
           <motion.h1
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-5xl lg:text-7xl font-bold text-white tracking-tight"
           >
             How Can We <span className="text-brand">Help You?</span>
           </motion.h1>
           <motion.p
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="text-xl text-slate-400 max-w-2xl mx-auto"
           >
             Reach out to us for any medical queries, feedback, or appointment assistance. Our team is here for you.
           </motion.p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'Call Us', info1: '+92 300 0000000', info2: 'Available 9AM - 9PM', icon: <Phone className="text-brand" />, bg: 'bg-white' },
             { title: 'WhatsApp', info1: '+92 300 0000000', info2: 'Fast Response', icon: <MessageCircle className="text-brand" />, bg: 'bg-brand-light' },
             { title: 'Email Us', info1: 'info@noorclinic.com', info2: 'For Documents/Reports', icon: <Mail className="text-brand" />, bg: 'bg-white' }
           ].map((card, i) => (
             <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`${card.bg} p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-100 flex flex-col items-center text-center space-y-4`}
             >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{card.title}</h3>
                <div className="space-y-1">
                   <p className="text-lg font-bold text-slate-700">{card.info1}</p>
                   <p className="text-sm text-slate-400 font-medium">{card.info2}</p>
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 grid grid-cols-1 lg:grid-cols-12 gap-16">
         {/* Contact Form */}
         <div className="lg:col-span-7 bg-white p-8 lg:p-16 rounded-[4rem] border border-slate-100 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-light rounded-bl-full" />
            <div className="space-y-12 relative z-10">
               <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Send Us a Message</h2>
                  <p className="text-slate-500">Have a specific question? Feel free to write to us and we'll get back to you as soon as possible.</p>
               </div>
               
               <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                     <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                     <input type="text" required placeholder="Ali Raza" className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-brand/20 focus:bg-white outline-none transition-all" />
                  </div>
                  <div className="space-y-3">
                     <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                     <input type="email" required placeholder="ali@example.com" className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-brand/20 focus:bg-white outline-none transition-all" />
                  </div>
                  <div className="space-y-3 sm:col-span-2">
                     <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Subject</label>
                     <input type="text" required placeholder="I have a question about..." className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-brand/20 focus:bg-white outline-none transition-all" />
                  </div>
                  <div className="space-y-3 sm:col-span-2">
                     <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Your Message</label>
                     <textarea rows={5} required placeholder="Write your message here..." className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-brand/20 focus:bg-white outline-none transition-all resize-none" />
                  </div>
                  <button type="submit" className="sm:col-span-2 bg-brand text-white p-6 rounded-2xl font-bold text-xl hover:bg-brand-dark shadow-xl transition-all flex items-center justify-center space-x-3">
                     <span>Send Message</span>
                     <Send size={20} />
                  </button>
               </form>
            </div>
         </div>

         {/* Sidebar / Detailed Info */}
         <div className="lg:col-span-5 space-y-12 flex flex-col justify-center">
            <div className="space-y-8">
               <h2 className="text-4xl font-bold text-slate-900 tracking-tight leading-tight">Visit Our Clinic in Orangi Town.</h2>
               <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                     <div className="bg-brand-light p-4 rounded-2xl text-brand">
                        <MapPin size={28} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 text-lg">Main Clinic Address</h4>
                        <p className="text-slate-500 leading-relaxed">Shop # 42, Sector 11 1/2, Main Road,<br />Orangi Town, Karachi, Pakistan</p>
                     </div>
                  </div>
                  <div className="flex items-start space-x-6">
                     <div className="bg-sky-400/10 p-4 rounded-2xl text-sky-400">
                        <Clock size={28} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 text-lg">Consultation Hours</h4>
                        <p className="text-slate-500 leading-relaxed">Morning: 09:00 AM - 01:00 PM<br />Evening: 05:00 PM - 09:00 PM</p>
                     </div>
                  </div>
                  <div className="flex items-start space-x-6">
                     <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600">
                        <Globe size={28} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-900 text-lg">Online Consultation</h4>
                        <p className="text-slate-500 leading-relaxed">Video calls available upon request for chronic patient follow-ups.</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="flex pt-4">
              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-brand text-white p-6 rounded-[2rem] font-bold text-xl hover:bg-brand-dark flex items-center justify-center space-x-4 shadow-2xl shadow-brand/20 transition-all group"
              >
                <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
         </div>
      </section>

      {/* Map Embed Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
         <div className="rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white">
            <iframe
               title="Noor Clinic Orangi Town Map"
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14474.379430386706!2d66.9922055!3d24.9543955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f90bbaa724b%3A0x6b7a6372ce66870a!2sOrangi%20Town%2C%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1650000000000!5m2!1sen!2s"
               width="100%"
               height="500"
               style={{ border: 0 }}
               allowFullScreen
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
         </div>
      </section>

      {/* FAQs Tiny Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 text-center space-y-12">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          <div className="space-y-6 text-left">
             <div className="bg-white p-8 rounded-3xl border border-slate-100 space-y-2">
                <h4 className="font-bold text-slate-900">Do I need an appointment?</h4>
                <p className="text-slate-500 text-sm">While we accept walk-ins, we highly recommend booking an appointment to save time.</p>
             </div>
             <div className="bg-white p-8 rounded-3xl border border-slate-100 space-y-2">
                <h4 className="font-bold text-slate-900">Are home visits available?</h4>
                <p className="text-slate-500 text-sm">Yes, specifically for elderly patients in Orangi Town area. Please contact us via phone.</p>
             </div>
          </div>
      </section>
    </div>
  );
};

export default Contact;
