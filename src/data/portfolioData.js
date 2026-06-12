export const profileData = {
  name: "Raditya",
  title: "Full Stack Developer & AI Engineer",
  tagline: "Membangun solusi digital yang elegan & berdampak",
  bio: "Perkenalkan, nama saya Raditya Faeyza Aulia, Saya berumur 17 tahun dan sedang bersekolah di SMK Wikrama Bogor dengan jurusan PPLG, saya biasanya ditempatkan pada development bagian Back-End, dan saya juga bisa Full-Stack kok, jadinya gausah khawatir, langsung kepoin projects aja!",
  email: "rafaeyzaaulia@gmail.com",
  github: "https://github.com/RGRafaa",
  linkedin: "https://www.linkedin.com/in/raditya-faeyza-aulia-a11777330",
  avatar: '/avatar.png',
  location: "Bogor, Indonesia",
  stats: [
    { num: "2+", label: "Tahun Pengalaman" },
    { num: "7", label: "Project Selesai" },
  ],
};

export const skillsData = {
  hard: [
    { name: "React.js", level: 85 },
    { name: "JavaScript", level: 90 },
    { name: "Node.js", level: 75 },
    { name: "Python", level: 70 },
    { name: "SQL / NoSQL", level: 70 },
    { name: "Git & GitHub", level: 88 },
    { name: "HTML & CSS", level: 92 },
    { name: "REST API", level: 85 },
    { name: "AI & ML", level: 75 },
    { name: "Laravel", level: 80 },
  ],
  soft: [
    { name: "Problem Solving", icon: "puzzle" },
    { name: "Komunikasi", icon: "message" },
    { name: "Kerja Tim", icon: "users" },
    { name: "Adaptif", icon: "refresh" },
    { name: "Manajemen Waktu", icon: "clock" },
  ],
};

export const educationData = [
  {
    id: 1, icon: 'graduation',
    institution: "SMK Wikrama Bogor",
    degree: "Software Engineering",
    period: "2024 – 2027",
  },
  {
    id: 2, icon: 'school',
    institution: "SMP IT Al-Fatih",
    degree: "Junior High School",
    period: "2017 – 2020",
  },
  {
    id: 3, icon: 'laptop',
    institution: "Bootcamp / Online Course (Dicoding)",
    degree: "AI Engineering",
    period: "2026",
  },
];

export const projectsData = [
  {
    id: 1,
    title: "Swift Express",
    description: "Aplikasi front-end untuk ekspedisi kurir menggunakan API buatan",
    tags: ["Javascript", "React.js", "Tailwind CSS"],
    github: "https://github.com/RGRafaa/FE-SwiftExpress",
    live: "",
    image: '/projects/FESwift.gif',
    featured: true,
  },
  {
    id: 2,
    title: "Swift Express API",
    description: "API untuk aplikasi ekspedisi kurir dengan Node.js, Express.js, dan mySQL.",
    tags: [ "Javascript", "Node.js", "Express.js", "mySQL"],
    github: "https://github.com/RGRafaa/BE-SwiftExpress",
    live: "",
    image: '/projects/BESwift.gif',
    featured: true,
  },
  {
    id: 3,
    title: "Kita Sehat",
    description: "Website Full-Stack tentang kesehatan yang dibuat dengan laravel",
    tags: ["PHP", "Laravel", "Bootstrap", "mySQL"],
    github: "https://github.com/RGRafaa/KitaSehat",
    live: "",
    image: '/projects/KitaSehat.gif',
    featured: true,
  },
];

export const certificatesData = [
  {
    id: 1,
    title: 'HTML - Code For Beginners',
    issuer: 'Dicoding',
    date: 'Nov 2024',
    image: '/certificates/HTML.png', // taruh foto di public/certificates/
  },
  {
    id: 2,
    title: 'JavaScript - Fundamentals',
    issuer: 'Dicoding',
    date: 'Jan 2025',
    image: '/certificates/JS.png',
  },
  {
    id: 3,
    title: 'Python - Fundamentals',
    issuer: 'Dicoding',
    date: 'Mar 2026',
    image: '/certificates/Python.png',
  },
  {
    id: 4,
    title: 'AI Basics',
    issuer: 'Dicoding',
    date: 'Feb 2025',
    image: '/certificates/AI.png',
  },
  {
    id: 5,
    title: 'Machine Learning - Intermediate',
    issuer: 'Dicoding',
    date: 'May 2026',
    image: '/certificates/ML.png',
  },
];
