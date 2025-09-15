import { Office, OfficeSpace, City, Booking } from "@/types";

// Mock Cities Data
export const MOCK_CITIES: City[] = [
  {
    id: "1",
    name: "Jakarta",
    slug: "jakarta",
    description:
      "The business heart of Indonesia with premium office spaces in central locations.",
    image: "/assets/images/thumbnails/thumbnails-1.png",
    officeCount: 25,
    popularAreas: ["SCBD", "Kuningan", "Thamrin", "Menteng"],
    coordinates: { lat: -6.2088, lng: 106.8456 },
  },
  {
    id: "2",
    name: "Surabaya",
    slug: "surabaya",
    description: "East Java's commercial hub with modern workspace solutions.",
    image: "/assets/images/thumbnails/thumbnails-2.png",
    officeCount: 15,
    popularAreas: ["HR Muhammad", "Darmo", "Gubeng", "Wonokromo"],
    coordinates: { lat: -7.2575, lng: 112.7521 },
  },
  {
    id: "3",
    name: "Bandung",
    slug: "bandung",
    description: "Creative city with inspiring co-working and office spaces.",
    image: "/assets/images/thumbnails/thumbnails-3.png",
    officeCount: 18,
    popularAreas: ["Dago", "Pasteur", "Setiabudi", "Buah Batu"],
    coordinates: { lat: -6.9175, lng: 107.6191 },
  },
];

