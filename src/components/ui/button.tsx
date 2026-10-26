import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva('tb-button', { variants: {
  variant: { default:'tb-button-primary', primary:'tb-button-primary', outline:'tb-button-outline', ghost:'tb-button-ghost', secondary:'tb-button-outline', destructive:'tb-button-primary', link:'tb-button-ghost' },
  size: { default:'', sm:'tb-button-sm', lg:'tb-button-lg', icon:'tb-button-icon' },
}, defaultVariants: { variant:'default', size:'default' } });
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ asChild = false, variant, size, className, ...props }, ref) {
  const Component = asChild ? Slot : 'button';
  return <Component ref={ref} className={cn(buttonVariants({variant,size,className}))} {...props} />;
});