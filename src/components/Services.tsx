import { SERVICES } from '../constants';
import * as LucideIcons from 'lucide-react';
import { motion } from 'motion/react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold text-secondary uppercase tracking-[0.2em] mb-4 block"
            >
              Our Expertise
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-serif font-black text-slate-900 leading-tight">
              Comprehensive Dental <br />
              <span className="text-secondary italic">Solutions.</span>
            </h2>
          </div>
          <p className="text-slate-500 text-lg font-medium max-w-sm mb-2">
            We provide a wide range of dental services using the latest technology and techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = (LucideIcons as any)[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:-translate-y-2 transition-all duration-500 group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium mb-8">
                  {service.description}
                </p>
                <a 
                  href="#appointment" 
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary hover:gap-3 transition-all"
                >
                  Request Info
                  <LucideIcons.ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
