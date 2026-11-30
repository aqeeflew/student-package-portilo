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
  name: "Aqeef",
  fullName: "Muhammad Aqeef bin Azhar",
  roles: ["SOC Analyst Intern", "Cybersecurity Student", "Web Developer"],
  tagline:
    "CompTIA Security+ certified Computer Science student at UiTM. I monitor, detect and respond to threats as a SOC intern, and I build fast portfolio websites on the side.",
  location: "Shah Alam, Selangor",
  photo: "/profile.webp",
  cvUrl: "/Aqeef-Resume.pdf",
  status: "Open to cybersecurity roles",

  siteUrl: "https://portilo-student-aqeef.vercel.app",

  theme: { preset: "clarity" as "glass" | "clarity", accent: "#1f4fff", accent2: "#1f4fff" },

  // ---------- ABOUT ----------
  about: [
    "I'm a final-year Computer Science (Netcentric Computing) student at UiTM Shah Alam and a Security Operations Center intern at Sakra Edutech.",
    "Day to day I work with Wazuh SIEM, pfSense, Nginx and Proxmox VE: writing detection rules mapped to MITRE ATT&CK, triaging alerts and keeping networks segmented. I'm looking for a role in security operations and infrastructure.",
  ],
  stats: [
    { value: "3.58", label: "CGPA at UiTM" },
    { value: "4", label: "Certifications" },
    { value: "3rd", label: "i-Hack Pitching 2026" },
  ],

  // ---------- SKILLS ----------
  skills: [
    { group: "Security operations", items: ["SIEM (Wazuh)", "Alert triage", "Log analysis", "Incident response", "MITRE ATT&CK", "Sysmon"] },
    { group: "Networks & systems", items: ["pfSense", "Nginx reverse proxy", "Network segmentation", "Linux", "Windows", "Proxmox VE", "Docker"] },
    { group: "Code & web", items: ["PowerShell", "C++", "JavaScript", "SQL", "Next.js", "Tailwind CSS", "Git"] },
  ],

  // ---------- 3 PROJEK ----------
  projects: [
    {
      title: "Cloudie: secure cloud storage",
      description:
        "My final year project. AES-encrypted cloud storage with an AI malware analyzer that scans every upload before it is stored. 3rd place at i-Hack 2026, showcased at NEXSEC 2026.",
      tags: ["AES", "AI", "Cloud", "FYP"],
      image: "/projects/cloudie.webp",
      live: "",
      code: "",
    },
    {
      title: "MySOC by MySecureSME",
      description:
        "Managed security operations for SMEs across ASEAN. At Sakra Edutech I deployed Wazuh 4.x behind MySOC, wrote MITRE ATT&CK-mapped rules for brute force, failed logons and PowerShell abuse, and automated agent rollout.",
      tags: ["Wazuh", "Sysmon", "PowerShell"],
      image: "/projects/mysecuresme.webp",
      live: "",
      code: "",
    },
    {
      title: "Personal portfolio",
      description:
        "My main portfolio site, built with Next.js and Tailwind CSS as a fully static site. Interactive terminal, scroll story and trophy cards.",
      tags: ["Next.js", "React", "Tailwind"],
      image: "/projects/portfolio.webp",
      live: "https://aqeef-portfolio.vercel.app",
      code: "https://github.com/aqeeflew/portfolio",
    },
  ],

  // ---------- CONTACT ----------
  email: "aqeef1303@gmail.com",
  whatsapp: "60104264417",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aqeefazhar" },
    { label: "GitHub", url: "https://github.com/aqeeflew" },
    { label: "Instagram", url: "" },
  ],

  showPortiloCredit: true,
};

export type Config = typeof config;
