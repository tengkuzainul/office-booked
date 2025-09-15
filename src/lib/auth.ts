import { User } from "@/types";

// Dummy users for demo purposes
export const DEMO_USERS: User[] = [
  {
    id: "1",
    email: "demo@officereservation.com",
    name: "Demo User",
    phone: "+62812345678",
    avatar: "/assets/images/photos/photo-1.png",
    company: "Tech Startup",
    role: "user",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    email: "admin@officereservation.com",
    name: "Admin User",
    phone: "+62887654321",
    avatar: "/assets/images/photos/photo-2.png",
    company: "Office Reservation Co.",
    role: "admin",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "3",
    email: "john.doe@company.com",
    name: "John Doe",
    phone: "+62856789123",
    company: "Digital Agency",
    role: "user",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
];

// Demo password (in real app, this would be hashed)
export const DEMO_PASSWORD = "demo123";

// Mock API functions
export const authAPI = {
  login: async (email: string, password: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const user = DEMO_USERS.find((u) => u.email === email);

    if (!user || password !== DEMO_PASSWORD) {
      throw new Error("Invalid credentials");
    }

    return {
      user,
      token: `mock-jwt-token-${user.id}`,
    };
  },

  register: async (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    company?: string;
  }) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Check if user already exists
    const existingUser = DEMO_USERS.find((u) => u.email === data.email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    const newUser: User = {
      id: String(DEMO_USERS.length + 1),
      email: data.email,
      name: data.name,
      phone: data.phone,
      company: data.company,
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    DEMO_USERS.push(newUser);

    return {
      user: newUser,
      token: `mock-jwt-token-${newUser.id}`,
    };
  },

  logout: async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  },

  getProfile: async (token: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const userId = token.replace("mock-jwt-token-", "");
    const user = DEMO_USERS.find((u) => u.id === userId);

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  },
};
