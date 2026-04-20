import { Service, Doctor, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'General Checkup',
    description: 'Comprehensive health evaluations for patients of all ages to maintain wellness and prevent illness.',
    icon: 'Stethoscope',
  },
  {
    id: '2',
    title: 'Child Specialist',
    description: 'Expert pediatric care focusing on the physical, emotional, and social health of infants, children, and adolescents.',
    icon: 'Baby',
  },
  {
    id: '3',
    title: 'Women Health',
    description: 'Dedicated gynecological and obstetric services for every stage of a woman’s life.',
    icon: 'UserRound',
  },
  {
    id: '4',
    title: 'Diabetes Care',
    description: 'Specialized management plans to help control blood sugar levels and prevent complications from diabetes.',
    icon: 'Activity',
  },
  {
    id: '5',
    title: 'Blood Pressure Treatment',
    description: 'Effective monitoring and treatment strategies for hypertension to protect cardiovascular health.',
    icon: 'HeartPulse',
  },
  {
    id: '6',
    title: 'Minor Procedures',
    description: 'Safe and efficient clinical procedures for small wounds, cysts, and other minor health issues.',
    icon: 'Syringe',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Ahmed Khan',
    qualification: 'MBBS, MCPS (Pediatrics)',
    experience: '12 Years',
    specialization: 'Child Specialist',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: '2',
    name: 'Dr. Sara Mansoor',
    qualification: 'MBBS, FCPS (Gynae & Obs)',
    experience: '10 Years',
    specialization: 'Women’s Health Specialist',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: '3',
    name: 'Dr. Faraz Ahmed',
    qualification: 'MBBS, Diploma in Diabetes',
    experience: '8 Years',
    specialization: 'General Physician & Diabetes Care',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=500',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Muhammad Ali',
    text: 'The best clinic in Orangi Town. Dr. Ahmed is very professional and caring.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Saima Bano',
    text: 'Clean environment and very helpful staff. Highly recommended for child care.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Bilal Sheikh',
    text: 'Very satisfied with the diabetes management plan. Feeling much better now.',
    rating: 4,
  },
];
