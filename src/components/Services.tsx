/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Components
import { SectionHeader } from '@/components/SectionHeader';
import { ServiceCard } from '@/components/ServiceCard';

// Constants
import { services } from '@/constants';

export const Services = () => {
  return (
    <section
      className='mt-30 scroll-mt-10'
      id='services'
    >
      <SectionHeader
        subtitle='Services'
        title='Delivering scalable applications with focus on performance and clean code.'
      />

      <div className='grid md:grid-cols-2 gap-10 mt-10'>
        {services.map((service) => (
          <div key={service.title}>
            <ServiceCard service={service} />
          </div>
        ))}
      </div>
    </section>
  );
};
