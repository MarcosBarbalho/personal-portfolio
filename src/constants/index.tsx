/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ServiceType,
  StatsType,
  TestimonialsType,
  ToolsType,
} from '@/types';

/**
 * Assets
 */
import {
  Blocks,
  Briefcase,
  CreditCard,
  FileText,
  FlaskConical,
  Home,
  Mail,
  MonitorCog,
  MousePointer2,
  Settings,
  User,
  Workflow,
} from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  {
    label: 'Projects',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'About', link: '#about', icon: User },
  {
    label: 'Services',
    link: '#services',
    icon: Settings,
  },
  { label: 'Resume', link: '#resume', icon: FileText },
  { label: 'Contact', link: '#contact', icon: Mail },
];

// Shown as a mailto button in the Contact section; leave empty to hide it.
const contactEmail = 'worktogether@marcosbarbalho.com';

const socialLinks: LinksType[] = [
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/marcos-barbalho-moreira-00/',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    link: 'https://github.com/MarcosBarbalho/',
  },
];

const projectsData: ProjectType[] = [
  {
    imgSrc: '/images/yggdrasil.jpg',
    title: 'Docker Proxy',
    tags: ['Development', 'Docker'],
    projectLink: 'https://github.com/MarcosBarbalho/yggdrasil',
  },
  {
    imgSrc: '/images/stock-tracker.jpg',
    title: 'Stock Tracker',
    tags: ['Development', 'API'],
    projectLink: 'https://github.com/MarcosBarbalho/stock-tracker',
  },
  {
    imgSrc: '/images/travel-manager.jpg',
    title: 'Travel Manager',
    tags: ['Development', 'API'],
    projectLink: 'https://github.com/MarcosBarbalho/travel-manager',
  },
  {
    imgSrc: '/images/personal-portfolio.jpg',
    title: 'Personal Portfolio',
    tags: ['Development', 'Website'],
    projectLink: 'https://github.com/MarcosBarbalho/personal-portfolio',
  },
];

const education: ExperienceType[] = [
  {
    year: '2025',
    title: 'Bachelor of Information Systems',
    institute: 'Pontifical Catholic University of Minas Gerais',
    desc: 'Focused on development and web application architecture.',
  },
  {
    year: '2026',
    title: 'PHP Experience Bootcamp',
    institute: 'DIO / Online Course',
    desc: 'Specialized in PHP, Laravel, and API development for modern web applications.',
  },
  {
    year: '2026',
    title: 'TypeScript Fullstack Developer Course',
    institute: 'DIO / Online Course',
    desc: 'Worked with TypeScript, React, and Node.js to build robust full-stack applications.',
  },
];

const experience: ExperienceType[] = [
  {
    year: '2018 – 2020',
    title: 'Backend Developer Intern',
    institute: 'Akmos',
    desc: 'Assisted in building and maintaining backend services and APIs, focusing on clean code, testing, and scalable system design.',
  },
  {
    year: '2021 – 2022',
    title: 'Frontend Developer',
    institute: 'Transpes',
    desc: 'Built and maintained responsive web applications using modern JavaScript frameworks, focusing on performance, usability, and clean UI implementation.',
  },
  {
    year: '2022 – 2024',
    title: 'Backend Developer',
    institute: 'GPM',
    desc: 'Developed and maintained secure and scalable backend systems for financial applications, focusing on data integrity, transaction processing, and regulatory compliance.',
  },
  {
    year: '2025 – 2026',
    title: 'Backend Developer',
    institute: 'Onfly',
    desc: 'Built and maintained scalable backend systems for international corporate travel platforms, focusing on booking workflows, integrations with global providers, and reliable transaction processing.',
  },
];

