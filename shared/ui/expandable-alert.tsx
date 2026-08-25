'use client';

import { ChevronDown, ChevronRight, TriangleAlert } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/shared/lib/cn';
import { Alert, AlertDescription, AlertTitle } from './alert';

interface ExpandableAlertProps {
  variant?: 'default' | 'destructive' | 'warning' | 'success' | 'info';
  title: string;
  conciseMessage: string;
  fullMessage?: string;
  className?: string;
}

export function ExpandableAlert({
  variant = 'default',
  title,
  conciseMessage,
  fullMessage,
  className,
}: ExpandableAlertProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const variantStyles = {
    default: 'bg-card text-card-foreground border-border',
    destructive: 'border-destructive/20 bg-destructive/5 text-destructive',
    warning: 'border-warning/20 bg-warning/5 text-warning',
    success: 'border-success/20 bg-success/5 text-success',
    info: 'border-info/20 bg-info/5 text-info',
  };

  return (
    <div className={cn('relative flex items-start gap-3 rounded-lg border px-4 py-3 text-sm', variantStyles[variant], className)} role="alert">
      <TriangleAlert className="size-4 mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="font-medium tracking-tight">{title}</p>
        <p className="mt-1 text-muted-foreground/80">{conciseMessage}</p>
        {isExpanded && fullMessage && (
          <p className="mt-2 text-xs text-muted-foreground whitespace-pre-wrap">{fullMessage}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap shrink-0"
      >
        {isExpanded ? 'Yashirish' : 'Batafsil'}
        {isExpanded ? (
          <ChevronDown className="size-4" />
        ) : (
          <ChevronRight className="size-4" />
        )}
      </button>
    </div>
  );
}
