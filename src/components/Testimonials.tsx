import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold text-secondary uppercase tracking-[0.2em] mb-4 block"
            >
              Patient Feedback
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-serif font-black text-slate-900 leading-tight">
              What They <span className="text-secondary italic">Say.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex text-yellow-400 mb-8">
                {"★".repeat(testimonial.rating)}
              </div>
              <blockquote className="text-lg text-slate-800 leading-relaxed font-medium mb-12 italic">
                "{testimonial.content}"
              </blockquote>
              <div className="mt-auto flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden grayscale">
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
