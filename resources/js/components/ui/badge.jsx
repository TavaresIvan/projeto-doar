import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
    'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    {
        variants: {
            variant: {
                default:
                    'border-transparent bg-primary text-primary-foreground shadow hover:opacity-90',
                secondary:
                    'border-transparent bg-secondary text-secondary-foreground hover:opacity-80',
                destructive:
                    'border-transparent bg-destructive text-destructive-foreground shadow hover:opacity-90',
                outline: 'text-foreground border-border',
                warm: 'border-transparent bg-warm-accent text-warm-accent-foreground',
                success:
                    'border-transparent bg-status-success-bg text-status-success-text',
                warning:
                    'border-transparent bg-status-warning-bg text-status-warning-text',
                critical:
                    'border-transparent bg-status-critical-bg text-status-critical-text',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

function Badge({ className, variant, ...props }) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };
