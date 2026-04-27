import { Stethoscope, Sparkles, Smile, RefreshCw, Activity, ShieldCheck } from 'lucide-react';
import { Service, Testimonial, GalleryItem } from './types';

export const CLINIC_INFO = {
  name: 'Kazi Dental Care',
  address: '113 South Bishil, Road No. 2, Dhaka 1216',
  phone: '01711146120',
  googleMaps: 'https://maps.app.goo.gl/bnK5JgEtHGfGKAMu9',
  hours: [
    { day: 'Saturday - Thursday', time: '10:00 AM - 09:00 PM' },
    { day: 'Friday', time: 'Closed' },
  ],
  whatsapp: 'https://wa.me/8801711146120',
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'General Dentistry',
    description: 'Comprehensive oral health checkups, fillings, and preventive care for the whole family.',
    icon: 'Stethoscope',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
  },
  {
    id: '2',
    title: 'Teeth Cleaning',
    description: 'Professional scaling and polishing to remove plaque and tartar for a healthier smile.',
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80',
  },
  {
    id: '3',
    title: 'Dental Implants',
    description: 'Permanent solutions for missing teeth with high-quality biocompatible dental implants.',
    icon: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
  },
  {
    id: '4',
    title: 'Root Canal Treatment',
    description: 'Advanced endodontic therapy to save decayed or infected teeth and eliminate pain.',
    icon: 'RefreshCw',
    image: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80',
  },
  {
    id: '5',
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with veneers, crowns, and smile makeovers tailored to you.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1460676747077-3293c66773e8?w=800&q=80',
  },
  {
    id: '6',
    title: 'Teeth Whitening',
    description: 'Fast and effective professional whitening treatments for a brighter, more confident smile.',
    icon: 'Smile',
    image: 'https://images.unsplash.com/photo-1559599141-863a1378358e?w=800&q=80',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed Rafiq',
    role: 'Patient',
    content: 'Excellent service! The doctors are very professional and the environment is extremely clean. Highly recommended for any dental issues.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
  {
    id: '2',
    name: 'Sarah Jahan',
    role: 'Patient',
    content: 'I had a root canal treatment here. It was painless and the follow-up care was amazing. Best dental clinic in Dhaka!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    id: '3',
    name: 'Karim Ullah',
    role: 'Patient',
    content: 'The staff is very friendly and they take the time to explain everything. Very satisfied with the teeth whitening results.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
];

export const GALLERY: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80', category: 'Interior', title: 'Modern Reception' },
  { id: '2', url: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f52?w=800&q=80', category: 'Equipment', title: 'Advanced Dental Chair' },
  { id: '3', url: 'https://images.unsplash.com/photo-1542736667-069246bdbc6d?w=800&q=80', category: 'Clinic', title: 'Sterile Environment' },
  { id: '4', url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80', category: 'Procedure', title: 'Professional Care' },
];
