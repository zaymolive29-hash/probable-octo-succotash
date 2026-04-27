import { useState } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Phone, Send, MapPin, Mail, Clock } from 'lucide-react';
import { SERVICES, CLINIC_INFO } from '../constants';

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to an API
    alert('Thank you! We will contact you soon to confirm your appointment.');
    setFormData({ name: '', phone: '', service: '', date: '', message: '' });
  };

  return (
    <section id="appointment" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm relative">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Form Side */}
            <div className="p-8 md:p-16 lg:p-20 bg-white">
              <div className="mb-12">
                <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Request a visit</span>
                <h2 className="text-4xl md:text-5xl font-serif font-black text-slate-900 mb-4">Book an Appointment.</h2>
                <p className="text-slate-500 font-medium leading-relaxed max-w-sm">Fill out the form below and our team will get back to you within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-secondary outline-none transition-all text-sm font-medium"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="017XXXXXXXX"
                    className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-secondary outline-none transition-all text-sm font-medium"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Choose Service</label>
                  <select
                    required
                    className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-secondary outline-none transition-all appearance-none text-sm font-medium"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Preferred Date</label>
                  <input
                    type="date"
                    required
                    className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-secondary outline-none transition-all text-sm font-medium"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Message (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your concern..."
                    className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-secondary outline-none transition-all text-sm font-medium"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button
                    type="submit"
                    className="w-full bg-secondary text-white py-4 rounded-xl font-bold uppercase text-xs tracking-[0.2em] shadow-lg shadow-secondary/10 hover:bg-emerald-600 transition-all"
                  >
                    Send Request
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info Side */}
            <div className="p-8 md:p-16 lg:p-20 flex flex-col justify-center">
              <div className="mb-12">
                <h3 className="serif text-3xl font-bold mb-6">Clinic Info.</h3>
                <p className="text-slate-500 mb-10 max-w-sm font-medium leading-relaxed">Prefer a direct call? We're available 6 days a week to answer your dental queries.</p>
                
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-4">
                      <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Location</span>
                      <span className="font-bold">{CLINIC_INFO.address.split(',')[0]}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-200 pb-4">
                      <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Working Hours</span>
                      <span className="font-bold">4PM - 10PM (Sat-Thu)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Contact</span>
                      <a href={`tel:${CLINIC_INFO.phone}`} className="font-bold text-secondary hover:underline">{CLINIC_INFO.phone}</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Patient Reviews</div>
                <div className="flex items-center gap-1 text-secondary mb-2">
                  {"★".repeat(5)}
                </div>
                <p className="text-xs font-bold text-slate-600 italic">"Highly recommend Dr. Kazi for everyone!"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
