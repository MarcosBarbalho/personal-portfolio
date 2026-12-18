/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Types
import type { ToolsType } from '@/types';

export const ToolCard = ({ tool }: { tool: ToolsType }) => {
  return (
    <div className='flex size-32 flex-col items-center justify-center gap-3 rounded-md border border-neutral-700 px-2'>
      <img
        src={tool.imgSrc}
        alt=''
        className='size-12 object-contain'
      />

      <p
        className='w-full truncate text-center font-bold'
        title={tool.label}
      >
        {tool.label}
      </p>
    </div>
  );
};
