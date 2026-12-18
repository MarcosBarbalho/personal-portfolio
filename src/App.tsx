/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Components
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { Projects } from '@/components/Projects';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Resume } from '@/components/Resume';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export const App = () => {
  return (
    <main className='flex flex-col min-w-0 container mx-auto p-10 max-w-4xl lg:pr-32 lg:pl-0 lg:max-w-6xl'>
      <Hero />
      <Stats />
      <Projects />
      <About />
      <Services />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
};
