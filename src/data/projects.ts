import type { ProjectItem } from '../types';
import clarityRestaurantImg from '../assets/images/clarity_restaurant_ui_1796821028294.jpg';
import apexLogisticsImg from '../assets/images/apex_logistics_showcase_1796821029524.jpg';
import luxeauraStoreImg from '../assets/images/luxeaura_storefront_showcase_1796821029342.jpg';
import kaelenVanceImg from '../assets/images/kaelen_vance_architecture_1796821029497.jpg';
import horizonAcademyImg from '../assets/images/horizon_academy_portal_1796821029945.jpg';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Portfolio',
    shortDescription:
      'My personal developer portfolio (Clarity / Darex) built to present my work, technical skills, and direct contact workflow with clean responsive design and Web3Forms email integration.',
    fullDescription:
      'Designed and engineered as a dedicated personal web presence for Fatiu Faruk Olorundare. Built with React, TypeScript, Tailwind CSS, and Vite, deployed on Vercel with progressive web app support and an integrated Web3Forms contact pipeline.',
    image: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Vercel'],
    client: 'Personal Project',
    year: '2026',
    liveUrl: 'https://claritydarex.vercel.app/',
    results: [
      'Responsive single-page editorial layout engineered for mobile and desktop viewports',
      'Direct email inquiry pipeline powered by Web3Forms without third-party backend dependencies',
      'Configured for fast static edge deployment on Vercel with PWA offline support',
    ],
  },
  {
    id: 'clarity-restaurant',
    title: 'Clarity Restaurant',
    category: 'Web Apps',
    shortDescription:
      'A modern restaurant website featuring structured menu browsing, visual dish showcases, and a streamlined table reservation flow.',
    fullDescription:
      'Clarity Restaurant is a responsive hospitality web project focused on clean menu readability, structured dining sections, and intuitive mobile-friendly table booking and customer inquiry interactions.',
    image: clarityRestaurantImg,
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'UI Design'],
    client: 'Web Concept',
    year: '2025',
    liveUrl: 'https://claritydarex.vercel.app/',
    results: [
      'Structured dining menu presentation optimized for fast scanning on mobile screens',
      'Clear typography and balanced layout hierarchy across desktop and tablet breakpoints',
      'Accessible navigation and interactive reservation inquiry workflow',
    ],
  },
  {
    id: 'apex-logistics',
    title: 'Apex Global Freight & Tracking Architecture',
    category: 'Corporate',
    shortDescription:
      'A corporate logistics web concept featuring shipment tracking views, quotation estimators, and structured service directories.',
    fullDescription:
      'Built as a corporate web interface concept showcasing interactive freight quotation calculators, shipment status views, facility directories, and responsive layout structure.',
    image: apexLogisticsImg,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    client: 'Web Concept',
    year: '2025',
    liveUrl: 'https://apex-logistics-preview.darex.internal',
    results: [
      'Interactive shipment cost estimator and structured quote workflow',
      'Responsive layout tested across mobile phones, tablets, and desktops',
      'Clean component architecture with fast initial page render',
    ],
  },
  {
    id: 'luxeaura-store',
    title: 'LuxeAura Modern E-commerce Storefront',
    category: 'E-commerce',
    shortDescription:
      'A digital storefront prototype featuring client-side product filtering, variant selectors, and a structured bag workflow.',
    fullDescription:
      'An apparel and lifestyle digital store concept demonstrating client-side catalog filtering, interactive size and color selectors, slide-over shopping bag state, and clean checkout layout.',
    image: luxeauraStoreImg,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    client: 'Web Concept',
    year: '2024',
    liveUrl: 'https://luxeaura-store-preview.darex.internal',
    results: [
      'Client-side catalog filtering and instant category switching',
      'Structured product detail and shopping bag drawer interactions',
      'Responsive grid layout adapting cleanly from mobile to desktop',
    ],
  },
  {
    id: 'kaelen-vance',
    title: 'Kaelen Vance Architectural Monograph',
    category: 'Portfolio',
    shortDescription:
      'An editorial architectural showcase emphasizing structured grids, strong typography, and spatial photography.',
    fullDescription:
      'A minimalist editorial showcase highlighting architectural projects with clean photographic framing, typographic contrast, and responsive gallery layouts.',
    image: kaelenVanceImg,
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Responsive Grids'],
    client: 'Web Concept',
    year: '2024',
    liveUrl: 'https://kaelen-vance-preview.darex.internal',
    results: [
      'High-contrast editorial typography with generous whitespace',
      'Lazy-loaded gallery photography across responsive breakpoints',
      'Semantic HTML structure and keyboard-friendly navigation',
    ],
  },
  {
    id: 'horizon-academy',
    title: 'Horizon Academy Educational Portal System',
    category: 'Portals',
    shortDescription:
      'An academic portal interface for course directories, schedules, and student admissions inquiries.',
    fullDescription:
      'An accessible educational portal layout designed for students and applicants, featuring structured course catalogues, schedules, and validated admissions inquiry forms.',
    image: horizonAcademyImg,
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Form Validation'],
    client: 'Web Concept',
    year: '2024',
    liveUrl: 'https://horizon-academy-preview.darex.internal',
    results: [
      'Searchable course directory and department organization',
      'Validated admissions inquiry forms with clear user feedback',
      'High-contrast accessible interface across interactive elements',
    ],
  },
];
