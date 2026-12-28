import type { LucideIcon } from "lucide-react";
import {
  Award,
  Baby,
  BedDouble,
  Bug,
  Car,
  Cloud,
  Droplet,
  Feather,
  Frame,
  HeartPulse,
  Home,
  Layers,
  MapPin,
  ShieldCheck,
  Sofa,
  Sparkles,
  Star,
  Tag,
  Users,
  Wind,
} from "lucide-react";

export type IconKey =
  | "sofa"
  | "bed"
  | "feather"
  | "car"
  | "layers"
  | "frame"
  | "baby"
  | "sparkles"
  | "shield"
  | "home"
  | "map"
  | "bug"
  | "droplet"
  | "cloud"
  | "heart"
  | "wind"
  | "users"
  | "tag"
  | "award"
  | "star";

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  iconKey: IconKey;
  imageSrc: string;
  imageAlt: string;
};

export type BeforeAfterSlide = {
  title: string;
  before: string;
  after: string;
  caption: string;
};

export type ProblemItem = {
  title: string;
  description: string;
  iconKey: IconKey;
};

export type TrustItem = {
  label: string;
  description: string;
  iconKey: IconKey;
};

export type ReasonItem = {
  title: string;
  description: string;
  iconKey: IconKey;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  initials: string;
  avatarGradient: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type HeroGalleryImage = {
  src: string;
  alt: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Layanan", href: "#layanan" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Cuci Sofa",
    description:
      "Membersihkan sofa sampai ke serat dengan teknik profesional dan bahan aman.",
    iconKey: "sofa",
    imageSrc: "/images/deep%20clean%20sofa%20kantor.png",
    imageAlt: "Sofa dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Cuci Kasur",
    description:
      "Perawatan mendalam untuk kasur agar bebas debu, jamur, dan tungau.",
    iconKey: "bed",
    imageSrc: "/images/deep%20clean%20matras.png",
    imageAlt: "Matras dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Daily Cleaning",
    description:
      "Layanan kebersihan harian untuk rumah, kantor, dan apartemen agar tetap rapi, sehat, dan siap pakai.",
    iconKey: "sparkles",
    imageSrc: "/images/cleaning%20office.png",
    imageAlt: "Area kantor sedang dibersihkan",
  },
  {
    title: "Cuci Bantal",
    description:
      "Bantal kembali segar dan harum tanpa meninggalkan residu kimia berbahaya.",
    iconKey: "feather",
    imageSrc: "/images/clean-pillow.jpg",
    imageAlt: "Bantal putih di atas tempat tidur",
  },
  {
    title: "Cuci Jok Mobil",
    description:
      "Pembersihan jok mobil yang rapi untuk pengalaman berkendara lebih nyaman.",
    iconKey: "car",
    imageSrc: "/images/clean-car-seat.jpg",
    imageAlt: "Jok kulit pada interior mobil",
  },
  {
    title: "Cuci Karpet",
    description:
      "Karpet bersih dari noda, debu, dan alergen untuk interior rumah yang lebih sehat.",
    iconKey: "layers",
    imageSrc: "/images/deep%20clean%20karpet.png",
    imageAlt: "Karpet dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Cuci Gorden",
    description:
      "Gorden yang kembali lembut, wangi, dan bebas debu untuk tampilan rumah yang segar.",
    iconKey: "frame",
    imageSrc: "/images/deep%20clean%20gorden.png",
    imageAlt: "Gorden dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Cuci Baby Care",
    description:
      "Perawatan aman untuk perlengkapan bayi yang menjaga kelembutan serta kebersihan.",
    iconKey: "baby",
    imageSrc: "/images/baby-bassinet.jpg",
    imageAlt: "Keranjang bayi dengan kanopi dan mainan gantung",
  },
];

