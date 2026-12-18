/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Constants
import { statsData } from '@/constants';

export const Stats = () => {
  return (
    <section className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-20'>
      {statsData.map((stats, i) => (
        <div
          key={i}
          className='border border-neutral-700 rounded-xl flex justify-center items-center flex-col py-6'
        >
          <p className='text-4xl capitalize font-bold lining-nums'>
            {stats.number}
          </p>

          <p className='text-neutral-300'>{stats.label}</p>
        </div>
      ))}
    </section>
  );
};
