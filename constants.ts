
import { Project, Skill, Internship } from './types';

export const PROJECTS: Project[] = [
  {
    title: "AI Prototype",
    description: "An innovative AI-powered educational prototype designed to enhance performance and learning outcomes.",
    url: "https://eduperform-prototype.bubbleapps.io/version-test",
    category: "Web",
    tags: ["AI", "Education", "Bubble.io"]
  },
  {
    title: "Customer Review Dashboard",
    description: "A comprehensive dashboard for tracking and analyzing customer feedback and gadget reviews.",
    url: "https://smart-gadget-chi.vercel.app/",
    category: "Web",
    tags: ["React", "Dashboard", "UI/UX"]
  },
  {
    title: "OS Elevation: Windows Migration",
    description: "Orchestrated the technical migration of systems from Windows 7 to Windows 10 for enterprise efficiency.",
    url: "#",
    category: "IT Support",
    tags: ["Windows 10", "Migration", "IT Support"]
  },
  {
    title: "New User On-boarding (BCX)",
    description: "Streamlined the process for hardware setup and software configuration for new BCX employees.",
    url: "#",
    category: "IT Support",
    tags: ["Process Management", "Onboarding", "SysAdmin"]
  },
  {
    title: "AI for the Newbies",
    description: "An educational platform designed to introduce beginners to AI concepts.",
    url: "https://ai-for-the-newbies.vercel.app/",
    category: "Web",
    tags: ["React", "AI", "Education"]
  },
  {
    title: "Power Hub Review",
    description: "Comprehensive review dashboard for power and utility systems.",
    url: "https://power-hub-review.vercel.app/",
    category: "Web",
    tags: ["Dashboard", "UI/UX"]
  }
];

export const SKILLS: Skill[] = [
  { name: "Windows 10/11", icon: "🪟", category: "Technical" },
  { name: "PC/Laptop Troubleshooting", icon: "💻", category: "Technical" },
  { name: "Microsoft Office 365", icon: "📊", category: "Technical" },
  { name: "Ticket Logging & Tracking", icon: "🎫", category: "Technical" },
  { name: "Basic SysAdmin", icon: "🛡️", category: "Technical" },
  { name: "WI-FI Configuration", icon: "🌐", category: "Technical" },
  { name: "Strong Communication", icon: "🗣️", category: "Soft" },
  { name: "Professional Etiquette", icon: "👔", category: "Soft" },
  { name: "Telephone Etiquette", icon: "📞", category: "Soft" },
  { name: "Team Oriented", icon: "🤝", category: "Soft" }
];

export const INTERNSHIPS: Internship[] = [
  { company: "Netcampus – BCX", role: "Junior Desktop Support Engineer (Intern)", period: "2019 - 2020" },
  { company: "Mzansi Online Libraries", role: "Junior Assistant Librarian (Intern)", period: "2018 - 2019" }
];

export const CONTACT_INFO = {
  email: "kgomotsoxaba8@gmail.com",
  linkedIn: "https://www.linkedin.com/public-profile/settings?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_self_edit_contact-info%3B%2F9rtc6imSRKu0aWT%2BMn0Hw%3D%3D",
  github: "https://github.com/kgomotsox95",
  phone: ["0730861587", "0825133315"]
};