export const heroGalleryImages: HeroGalleryImage[] = [
  {
    src: "/images/cleaning%20office.png",
    alt: "Pembersihan meja dan area kantor oleh teknisi HappyClean",
  },
  {
    src: "/images/deep%20clean%20gorden.png",
    alt: "Pembersihan gorden menggunakan alat ekstraksi",
  },
  {
    src: "/images/deep%20clean%20karpet%20kantor.png",
    alt: "Pembersihan karpet kantor menggunakan vacuum ekstraksi",
  },
  {
    src: "/images/deep%20clean%20karpet.png",
    alt: "Pembersihan karpet rumah menggunakan vacuum ekstraksi",
  },
  {
    src: "/images/deep%20clean%20kursi%20kantor.png",
    alt: "Pembersihan kursi kantor menggunakan vacuum ekstraksi",
  },
  {
    src: "/images/deep%20clean%20matras.png",
    alt: "Pembersihan matras menggunakan vacuum ekstraksi",
  },
  {
    src: "/images/deep%20clean%20sofa%20kantor.png",
    alt: "Pembersihan sofa menggunakan vacuum ekstraksi",
  },
];

export const beforeAfterSlides: BeforeAfterSlide[] = [
  {
    title: "Sofa Before & After",
    before: "/before-after/sofa-before.jpeg",
    after: "/before-after/sofa-after.jpeg",
    caption:
      "Transformasi sofa tua menjadi bersih, segar, dan siap digunakan kembali.",
  },
  {
    title: "Kasur Before & After",
    before: "/before-after/kasur-before.jpeg",
    after: "/before-after/kasur-after.jpeg",
    caption:
      "Kasur bebas noda dan debu untuk tidur yang lebih nyaman dan sehat.",
  },
  {
    title: "Sofa Before & After",
    before: "/before-after/sofa-before1.jpeg",
    after: "/before-after/sofa-after1.jpeg",
    caption: "Sofa kembali cerah dan harum setelah perawatan mendalam.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Berapa lama pengerjaan?",
    answer:
      "Biasanya 1–2 jam, tergantung juga seberapa banyak item yang dikerjakan.",
  },
  {
    question: "Berapa lama kering?",
    answer:
      "Proses pengeringan biasanya 2–4 jam dengan bantuan kipas angin atau AC.",
  },
  {
    question: "Apakah aman untuk anak?",
    answer:
      "Tentu. Kami menggunakan produk yang aman untuk keluarga dan tetap memperhatikan area yang digunakan anak.",
  },
  {
    question: "Apakah melayani panggilan ke rumah, kantor, atau apartemen?",
    answer:
      "Ya, kami melayani panggilan ke rumah, kantor, dan apartemen sesuai jadwal dan ketersediaan tim.",
  },
  {
    question: "Apakah bisa pesan di area Jabodetabek?",
    answer:
      "Bisa. Kami melayani pelanggan di Jabodetabek dengan penyesuaian jadwal dan wilayah layanan yang tersedia.",
  },
];

export const trustItems: TrustItem[] = [
  {
    label: "700+ Sofa & Kasur Telah Kami Bersihkan",
    description:
      "Pengalaman tanggap dengan hasil bersih profesional setiap hari.",
    iconKey: "sparkles",
  },
  {
    label: "Teknisi Profesional",
    description:
      "Tim terlatih dengan mengutamakan kepuasan customer serta pelayanan yang berkualitas.",
    iconKey: "shield",
  },
  {
    label: "Home Service",
    description: "Layanan datang ke rumah untuk kenyamanan tanpa repot.",
    iconKey: "home",
  },
  {
    label: "Area Jabodetabek",
    description:
      "Jangkauan layanan yang luas untuk rumah, kantor, dan apartemen di sekitar Jabodetabek.",
    iconKey: "map",
  },
];

export const reasonItems: ReasonItem[] = [
  {
    title: "Anti Tungau",
    description:
      "Teknologi pembersihan khusus untuk membasmi tungau dan menjaga udara tetap segar.",
    iconKey: "bug",
  },
  {
    title: "Deep Cleaning",
    description:
      "Perawatan mendalam sampai ke serat, noda, dan partikel tersembunyi.",
    iconKey: "droplet",
  },
  {
    title: "Aman Untuk Anak",
    description: "Bahan ramah keluarga yang aman untuk bayi dan anak-anak.",
    iconKey: "shield",
  },
  {
    title: "Home Service",
    description: "Layanan datang ke lokasi untuk kenyamanan tanpa repot.",
    iconKey: "home",
  },
  {
    title: "Teknisi Profesional",
    description: "Tim terlatih dengan pengalaman dan standar servis tinggi.",
    iconKey: "users",
  },
  {
    title: "Harga Murah",
    description:
      "Pilihan paket terjangkau tanpa mengorbankan kualitas dan hasil.",
    iconKey: "tag",
  },
  {
    title: "Bergaransi",
    description: "Layanan dengan jaminan kepuasan untuk hasil yang konsisten.",
    iconKey: "award",
  },
];

export const problemItems: ProblemItem[] = [
  {
    title: "Bau Apek",
    description:
      "Sofa dan kasur berbau tidak sedap setelah lama dipakai tanpa pembersihan mendalam.",
    iconKey: "wind",
  },
  {
    title: "Banyak Debu",
    description:
      "Debu menumpuk di serat kain, mengurangi kenyamanan dan membuat ruangan terasa berat.",
    iconKey: "cloud",
  },
  {
    title: "Banyak Tungau",
    description:
      "Tungau tersembunyi merusak kesehatan dan menyebabkan iritasi kulit serta pernapasan.",
    iconKey: "bug",
  },
  {
    title: "Menimbulkan Alergi",
    description:
      "Alergen dalam kasur dan sofa bisa memicu bersin, ruam, serta gangguan tidur.",
    iconKey: "heart",
  },
  {
    title: "Kusam dan Kotor",
    description:
      "Serat kain kehilangan kilapnya karena noda, keringat, dan residu sehari-hari.",
    iconKey: "layers",
  },
  {
    title: "Tidak Nyaman Digunakan",
    description:
      "Permukaan sofa atau kasur yang kotor membuat istirahat dan bersantai jadi kurang menyenangkan.",
    iconKey: "sofa",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Admnya fast respon, pegawainya juga datang tepat waktu dengan pengerjaanya yg cepat dan cekatan. Hasilnya sangat memuaskan, sesuai yg diharapkan. Dijaga selalu kualitasnya.",
    name: "Riki Permana",
    role: "Google Maps Review",
    location: "Bogor",
    rating: 5,
    initials: "RP",
    avatarGradient: "from-sky-500 via-cyan-500 to-emerald-400",
  },
  {
    quote: "Pelayanan ramah, hasil bagus.",
    name: "Google Review",
    role: "Pelanggan",
    location: "Bogor",
    rating: 5,
    initials: "GR",
    avatarGradient: "from-violet-500 via-fuchsia-500 to-pink-500",
  },
  {
    quote: "Recommended hasilnya bersih respon admin jga fast respon.",
    name: "Pelanggan",
    role: "Google Maps Review",
    location: "Depok",
    rating: 5,
    initials: "PM",
    avatarGradient: "from-emerald-500 via-lime-500 to-sky-500",
  },
];

export const iconMap: Record<IconKey, LucideIcon> = {
  sofa: Sofa,
  bed: BedDouble,
  feather: Feather,
  car: Car,
  layers: Layers,
  frame: Frame,
  baby: Baby,
  sparkles: Sparkles,
  shield: ShieldCheck,
  home: Home,
  map: MapPin,
  bug: Bug,
  droplet: Droplet,
  cloud: Cloud,
  heart: HeartPulse,
  wind: Wind,
  users: Users,
  tag: Tag,
  award: Award,
  star: Star,
};
