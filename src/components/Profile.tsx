/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Components
import { Button } from '@/components/ui/button';

// Constants
import { socialLinks } from '@/constants';

export const Profile = () => {
  return (
    <aside className='max-w-3xl border m-6 border-neutral-600 bg-neutral-900 text-white p-6 rounded-lg lg:sticky lg:left-0 lg:top-6 lg:w-96'>
      <div className='flex flex-col gap-4'>
        <div className='flex items-center justify-between gap-x-10'>
          <h1 className='text-3xl font-bold'>Marcos Barbalho</h1>
          <p className='text-sm'>Web Developer</p>
        </div>

        <img
          src='/avatar.jpg'
          alt='Marcos Barbalho'
          className='lg:w-96 rounded-2xl object-cover'
        />

        <div className='mt-6'>
          <p className='text-sm text-neutral-300'>Specialization</p>
          <p className='text-lg capitalize'>Fullstack Development</p>
        </div>

        <div>
          <p className='text-sm text-neutral-300'>Based in:</p>
          <p className='text-lg capitalize'>
            Belo Horizonte, Minas Gerais, Brazil
          </p>
        </div>

        <div className='flex gap-3 text-neutral-500'>
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.label}
                href={social.link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={social.label}
                className='hover:text-primary border-2 border-neutral-500 p-2 rounded-full hover:border-primary transition duration-200'
              >
                <Icon className='size-4' />
              </a>
            );
          })}
        </div>

        <Button
          asChild
          className='mt-2'
          size='lg'
        >
          <a href='#contact'>Let's Work Together!</a>
        </Button>
      </div>
    </aside>
  );
};
