/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Node Modules
import { CreditCard, Globe, MessageSquare, Plane } from 'lucide-react';

// Components
import { SectionHeader } from '@/components/SectionHeader';
import { Button } from '@/components/ui/button';

const highlights = [
  {
    icon: MessageSquare,
    title: 'Messaging automation',
    desc: 'Automated WhatsApp workflows and chatbot-based customer service, improving engagement at scale.',
  },
  {
    icon: CreditCard,
    title: 'Online sales & transactions',
    desc: 'Built and maintained sales processing systems with a focus on security and data protection.',
  },
  {
    icon: Plane,
    title: 'Airline integrations',
    desc: 'Integrated international airlines through external APIs for booking and ticketing flows.',
  },
  {
    icon: Globe,
    title: 'Global teams',
    desc: 'Collaborated with multinational, multidisciplinary teams, delivering reliably across time zones.',
  },
];

export const About = () => {
  return (
    <section
      className='mt-30 scroll-mt-10'
      id='about'
    >
      <SectionHeader
        subtitle='About'
        title='Building scalable, clean, and user-focused web applications.'
      />

      <p className='mt-4 text-neutral-300'>
        I’m a Full Stack Developer with 8+ years of experience. I specialize in
        scalable backend systems, APIs, and event-driven architectures, and I
        bring frontend experience with React and Vue to deliver complete
        products.
      </p>

      <p className='mt-2 text-neutral-300'>
        As the primary developer on several projects, I’ve owned the work end to
        end, from design to deployment, always with a strong focus on automated
        testing, performance, and clean architecture.
      </p>

      <ul className='mt-8 grid gap-6 sm:grid-cols-2'>
        {highlights.map(({ icon: Icon, title, desc }) => (
          <li
            key={title}
            className='flex gap-4'
          >
            <span className='flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-700 text-primary'>
              <Icon className='size-5' />
            </span>

            <div>
              <h3 className='font-semibold'>{title}</h3>
              <p className='text-sm text-neutral-400'>{desc}</p>
            </div>
          </li>
        ))}
      </ul>

      <Button
        asChild
        className='mt-8'
      >
        <a href='#contact'>Contact Me</a>
      </Button>
    </section>
  );
};
