import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, Heart, Star } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="space-y-6 pt-16">
              <div className="rounded-[3rem] overflow-hidden shadow-sm aspect-square border border-slate-100">
                <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80" alt="Dental Care" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="rounded-[3.5rem] overflow-hidden shadow-sm aspect-[4/5] bg-secondary flex flex-col items-center justify-center text-white p-10 text-center">
                <div className="text-7xl serif font-bold mb-4">15+</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-90 leading-relaxed">Years of Clinical Excellence</div>
              </div>
            </div>
            <div className="space-y-6">
               <div className="rounded-[3rem] overflow-hidden shadow-sm aspect-[3/4] border border-slate-100">
                <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80" alt="Patient Care" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="rounded-[3rem] overflow-hidden shadow-sm aspect-square border border-slate-100">
                <img src="https://images.unsplash.com/photo-1559599141-863a1378358e?w=600&q=80" alt="Dental Aesthetics" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-12">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-xs font-bold text-secondary uppercase tracking-[0.2em] mb-4 block"
                >
                  Our Philosophy
                </motion.div>
                <h2 className="text-5xl md:text-6xl font-serif font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">
                  Precision in <span className="text-secondary italic">Practice.</span>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-xl">
                  Since 2010, Kazi Dental Care has defined the standard for dental health in Dhaka. We combine Swiss-level precision with local Bangladeshi warmth.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-10">
                {[
                  { title: 'Advanced Hygiene', description: 'Multi-stage sterilization protocols following international WHO standards.' },
                  { title: 'Global Materials', description: 'Imported materials from leading experts in dental restoration tech.' },
                  { title: 'Zero Pain Policy', description: 'Innovative local anesthesia techniques for a completely relaxed visit.' },
                ].map((item, idx) => (
                  <div key={item.title} className="flex items-start gap-6 group">
                    <div className="text-2xl serif font-bold text-slate-200 group-hover:text-secondary transition-colors mt-1">0{idx + 1}</div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-xl text-slate-900 tracking-tight">{item.title}</h4>
                      <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-12 border-t border-slate-50 flex items-center gap-6">
                <div className="w-20 h-20 rounded-[2rem] overflow-hidden shrink-0 border-2 border-slate-50 p-1 grayscale">
                  <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&q=80" alt="Lead Dentist" className="w-full h-full object-cover rounded-[1.5rem]" />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-lg">Dr. Kazi Mahbub</div>
                  <div className="text-secondary text-[10px] font-bold uppercase tracking-[0.2em]">Lead Dentist & Founder</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
