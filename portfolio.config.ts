/*
 * ============================================================
 *  PORTILO · Template Pakej Student
 *
 *  Edit FAIL NI JE untuk setiap client. Seluruh site ikut.
 *
 *  1. Tukar semua info di bawah.
 *  2. Letak gambar client dalam public/ (cth public/photo.jpg)
 *     dan set `photo: "/photo.jpg"`.
 *  3. Letak CV dalam public/ (cth public/cv.pdf) dan set `cvUrl`.
 *  4. Gambar projek (pilihan) dalam public/projects/.
 *
 *  Medan yang dibiarkan kosong ("") akan disorok automatik.
 * ============================================================
 */

export const config = {
  // ---------- ASAS ----------
  name: "Aisyah", // nama pendek (logo nav, "Hi, I'm ...")
  fullName: "Nur Aisyah binti Rahman",
  // Tajuk yang bertaip & bertukar dalam hero (1 pun boleh)
  roles: ["Software Engineering Student", "Frontend Developer", "UI/UX Enthusiast"],
  tagline:
    "Final-year Software Engineering student who loves turning ideas into clean, fast and friendly web apps. Currently looking for an internship in web or mobile development.",
  location: "Johor Bahru, Johor",
  photo: "/photo.svg", // "" = tunjuk huruf awal nama
  cvUrl: "/cv.pdf", // "" = sorok butang Download CV
  status: "Open for internship · Mar 2027", // "" = sorok badge hijau

  // URL site sebenar (untuk preview link WhatsApp/LinkedIn)
  siteUrl: "https://portilo-student-demo.vercel.app",

  // Tema:
  //  preset "glass"   = gelap, kaca, gradient (default Portilo)
  //  preset "clarity" = cerah, bersih, tegas (sesuai IT/engineering/korporat)
  // accent / accent2 = warna utama (hex). Cadangan clarity: "#1f4fff" & "#1f4fff".
  theme: { preset: "glass" as "glass" | "clarity", accent: "#34d399", accent2: "#22d3ee" },

  // ---------- ABOUT ----------
  about: [
    "Hi! I'm Aisyah, a final-year Bachelor of Software Engineering student at Universiti Teknologi Malaysia (UTM).",
    "I enjoy building things people actually use — from a campus food-ordering app to a dashboard for my faculty's club. I care about clean code, good design and shipping on time.",
  ],
  // 3 nombor ringkas (CGPA, projek, dll). [] = sorok
  stats: [
    { value: "3.72", label: "CGPA" },
    { value: "8+", label: "Projects built" },
    { value: "2", label: "Hackathons" },
  ],

  // ---------- SKILLS ----------
  skills: [
    { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "SQL"] },
    { group: "Frameworks & Tools", items: ["React", "Next.js", "Tailwind CSS", "Flutter", "Firebase", "Git"] },
    { group: "Soft Skills", items: ["Teamwork", "Public speaking", "Problem solving", "Leadership"] },
  ],

  // ---------- 3 PROJEK ----------
  // image: "/projects/nama.jpg" (pilihan). live / code: link (pilihan)
  projects: [
    {
      title: "MakanUTM — Campus Food Ordering",
      description:
        "A mobile-first web app for students to pre-order from campus cafés and skip the queue. Real-time order status with Firebase.",
      tags: ["React", "Firebase", "PWA"],
      image: "/projects/project-1.svg",
      live: "https://example.com",
      code: "https://github.com",
    },
    {
      title: "ClubHub Dashboard",
      description:
        "An admin dashboard for my faculty club to manage members, events and attendance using QR codes. Used by 300+ students.",
      tags: ["Next.js", "Tailwind", "Supabase"],
      image: "/projects/project-2.svg",
      live: "",
      code: "https://github.com",
    },
    {
      title: "StudyBuddy — FYP",
      description:
        "Final Year Project: a Flutter app that matches students into study groups by course and timetable, with chat and reminders.",
      tags: ["Flutter", "Dart", "FYP"],
      image: "/projects/project-3.svg",
      live: "",
      code: "",
    },
  ],

  // ---------- CONTACT ----------
  email: "aisyah.rahman@example.com",
  // Nombor WhatsApp format antarabangsa tanpa + (cth "60123456789"). "" = sorok
  whatsapp: "",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com" },
    { label: "GitHub", url: "https://github.com" },
    { label: "Instagram", url: "" },
  ],

  // Kredit kecil kat footer (boleh set false kalau client minta buang)
  showPortiloCredit: true,
};

export type Config = typeof config;
