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
  { label: "Bisnis", href: "#solusi-bisnis" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Cuci Sofa",
    description:
      "Pembersihan sofa dengan deep cleaning yang menyesuaikan jenis bahan dan kondisinya.",
    iconKey: "sofa",
    imageSrc: "/images/deep%20clean%20sofa%20kantor.png",
    imageAlt: "Sofa dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Cuci Kasur",
    description:
      "Pembersihan mendalam untuk membantu mengangkat debu dan kotoran dari kasur.",
    iconKey: "bed",
    imageSrc: "/images/deep%20clean%20matras.png",
    imageAlt: "Matras dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Daily Cleaning",
    description:
      "Layanan kebersihan untuk rumah, kantor, dan apartemen dengan cakupan yang dapat didiskusikan.",
    iconKey: "sparkles",
    imageSrc: "/images/cleaning%20office.png",
    imageAlt: "Area kantor sedang dibersihkan",
  },
  {
    title: "Cuci Bantal",
    description:
      "Pembersihan bantal yang disesuaikan dengan jenis bahan dan kondisinya.",
    iconKey: "feather",
    imageSrc: "/images/deep%20clean%20bantal.png",
    imageAlt: "Teknisi HappyClean membersihkan bantal dengan alat ekstraksi",
  },
  {
    title: "Cuci Jok Mobil",
    description:
      "Pembersihan jok mobil yang rapi untuk pengalaman berkendara lebih nyaman.",
    iconKey: "car",
    imageSrc: "/images/deep%20clean%20jok%20mobil.png",
    imageAlt: "Teknisi HappyClean membersihkan jok mobil dengan alat ekstraksi",
  },
  {
    title: "Cuci Karpet",
    description:
      "Pembersihan karpet untuk membantu mengangkat debu dan noda.",
    iconKey: "layers",
    imageSrc: "/images/deep%20clean%20karpet.png",
    imageAlt: "Karpet dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Cuci Gorden",
    description:
      "Perawatan gorden untuk membantu mengangkat debu dan kotoran.",
    iconKey: "frame",
    imageSrc: "/images/deep%20clean%20gorden.png",
    imageAlt: "Gorden dibersihkan menggunakan alat ekstraksi",
  },
  {
    title: "Cuci Baby Care",
    description:
      "Pembersihan perlengkapan bayi sesuai jenis bahan dan kebutuhan.",
    iconKey: "baby",
    imageSrc: "/images/deep%20clean%20baby%20care.png",
    imageAlt: "Teknisi HappyClean membersihkan stroller bayi dengan vacuum",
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
    caption: "Dokumentasi kondisi kasur sebelum dan sesudah pembersihan.",
  },
  {
    title: "Sofa Before & After",
    before: "/before-after/sofa-before1.jpeg",
    after: "/before-after/sofa-after1.jpeg",
    caption: "Sofa kembali cerah dan harum setelah perawatan mendalam.",
  },
  {
    title: "Kasur Before & After",
    before: "/before-after/kasur-before1.jpeg",
    after: "/before-after/kasur-after1.jpeg",
    caption: "Kasur dibersihkan dari noda agar kembali nyaman digunakan.",
  },
  {
    title: "Sofa Before & After",
    before: "/before-after/sofa-before2.jpeg",
    after: "/before-after/sofa-after2.jpeg",
    caption: "Sofa dibersihkan menyeluruh untuk tampilan yang lebih segar.",
  },
  {
    title: "Sofa Before & After",
    before: "/before-after/sofa-before3.jpeg",
    after: "/before-after/sofa-after3.jpeg",
    caption: "Perubahan kondisi sofa sebelum dan sesudah proses pembersihan.",
  },
  {
    title: "Jok Mobil Before & After",
    before: "/before-after/jok-mobil%20before.jpeg",
    after: "/before-after/jok-mobil%20after.jpeg",
    caption: "Jok mobil dibersihkan agar interior kembali rapi dan nyaman.",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Berapa lama pengerjaan?",
    answer:
      "Durasi menyesuaikan jumlah item, kondisi, dan jenis layanan. Tim dapat memberikan estimasi setelah kebutuhan dikonsultasikan.",
  },
  {
    question: "Berapa lama kering?",
    answer:
      "Waktu pengeringan bergantung pada material, kondisi ruang, dan sirkulasi udara. Tim dapat memberikan estimasi sesuai layanan.",
  },
  {
    question: "Apakah aman untuk anak?",
    answer:
      "Sampaikan jika pengerjaan berada di area bayi atau anak agar jenis bahan dan kebutuhan khusus dapat dibahas sebelum layanan.",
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
    label: "Perawatan Sofa & Kasur",
    description:
      "Pembersihan untuk kebutuhan interior rumah maupun properti usaha.",
    iconKey: "sparkles",
  },
  {
    label: "Tim Layanan",
    description:
      "Tim membantu menangani kebutuhan pembersihan sesuai jenis properti dan layanan.",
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
    title: "Teknisi Profesional dan Terlatih",
    description:
      "Tim terlatih menangani layanan sesuai jenis properti dan kebutuhan pengerjaan.",
    iconKey: "users",
  },
  {
    title: "Deep Cleaning",
    description:
      "Perawatan mendalam sampai ke serat, noda, dan partikel tersembunyi.",
    iconKey: "droplet",
  },
  {
    title: "Harga Terjangkau, Bisa Negosiasi",
    description:
      "Diskusikan harga sesuai cakupan pekerjaan dan kebutuhan layanan.",
    iconKey: "tag",
  },
  {
    title: "Home Service",
    description: "Layanan datang ke lokasi untuk kenyamanan tanpa repot.",
    iconKey: "home",
  },
  {
    title: "Konsultasi Kebutuhan",
    description:
      "Diskusikan jenis properti, cakupan pengerjaan, dan layanan yang dibutuhkan.",
    iconKey: "map",
  },
  {
    title: "Layanan Sekali atau Rutin",
    description:
      "Pilih pengerjaan satu kali atau berkala sesuai kebutuhan properti.",
    iconKey: "layers",
  },
  {
    title: "Bergaransi",
    description:
      "Garansi diberikan untuk setiap layanan sebagai wujud komitmen HappyClean.",
    iconKey: "award",
  },
  {
    title: "Alat & Chemical Premium",
    description:
      "Menggunakan peralatan profesional dan chemical berkualitas untuk hasil bersih optimal.",
    iconKey: "sparkles",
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
