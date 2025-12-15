import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DeepDiveProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'bordered';
}

export function DeepDive({ 
  title, 
  description, 
  children, 
  className,
  variant = 'default' 
}: DeepDiveProps) {
  return (
    <div
      className={cn(
        'rounded-lg p-8 transition-all duration-300',
        variant === 'default' && 'bg-[#FDFBF7]',
        variant === 'elevated' && 'bg-gradient-to-b from-[#FDFBF7] to-[#F7F3ED] shadow-md',
        variant === 'bordered' && 'bg-[#FDFBF7] border border-[#E8E5DF]',
        className
      )}
    >
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-[#2D2A26] mb-2">{title}</h2>
        {description && (
          <p className="text-[#767676] text-lg">{description}</p>
        )}
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}
