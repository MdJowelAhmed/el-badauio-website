import { NavItem, SocialLink, FooterSection } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Acceuil", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const socialLinks: SocialLink[] = [
  { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { name: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
];

export const footerSections: FooterSection[] = [
  {
    title: "Pages",
    links: [
      { label: "Accueil", href: "/" },
      { label: "Estimate your project", href: "/estimate-work" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      // { label: "Location", href: "/location" },
    ],
  },
  // {
  //   title: "Services",
  //   links: [
  //     { label: "Web Development", href: "/services/web-development" },
  //     { label: "Mobile Apps", href: "/services/mobile-apps" },
  //     { label: "UI/UX Design", href: "/services/design" },
  //     { label: "Consulting", href: "/services/consulting" },
  //   ],
  // },
  {
    title: "Contact",
    links: [
      { label: "", href: "" },
      { label: "enrservices78@gmail.com", href: "" },
      { label: "+33 01 30 95 75 74", href: "" },
    ],
  },
];
