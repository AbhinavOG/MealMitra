import { Slot } from '@radix-ui/react-slot';

const StatusBadge = ({ className, variant = 'success', children, ...props }) => {
  const variantStyles = {
    success: 'inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm',
    warning: 'inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-warning text-light-on-warning font-label text-label-sm',
    info: 'inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-info text-light-on-info font-label text-label-sm',
    error: 'inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-error text-light-on-error font-label text-label-sm',
  };

  const iconMap = {
    success: 'check_circle',
    warning: 'hourglass_top',
    info: 'info',
    error: 'cancel',
  };

  return (
    <span
      className={`${variantStyles[variant] || variantStyles.success} ${className}`}
      {...props}
    >
      <span
        className={`material-symbols-outlined text-label-md ${variant === 'success' ? 'text-light-primary' : variant === 'warning' ? 'text-light-on-warning' : variant === 'info' ? 'text-light-on-info' : 'text-light-on-error'}`}
        aria-hidden="true"
      >
        {iconMap[variant]}
      </span>
      <span data-design-text-token="label-sm">{children}</span>
    </span>
  );
};

StatusBadge.displayName = 'StatusBadge';

export { StatusBadge };
export default StatusBadge;