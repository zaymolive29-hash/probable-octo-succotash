import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 uppercase tracking-[0.2em] gap-4">
      <span>&copy; {new Date().getFullYear()} Kazi Dental Care</span>
      <span className="text-center md:text-left">{CLINIC_INFO.address}</span>
      <span className="hidden lg:block">ISO 9001 Certified Facility</span>
    </footer>
  );
}
