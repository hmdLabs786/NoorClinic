export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  experience: string;
  specialization: string;
  photo: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}
