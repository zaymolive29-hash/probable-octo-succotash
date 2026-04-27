import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-6 tracking-wide uppercase"
          >
            Find us
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-6">
            Get in <span className="text-primary italic">Touch</span> with Us.
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">
            We are conveniently located in the heart of Bishil, Dhaka. Visit us or call to schedule your consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bg-slate-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden"
          >
             {/* Decorative element */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-[3rem] blur-2xl"></div>

             <div className="relative z-10 space-y-12">
                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center border border-white/10 shrink-0 group-hover:bg-primary transition-colors duration-500">
                    <MapPin className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-2">Our Location</h3>
                    <p className="text-xl font-bold leading-relaxed">{CLINIC_INFO.address}</p>
                    <a 
                      href={CLINIC_INFO.googleMaps} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-primary mt-4 font-bold hover:underline"
                    >
                      Get Directions <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center border border-white/10 shrink-0 group-hover:bg-primary transition-colors duration-500">
                    <Phone className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-2">Call Us</h3>
                    <p className="text-3xl font-serif font-black">{CLINIC_INFO.phone}</p>
                    <p className="text-slate-500 mt-1 font-medium">Available during working hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center border border-white/10 shrink-0 group-hover:bg-primary transition-colors duration-500">
                    <Clock className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-2">Working Hours</h3>
                    <div className="space-y-2 mt-4">
                      {CLINIC_INFO.hours.map(h => (
                        <div key={h.day} className="flex justify-between w-full max-w-xs border-b border-white/10 pb-2">
                          <span className="text-slate-400">{h.day}</span>
                          <span className="font-bold">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
             </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 h-[500px] lg:h-auto overflow-hidden rounded-[3rem] border border-slate-100 shadow-xl"
          >
            <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.106487820718!2d90.3475!3d23.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c09890000001%3A0xbc4e16ff6fa635be!2s113%20South%20Bishil%20Rd%20No%202%2C%20Dhaka%201216!5e0!3m2!1sen!2sbd!4v1714170000000!5m2!1sen!2sbd" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Clinic Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