// Mock Office Spaces Data
export const MOCK_OFFICE_SPACES: OfficeSpace[] = [
  {
    id: "space-1",
    officeId: "office-1",
    name: "Executive Meeting Room",
    description:
      "Premium meeting room with state-of-the-art presentation facilities and city view.",
    capacity: 12,
    size: 45,
    type: "meeting-room",
    images: [
      "/assets/images/thumbnails/thumbnail-details-1.png",
      "/assets/images/thumbnails/thumbnail-details-2.png",
    ],
    amenities: [
      "Projector",
      "Whiteboard",
      "Video Conference",
      "Air Conditioning",
      "WiFi",
    ],
    hourlyRate: 250000,
    dailyRate: 1800000,
    monthlyRate: 45000000,
    availability: [
      {
        date: "2024-09-16",
        slots: [
          { startTime: "09:00", endTime: "10:00", available: true },
          { startTime: "10:00", endTime: "11:00", available: false },
          { startTime: "11:00", endTime: "12:00", available: true },
          { startTime: "13:00", endTime: "14:00", available: true },
          { startTime: "14:00", endTime: "15:00", available: true },
          { startTime: "15:00", endTime: "16:00", available: false },
          { startTime: "16:00", endTime: "17:00", available: true },
        ],
      },
    ],
    equipment: [
      '55" Smart TV',
      "Video Conference Setup",
      "Sound System",
      "Wireless Mic",
    ],
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "space-2",
    officeId: "office-1",
    name: "Private Office Suite",
    description:
      "Fully furnished private office space perfect for small teams and startups.",
    capacity: 6,
    size: 35,
    type: "private-office",
    images: [
      "/assets/images/thumbnails/thumbnail-details-3.png",
      "/assets/images/thumbnails/thumbnail-details-4.png",
    ],
    amenities: [
      "Dedicated Desk",
      "Storage Cabinet",
      "Phone Line",
      "Printer Access",
      "Pantry",
    ],
    hourlyRate: 180000,
    dailyRate: 1200000,
    monthlyRate: 25000000,
    availability: [
      {
        date: "2024-09-16",
        slots: [
          { startTime: "08:00", endTime: "09:00", available: true },
          { startTime: "09:00", endTime: "10:00", available: true },
          { startTime: "10:00", endTime: "11:00", available: true },
          { startTime: "11:00", endTime: "12:00", available: false },
          { startTime: "13:00", endTime: "14:00", available: true },
          { startTime: "14:00", endTime: "15:00", available: true },
          { startTime: "15:00", endTime: "16:00", available: true },
          { startTime: "16:00", endTime: "17:00", available: true },
        ],
      },
    ],
    equipment: [
      "Ergonomic Chairs",
      "Standing Desk",
      "Personal Lockers",
      "Dedicated WiFi",
    ],
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
];

// Mock Offices Data
export const MOCK_OFFICES: Office[] = [
  {
    id: "office-1",
    name: "SCBD Premium Tower",
    description:
      "Grade A office building in the heart of Jakarta's business district with world-class facilities and stunning city views.",
    address: "Jl. Jend. Sudirman Kav. 52-53, SCBD, Jakarta Selatan 12190",
    cityId: "1",
    images: [
      "/assets/images/thumbnails/thumbnails-1.png",
      "/assets/images/thumbnails/thumbnails-4.png",
      "/assets/images/thumbnails/thumbnails-5.png",
    ],
    amenities: [
      "24/7 Security",
      "Parking Available",
      "High-Speed Elevator",
      "Food Court",
      "Bank ATM",
      "Pharmacy",
      "Coffee Shop",
      "Reception Service",
    ],
    rating: 4.8,
    reviewCount: 127,
    priceRange: { min: 180000, max: 250000 },
    spaces: MOCK_OFFICE_SPACES,
    contact: {
      phone: "+62-21-2555-7777",
      email: "info@scbdpremium.com",
      whatsapp: "+62-812-3456-7890",
    },
    coordinates: { lat: -6.2249, lng: 106.8081 },
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "office-2",
    name: "Kuningan Business Hub",
    description:
      "Modern office complex with flexible workspace solutions and excellent connectivity to major business areas.",
    address: "Jl. HR Rasuna Said Kav. C-5, Kuningan, Jakarta Selatan 12940",
    cityId: "1",
    images: [
      "/assets/images/thumbnails/thumbnails-2.png",
      "/assets/images/thumbnails/thumbnails-6.png",
      "/assets/images/thumbnails/thumbnails-7.png",
    ],
    amenities: [
      "Co-working Space",
      "Meeting Rooms",
      "Event Space",
      "Gym Access",
      "Rooftop Garden",
      "Printing Services",
      "Mail Handling",
      "Cleaning Service",
    ],
    rating: 4.6,
    reviewCount: 89,
    priceRange: { min: 150000, max: 300000 },
    spaces: [],
    contact: {
      phone: "+62-21-2955-8888",
      email: "hello@kuninganhub.com",
      whatsapp: "+62-856-7890-1234",
    },
    coordinates: { lat: -6.2184, lng: 106.8413 },
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
];

// Mock Bookings Data
export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "booking-1",
    userId: "1",
    officeId: "office-1",
    spaceId: "space-1",
    date: new Date("2024-09-20"),
    startTime: "09:00",
    endTime: "12:00",
    totalPrice: 750000,
    status: "confirmed",
    paymentStatus: "paid",
    paymentIntentId: "pi_demo_12345",
    notes: "Need projector setup for presentation",
    createdAt: new Date("2024-09-15"),
    updatedAt: new Date("2024-09-15"),
  },
];

// Mock API functions
export const mockBookingAPI = {
  getOffices: async (cityId?: string) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return cityId
      ? MOCK_OFFICES.filter((office) => office.cityId === cityId)
      : MOCK_OFFICES;
  },

  getOfficeById: async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const office = MOCK_OFFICES.find((o) => o.id === id);
    if (!office) throw new Error("Office not found");
    return office;
  },

  getAvailability: async (spaceId: string, date: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const space = MOCK_OFFICE_SPACES.find((s) => s.id === spaceId);
    if (!space) throw new Error("Space not found");

    const availability = space.availability.find((a) => a.date === date);
    return availability?.slots || [];
  },

  createBooking: async (
    bookingData: Omit<
      Booking,
      "id" | "createdAt" | "updatedAt" | "status" | "paymentStatus"
    >
  ) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const newBooking: Booking = {
      ...bookingData,
      id: `booking-${Date.now()}`,
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    MOCK_BOOKINGS.push(newBooking);
    return newBooking;
  },

  getUserBookings: async (userId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return MOCK_BOOKINGS.filter((booking) => booking.userId === userId);
  },
};
