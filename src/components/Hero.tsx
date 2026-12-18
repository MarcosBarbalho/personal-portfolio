/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Components
import { Button } from '@/components/ui/button';

// Assets
import { SparkleIcon } from 'lucide-react';

export const Hero = () => {
  return (
    <section
      className='pt-20'
      id='hero'
    >
      <p className='flex items-center justify-center py-1 gap-2 border border-neutral-600 rounded-sm w-32'>
        <SparkleIcon size={15} /> <span>Introduction</span>
      </p>

      <h1 className='text-4xl md:text-5xl lg:text-6xl font-semibold capitalize mt-2 max-w-3xl md:leading-16'>
        I'm <span className='text-primary'>Marcos</span>, fullstack developer
        with almost a decade of experience.
      </h1>

      <div className='mt-5 flex gap-2'>
        <Button asChild>
          <a href='#projects'>My projects</a>
        </Button>

        <Button variant='outline'>Download CV</Button>
      </div>
    </section>
  );
};
