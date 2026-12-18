/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Types
import type { ProjectType } from '@/types';

export const ProjectCard = ({
  imgSrc,
  tags,
  title,
  projectLink,
}: ProjectType) => {
  return (
    <a
      href={projectLink}
      target='_blank'
      rel='noopener noreferrer'
      className='group relative block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
    >
      <figure className='overflow-hidden rounded-md'>
        <img
          src={imgSrc}
          alt={title}
          className='rounded-md transition duration-500 group-hover:scale-115 w-full'
        />
      </figure>

      <div className='absolute bottom-0 p-2 flex gap-2'>
        {tags.map((tag) => (
          <span
            key={tag}
            className='bg-accent group-hover:bg-primary group-hover:text-black py-1 px-2 rounded-sm text-sm transition-colors'
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
};
