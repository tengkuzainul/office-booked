export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  company?: string;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
  company?: string;
}

export interface Booking {
  id: string;
  userId: string;
  officeId: string;
  spaceId: string;
  date: Date;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentIntentId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: "pending" | "succeeded" | "failed" | "canceled";
  paymentIntentId: string;
  clientSecret?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Office {
  id: string;
  name: string;
  description: string;
  address: string;
  cityId: string;
  images: string[];
  amenities: string[];
  rating: number;
  reviewCount: number;
  priceRange: {
    min: number;
    max: number;
  };
  spaces: OfficeSpace[];
  contact: {
    phone: string;
    email: string;
    whatsapp?: string;
  };
  coordinates?: {
    lat: number;
    lng: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface OfficeSpace {
  id: string;
  officeId: string;
  name: string;
  description: string;
  capacity: number;
  size: number; // in sqm
  type: "meeting-room" | "private-office" | "co-working" | "event-space";
  images: string[];
  amenities: string[];
  hourlyRate: number;
  dailyRate: number;
  monthlyRate?: number;
  availability: TimeSlot[];
  equipment: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TimeSlot {
  date: string; // YYYY-MM-DD
  slots: {
    startTime: string; // HH:mm
    endTime: string; // HH:mm
    available: boolean;
    price?: number;
  }[];
}

export interface City {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  officeCount: number;
  popularAreas: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Review {
  id: string;
  userId: string;
  officeId: string;
  rating: number;
  comment: string;
  userName: string;
  userAvatar?: string;
  createdAt: Date;
}
