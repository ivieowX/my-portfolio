// src/constants/data.jsx
import {
  Github,
  Mail,
  Facebook,
  Instagram,
  Code2,
  Database,
  Server,
  Terminal,
  Cpu,
  Globe,
} from "lucide-react";

export const projects = [
  {
    title: "STAFY Landing Page",
    desc: {
      en: "Redesigned corporate website for STAFY, focusing on modern UI and responsive layout.",
      th: "เว็บบริษัท STAFY รูปแบบ Landing Page ดีไซน์ใหม่จากของเดิม เน้นความทันสมัยและรองรับทุกหน้าจอ",
    },
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://www.stafy.co.th/",
    // หมายเหตุ: เปลี่ยน src ด้านล่างเป็นรูปไฟล์จริงของคุณ เช่น "/images/stafy.jpg"
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800&h=500",
  },
  {
    title: "ACN Risk Assessment",
    desc: {
      en: "Web application for assessing Advanced Colorectal Neoplasm risk for Pattani Hospital.",
      th: "เว็บแอปประเมินความเสี่ยง ACN (ความผิดปกติของลำไส้ใหญ่) สำหรับโรงพยาบาลปัตตานี",
    },
    tags: ["React", "Vite", "Tailwind", "PHP API", "MySQL"],
    link: "https://pattanihos.moph.go.th/acn_risk/",
    // หมายเหตุ: เปลี่ยน src ด้านล่างเป็นรูปไฟล์จริงของคุณ เช่น "/images/acn-risk.jpg"
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800&h=500",
  },
];

export const socials = [
  {
    name: "GitHub",
    icon: <Github size={20} />,
    link: "https://github.com/ivieowX",
    color: "hover:text-white",
  },
  {
    name: "Discord",
    icon: <span className="font-bold text-xs">Dc</span>,
    link: "https://discord.com/users/ireginforger",
    color: "hover:text-[#5865F2]",
  },
  {
    name: "Facebook",
    icon: <Facebook size={20} />,
    link: "https://www.facebook.com/Jkphngz",
    color: "hover:text-[#1877F2]",
  },
  {
    name: "Instagram",
    icon: <Instagram size={20} />,
    link: "https://www.instagram.com/jkphngz._.qj",
    color: "hover:text-[#E4405F]",
  },
  {
    name: "Email",
    icon: <Mail size={20} />,
    link: "mailto:jantarupan@gmail.com",
    color: "hover:text-purple-400",
  },
];

export const skills = [
  { name: "React", icon: <Code2 size={16} />, category: "Frontend" },
  // เพิ่ม React Native ตามประสบการณ์ของผู้ใช้
  { name: "React Native", icon: <Code2 size={16} />, category: "Mobile" },
  { name: "Node.js", icon: <Server size={16} />, category: "Backend" },
  { name: "PHP", icon: <Terminal size={16} />, category: "Backend" },
  { name: "MySQL", icon: <Database size={16} />, category: "Database" },
  { name: "Firebase", icon: <Globe size={16} />, category: "Cloud" },
  { name: "HTML/CSS", icon: <Cpu size={16} />, category: "Core" },
];

// Experience timeline data
export const experiences = [
  {
    year: "2025 - Present",
    role: { en: "Freelance Full Stack Developer", th: "ฟรีแลนซ์ Full Stack Developer" },
    company: "Self-employed",
    desc: { en: "Developing web applications for clients and hospitals.", th: "รับทำเว็บแอปพลิเคชันให้กับลูกค้าและโรงพยาบาล" }
  },
  {
    year: "2025",
    role: { en: "Web Developer (Freelance)", th: "นักพัฒนาเว็บ (Freelance)" },
    company: "Pattani Hospital",
    desc: { en: "Built ACN Risk Assessment web application using React & PHP.", th: "รับทำเว็บแอปประเมินความเสี่ยง ACN ด้วย React และ PHP" }
  },
  {
    year: "2024",
    role: { en: "Programmer Internship", th: "ฝึกงานโปรแกรมเมอร์" },
    company: "STAFY Co., Ltd.",
    desc: { en: "Redesigned company landing page with modern UI and responsive layout.", th: "ออกแบบเว็บบริษัทรูปแบบ Landing Page ใหม่ เน้นความทันสมัยและ Responsive" }
  }
];

// Services data
export const services = [
  { name: { en: "Web Development", th: "รับทำเว็บไซต์" }, icon: <Globe size={16} /> },
  { name: { en: "Landing Pages", th: "ออกแบบ Landing Page" }, icon: <Cpu size={16} /> },
  { name: { en: "System Maintenance", th: "ดูแลรักษาระบบ" }, icon: <Server size={16} /> }
];

// Learning data
export const learning = [
  { name: "TypeScript", icon: <Code2 size={16} /> },
  { name: "Next.js", icon: <Globe size={16} /> },
  { name: "Docker", icon: <Server size={16} /> }
];
