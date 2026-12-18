/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Types
import type { ServiceType } from "@/types";

export const ServiceCard = ({ service }: { service: ServiceType }) => {
  return (
    <div className='flex h-full items-start justify-between gap-4 rounded-2xl border border-neutral-700 p-8 hover:bg-zinc-900 transition-all duration-300 hover:border-primary relative'>
      <div>
        <h3 className='text-lg font-medium text-white mb-1'>{service.title}</h3>

        <p className='text-neutral-300'>{service.desc}</p>
      </div>

      <div className='shrink-0'>{service.icon}</div>
    </div>
  );
};
