import { Slot } from '@radix-ui/react-slot';

const Button = ({ className, variant = 'primary', asChild = false, ...props }) => {
  const variantStyles = {
    primary: 'bg-light-primary text-light-on-primary hover:bg-primary/90',
    secondary: 'bg-light-secondary-strong text-light-on-secondary-strong hover:bg-secondary/90',
    foodHero: 'bg-light-warning text-light-on-warning hover:bg-warning/90',
    success: 'bg-light-primary-container text-light-on-primary-container hover:bg-primary-container/90',
    warning: 'bg-light-warning text-light-on-warning hover:bg-warning/90',
    info: 'bg-light-info text-light-on-info hover:bg-info/90',
    error: 'bg-light-error text-light-on-error hover:bg-error/90',
    ghost: 'bg-transparent text-light-on-surface hover:bg-light-surface-container-high',
  };

  const Component = asChild ? Slot : 'button';
  const classes = `inline-flex items-center justify-center rounded-md py-3 px-6 font-label text-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${variantStyles[variant] || variantStyles.primary} ${className}`;

  return <Component className={classes} {...props} />;
};

Button.displayName = 'Button';

export { Button };
export default Button;