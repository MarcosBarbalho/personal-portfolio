/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Node Modules
import { useSyncExternalStore } from 'react';
import MarqueeImport from 'react-fast-marquee';

// Components
import { SectionHeader } from '@/components/SectionHeader';
import { ExpCard } from '@/components/ExpCard';
import { ToolCard } from '@/components/ToolCard';

// Constants
import { education, experience, tools } from '@/constants';

// react-fast-marquee ships only CommonJS; Vite's dev pre-bundling hands back
// the module object ({ default: Marquee }) while the production build unwraps it.
const Marquee =
  (MarqueeImport as unknown as { default?: typeof MarqueeImport }).default ??
  MarqueeImport;

const reducedMotionQuery = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
);

const subscribeReducedMotion = (onChange: () => void) => {
  reducedMotionQuery.addEventListener('change', onChange);
  return () => reducedMotionQuery.removeEventListener('change', onChange);
};

export const Resume = () => {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => reducedMotionQuery.matches,
  );

  return (
    <section
      className='mt-30 scroll-mt-10'
      id='resume'
    >
      <SectionHeader
        subtitle='Resume'
        title='Education and pratical experience.'
      />

      <p className='mt-4 text-neutral-300'>
        I hold a Bachelor’s degree in Information Systems, which provided me
        with a strong foundation in software development, systems analysis,
        databases, and software engineering principles. This academic background
        supported my transition into full-stack development and strengthened my
        ability to design scalable and maintainable solutions.
      </p>

      <div className='grid gap-x-10 my-16 md:grid-cols-2'>
        <div className='mb-16 md:mb-0'>
          <h2 className='text-3xl font-semibold mb-8'>Education</h2>

          <div className='space-y-8 border-l border-neutral-700 pl-6'>
            {education.map((item, i) => (
              <ExpCard
                key={i}
                item={item}
                institutePrefix='Course by'
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className='text-3xl font-semibold mb-8'>Work Experience</h2>

          <div className='space-y-8 border-l border-border pl-6'>
            {experience.map((item, i) => (
              <ExpCard
                key={i}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>

      <div className='my-16'>
        <h2 className='text-3xl font-semibold mb-8 capitalize'>
          My favorite tools
        </h2>

        <Marquee
          autoFill
          pauseOnHover
          play={!prefersReducedMotion}
          speed={50}
          gradient
          gradientColor='var(--background)'
          gradientWidth='12%'
        >
          {tools.map((tool) => (
            <div
              key={tool.label}
              className='mr-5'
            >
              <ToolCard tool={tool} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};
