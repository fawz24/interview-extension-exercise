interface TagProps {
  children: React.ReactNode;
  variant?: 'success' | 'error' | 'warning' | 'info' | 'default';
  className?: string;
}

const variantStyles = {
  success: 'text-success bg-success/20',
  error: 'text-error bg-error/20',
  warning: 'text-yellow-600 bg-yellow-600/20',
  info: 'text-cyan bg-cyan/20',
  default: 'text-foreground bg-white/10',
};

export default function Tag({
  children,
  variant = 'default',
  className = '',
}: TagProps) {
  return (
    <span
      className={`inline-block ml-2 px-2 py-1 rounded-md font-semibold text-xs ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
