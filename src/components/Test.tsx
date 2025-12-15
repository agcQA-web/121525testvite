import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TestProps {
  children?: ReactNode;
  className?: string;
}

export function Test({ children, className }: TestProps) {
  return (
    <div className={cn(className)}>
      {children}
    </div>
  );
}
