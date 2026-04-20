import { Link } from 'react-router-dom';
import { HeartPulse, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy-footer text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          {/* Contact Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full lg:w-auto">
            <div className="flex items-center gap-4">
              <span className="text-2xl opacity-50">📍</span>
              <div>
                <div className="text-[11px] uppercase tracking-wider opacity-60 mb-0.5">Address</div>
                <div className="text-sm font-medium">Sector 14, Orangi Town, Karachi</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-2xl opacity-50">🕒</span>
              <div>
                <div className="text-[11px] uppercase tracking-wider opacity-60 mb-0.5">Opening Hours</div>
                <div className="text-sm font-medium">Mon - Sat: 9:00 AM - 10:00 PM</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-2xl opacity-50">📞</span>
              <div>
                <div className="text-[11px] uppercase tracking-wider opacity-60 mb-0.5">Contact Us</div>
                <div className="text-sm font-medium">+92 21 34567890</div>
              </div>
            </div>
          </div>

          {/* Social / WA */}
          <div className="shrink-0">
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noreferrer"
              className="bg-[#25D366] text-white px-6 py-3 rounded-full font-bold flex items-center gap-2.5 transition-transform hover:scale-105 active:scale-95"
            >
              <MessageCircle size={20} />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Noor Clinic. Premier Care in Orangi Town.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <Link to="/booking" className="hover:text-white transition-colors">Appointments</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
