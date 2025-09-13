import React from 'react';
import { cn } from '../utils/cn';

const Card = React.forwardRef(({ children, className, title, subtitle, icon: Icon, hover = true, variant = 'default', ...props }, ref) => {
  const variants = {
    default: 'bg-white border-neutral-200 shadow-sm',
    gradient: 'bg-gradient-to-br from-white to-neutral-50 border-neutral-200 shadow-lg',
    primary: 'bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200 shadow-lg',
    secondary: 'bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200 shadow-lg',
    accent: 'bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200 shadow-lg',
    purple: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-lg',
    pink: 'bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200 shadow-lg',
    indigo: 'bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200 shadow-lg'
  };

  return (
    <div
      ref={ref}
      className={cn(
        'card rounded-xl border transition-all duration-300',
        variants[variant],
        hover && 'hover:shadow-xl ',
        className
      )}
      {...props}
    >
      {(title || Icon) && (
        <div className="px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center space-x-3">
            {Icon && (
              <div className="flex-shrink-0 p-2 rounded-lg bg-primary-100">
                <Icon className="h-6 w-6 text-primary-600" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              {title && (
                <h3 className="text-lg font-bold text-neutral-900 truncate">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-neutral-600 mt-1 font-medium">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className={cn('p-6', (title || Icon) && 'pt-4')}>
        {children}
      </div>
    </div>
  );
});
Card.displayName = 'Card';

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('text-2xl font-semibold leading-none tracking-tight', className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-neutral-600 font-medium', className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-0', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
export default Card;