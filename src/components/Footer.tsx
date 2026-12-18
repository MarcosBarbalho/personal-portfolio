/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Assets
import { ArrowUp } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className='mt-20 flex flex-col-reverse gap-4 border-t border-neutral-600 pt-6 text-sm text-neutral-400 sm:flex-row sm:items-center sm:justify-between'>
      <p>© {new Date().getFullYear()} Marcos Barbalho. All rights reserved.</p>

      <a
        href='#hero'
        className='flex items-center gap-2 hover:text-primary transition-colors duration-200'
      >
        Back to top
        <ArrowUp className='size-4' />
      </a>
    </footer>
  );
};
