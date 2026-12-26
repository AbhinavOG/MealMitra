import { Slot } from '@radix-ui/react-slot';

const Input = ({ className, type = 'text', asChild = false, ...props }) => {
  const Component = asChild ? Slot : 'input';
  const classes = `w-full min-h-[52px] pl-12 pr-4 py-3 rounded-md bg-light-surface border border-light-outline text-light-on-surface placeholder-light-on-surface-variant font-body text-body-lg focus:border-light-primary focus:ring-2 focus:ring-light-primary focus-outline-none ${className}`;

  return <Component type={type} className={classes} {...props} />;
};

Input.displayName = 'Input';

export { Input };
export default Input;