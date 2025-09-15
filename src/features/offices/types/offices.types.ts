export type officeSpace = {
  id: number;
  title: string;
  slug: string;
  price: number;
  duration: string;
  address: string;
  about: string;
  location: string;
  rating: number;
  tags: string[];
  image: string;
  images: string[];
  features: string[];
  salesContacts: salesContact[];
  isAvailable: boolean;
};

export type salesContact = {
  name: string;
  role: string;
  photo: string;
};

export type Contact = {
  name: string;
  role: string;
  photo: string;
};
