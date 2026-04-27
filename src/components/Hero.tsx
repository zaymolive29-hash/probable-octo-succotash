import { motion } from 'motion/react';
import { Calendar, Phone, ArrowRight, ShieldCheck, Clock, Award, Smile } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] pt-32 pb-20 flex items-center overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="space-y-6">
              <h1 className="serif text-7xl md:text-8xl leading-[0.9] text-slate-900 tracking-tighter">
                Your Smile,<br />
                <span className="text-secondary italic">Our Priority.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-sm leading-relaxed font-medium">
                Modern dental expertise meets compassionate care in the heart of Dhaka. Trusted by 2,000+ happy families.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#appointment" 
                  className="bg-secondary text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-secondary/20 uppercase text-xs tracking-widest hover:bg-secondary-dark transition-all"
                >
                  Book Appointment
                </a>
                <a 
                  href="#gallery" 
                  className="border-2 border-slate-200 text-slate-600 px-8 py-4 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-slate-50 transition-all"
                >
                  Clinic Tour
                </a>
              </div>
            </div>

            {/* Next Available Slots Display */}
            <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 max-w-md">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Next Available Slots</p>
              <div className="flex gap-4">
                <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-100 text-center shadow-sm">
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">TODAY</div>
                  <div className="text-xl serif font-bold text-secondary">4:30 PM</div>
                </div>
                <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-100 text-center shadow-sm">
                  <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">TOMORROW</div>
                  <div className="text-xl serif font-bold text-primary">5:15 PM</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-7 grid grid-cols-2 gap-6 h-full"
          >
            <div className="flex flex-col gap-6">
              <div className="glass-card hover:-translate-y-2 transition-all p-8 flex flex-col items-start min-h-[200px]">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 text-secondary transform rotate-3">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl mb-2">Professional Care</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">Expert dental team using state-of-the-art diagnostic tools for perfect precision.</p>
              </div>
              
              <div className="glass-card hover:-translate-y-2 transition-all p-8 flex flex-col items-start min-h-[200px]">
                <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center mb-6 text-sky-600 transform -rotate-3">
                  <Smile className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl mb-2">Patient Comfort</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">Gentle techniques designed to minimize discomfort and ensure a relaxing experience.</p>
              </div>

              <div className="bg-primary text-white p-10 rounded-[2.5rem] flex flex-col justify-end min-h-[250px] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full group-hover:scale-110 transition-transform"></div>
                 <p className="text-lg italic serif mb-6 relative z-10">"The most gentle dental experience I've had in Dhaka. Highly recommend Dr. Kazi!"</p>
                 <div className="flex items-center gap-4 relative z-10">
                   <div className="w-12 h-12 rounded-full bg-white/10 p-0.5 border border-white/20">
                     <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" className="w-full h-full object-cover rounded-full" />
                   </div>
                   <div>
                     <div className="text-sm font-bold">Rahat Islam</div>
                     <div className="text-[10px] text-sky-300 uppercase tracking-widest">Dhaka, Bangladesh</div>
                   </div>
                 </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-slate-100 rounded-[3rem] overflow-hidden flex-grow relative min-h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                  alt="Clinic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              <div className="glass-card space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Clinic Status</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
                    <span className="text-slate-500 font-medium tracking-tight">Location</span>
                    <span className="font-bold">Mirpur-1, Dhaka</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
                    <span className="text-slate-500 font-medium tracking-tight">Status</span>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                       <span className="font-bold text-secondary">Open Now</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium tracking-tight">WhatsApp</span>
                    <a href={CLINIC_INFO.whatsapp} target="_blank" rel="noreferrer" className="font-bold text-secondary hover:underline">Direct Link</a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Sparkles(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  );
}
