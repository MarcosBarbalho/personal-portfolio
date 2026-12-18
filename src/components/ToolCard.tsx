/**
 * @copyright 2026 Marcos Barbalho
 * @license Apache-2.0
 */

// Types
import type { ToolsType } from '@/types';

export const ToolCard = ({ tool }: { tool: ToolsType }) => {
  return (
    <div className='border border-neutral-700 rounded-md flex justify-center items-center flex-col py-4'>
      <img
        src={tool.imgSrc}
        alt={tool.label}
        width='50px'
      />

      <p className='font-bold mt-2'>{tool.label}</p>
    </div>
  );
};
