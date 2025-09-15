import Image from "next/image";

export const FEATURE_MAP = {
  "Global Event": {
    label: "Global Event",
    icon: "Globe2", // contoh icon dari lucide-react
    description:
      "Akses ke acara internasional untuk memperluas jaringan bisnis.",
  },
  Privacy: {
    label: "Privacy",
    icon: "ShieldCheck",
    description: "Ruang kerja dengan privasi terjaga untuk diskusi penting.",
  },
  Security: {
    label: "Security",
    icon: "Lock",
    description: "Sistem keamanan 24 jam dengan akses terkontrol.",
  },
  "Free Move": {
    label: "Free Move",
    icon: "Move",
    description:
      "Fleksibilitas tinggi untuk menata dan memindahkan ruang kerja.",
  },
  Sustainablity: {
    label: "Sustainablity",
    icon: "Leaf",
    description: "Kantor ramah lingkungan dengan prinsip keberlanjutan.",
  },
  "Extra Snacks": {
    label: "Extra Snacks",
    icon: "Utensils",
    description:
      "Tersedia camilan tambahan untuk menjaga energi sepanjang hari.",
  },
  Cafeteria: {
    label: "Cafeteria",
    icon: "Coffee",
    description: "Kantin dengan berbagai pilihan makanan dan minuman.",
  },
  "High Speed Internet": {
    label: "High Speed Internet",
    icon: "Wifi",
    description: "Internet cepat dan stabil untuk menunjang produktivitas.",
  },
  "Free Coffee": {
    label: "Free Coffee",
    icon: "CupSoda",
    description: "Kopi gratis setiap hari untuk seluruh penghuni kantor.",
  },
  "Ergonomic Chairs": {
    label: "Ergonomic Chairs",
    icon: "Chair",
    description: "Kursi ergonomis untuk kenyamanan kerja lebih lama.",
  },
  "Natural Light": {
    label: "Natural Light",
    icon: "Sun",
    description: "Desain ruang dengan pencahayaan alami yang sehat.",
  },
  "24/7 Access": {
    label: "24/7 Access",
    icon: "Clock",
    description: "Akses penuh 24 jam, 7 hari seminggu.",
  },
  "Community Events": {
    label: "Community Events",
    icon: "Users",
    description: "Event komunitas rutin untuk kolaborasi dan networking.",
  },
  "Tech Support": {
    label: "Tech Support",
    icon: "Cpu",
    description: "Dukungan teknologi untuk menjaga kelancaran operasional.",
  },
  "Meeting Rooms": {
    label: "Meeting Rooms",
    icon: "Presentation",
    description: "Ruang rapat modern untuk presentasi dan diskusi tim.",
  },
  "Parking Area": {
    label: "Parking Area",
    icon: "Car",
    description: "Area parkir luas dan aman bagi karyawan dan tamu.",
  },
  "Cultural Events": {
    label: "Cultural Events",
    icon: "Music",
    description: "Acara budaya yang memperkaya pengalaman kerja.",
  },
  "Cozy Space": {
    label: "Cozy Space",
    icon: "Home",
    description: "Suasana ruang kerja hangat dan nyaman.",
  },
  "Sea View": {
    label: "Sea View",
    icon: "Waves",
    description: "Pemandangan laut yang menenangkan dan inspiratif.",
  },
  "Outdoor Area": {
    label: "Outdoor Area",
    icon: "TreePine",
    description: "Area outdoor untuk relaksasi dan refreshing.",
  },
  "Wellness Program": {
    label: "Wellness Program",
    icon: "HeartPulse",
    description: "Program kesehatan untuk menjaga keseimbangan kerja.",
  },
  "Heritage Style": {
    label: "Heritage Style",
    icon: "Landmark",
    description: "Desain kantor bernuansa heritage dengan nilai sejarah.",
  },
  "Business Lounge": {
    label: "Business Lounge",
    icon: "Briefcase",
    description: "Lounge eksklusif untuk diskusi bisnis informal.",
  },
  "Premium Location": {
    label: "Premium Location",
    icon: "MapPin",
    description: "Lokasi strategis di pusat bisnis utama.",
  },
};

export default function OfficeFeatures({ features }: { features: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-x-5 gap-y-[30px]">
      {features.map((feature, idx) => {
        const matched = FEATURE_MAP[feature as keyof typeof FEATURE_MAP];
        if (!matched) return null;

        return (
          <div key={`${feature}-${idx}`} className="flex items-center gap-4">
            <Image
              width={34}
              height={34}
              src="/assets/images/icons/security-user.svg"
              className="w-[34px] h-[34px]"
              alt={matched.label}
            />
            <div className="flex flex-col gap-[2px]">
              <p className="font-bold text-lg leading-[24px]">
                {matched.label}
              </p>
              <p className="text-sm leading-[21px]">{matched.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