const tools: ToolsType[] = [
  // Backend
  {
    label: 'PHP',
    imgSrc: '/images/tools/php.svg',
  },
  {
    label: 'Laravel',
    imgSrc: '/images/tools/laravel.svg',
  },
  {
    label: 'Python',
    imgSrc: '/images/tools/python.svg',
  },
  {
    label: 'Django',
    imgSrc: '/images/tools/django.svg',
  },
  {
    label: 'FastAPI',
    imgSrc: '/images/tools/fastapi.svg',
  },
  {
    label: 'Java',
    imgSrc: '/images/tools/java.svg',
  },
  {
    label: 'Spring',
    imgSrc: '/images/tools/spring.svg',
  },
  {
    label: 'Node.js',
    imgSrc: '/images/tools/nodejs.svg',
  },
  // Frontend
  {
    label: 'JavaScript',
    imgSrc: '/images/tools/javascript.svg',
  },
  {
    label: 'Typescript',
    imgSrc: '/images/tools/typescript.svg',
  },
  {
    label: 'React',
    imgSrc: '/images/tools/react.svg',
  },
  {
    label: 'Vue',
    imgSrc: '/images/tools/vue.svg',
  },
  {
    label: 'Angular',
    imgSrc: '/images/tools/angular.svg',
  },
  // Databases & Infra
  {
    label: 'MySQL',
    imgSrc: '/images/tools/mysql.svg',
  },
  {
    label: 'Postgres',
    imgSrc: '/images/tools/postgresql.svg',
  },
  {
    label: 'Docker',
    imgSrc: '/images/tools/docker.svg',
  },
];

const services: ServiceType[] = [
  {
    title: 'API Development',
    desc: 'Designing and building REST APIs with Laravel and Node.js, with stable contracts, clear documentation, and containerized environments that run the same everywhere.',
    icon: <MonitorCog className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Integrations',
    desc: 'Connecting platforms to third-party services such as airline booking and ticketing APIs, payment gateways, and messaging platforms, with reliable error handling and retries.',
    icon: <Blocks className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Event-Driven Architecture',
    desc: 'Building systems around queues and asynchronous processing, so workloads scale with traffic peaks and failures stay isolated instead of cascading.',
    icon: <Workflow className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Payment & Transaction Processing',
    desc: 'Developing secure backends for financial and online sales operations, focused on data integrity, transaction consistency, and regulatory compliance.',
    icon: <CreditCard className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Automated Tests',
    desc: 'Writing unit, integration, and API tests that verify behavior automatically, catch regressions early, and make refactoring safe.',
    icon: <FlaskConical className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Interface Development',
    desc: 'Building responsive, accessible interfaces with React, Vue, and Angular that deliver smooth and engaging user experiences.',
    icon: <MousePointer2 className='h-6 w-6 text-green-400' />,
  },
];

const statsData: StatsType[] = [
  {
    number: '07+',
    label: 'Years Of Experience',
  },
  {
    number: '30+',
    label: 'APIs Built',
  },
  {
    number: '50+',
    label: 'Projects Done',
  },
];

const testimonials: TestimonialsType[] = [
  {
    name: 'Alex Tomato',
    role: 'Brand Manager at Instant Design',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Working with David was an absolute pleasure. His attention to detail, creative insights, and ability to translate complex ideas into stunning visuals truly set him apart. He consistently went above and beyond to ensure the project exceeded expectations.',
    link: '#',
  },
  {
    name: 'Sara Bloom',
    role: 'Founder at Bloom Agency',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: 'David brought my brand vision to life better than I could have imagined. He is not only professional and highly skilled but also incredibly responsive and collaborative. Every aspect of the project was handled with precision and creativity.',
    link: '#',
  },
  {
    name: 'John Park',
    role: 'CEO at PixelFlow',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'From UI/UX design to front-end implementation, David handled every detail flawlessly. His problem-solving skills, innovative approach, and dedication made the entire process smooth and enjoyable. I would highly recommend him for any design-driven project.',
    link: '#',
  },
];

export {
  contactEmail,
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  services,
  navLinks,
  statsData,
  testimonials,
};
