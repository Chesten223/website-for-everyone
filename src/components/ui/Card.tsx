import { type HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'bordered';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', className = '', children, ...props }, ref) => {
    const variants = {
      default: 'rounded-lg p-6',
      elevated: 'rounded-lg p-6 shadow-lg',
      bordered: 'rounded-lg p-6 border',
    };
    
    return (
      <div
        ref={ref}
        className={`${variants[variant]} ${className}`}
        style={{ 
          backgroundColor: 'var(--color-bg)',
          borderColor: variant === 'bordered' ? 'var(--color-border)' : undefined,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className = '', children, ...props }, ref) => (
    <h3
      ref={ref}
      className={`text-lg font-semibold mb-2 ${className}`}
      style={{ color: 'var(--color-text)' }}
      {...props}
    >
      {children}
    </h3>
  )
);

CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className = '', children, ...props }, ref) => (
    <p
      ref={ref}
      className={`text-sm ${className}`}
      style={{ color: 'var(--color-text-muted)' }}
      {...props}
    >
      {children}
    </p>
  )
);

CardDescription.displayName = 'CardDescription';
