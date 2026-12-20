import { Link } from 'react-router-dom';

/**
 * <Button>Save</Button>                  → normal button
 * <Button to="/">Home</Button>           → router link styled as a button
 * <Button variant="ghost" loading>…      → outlined / busy state
 */
export default function Button({ to, variant = 'primary', loading = false, className = '', children, ...props }) {
  const classes = `btn ${variant === 'ghost' ? 'btn-ghost' : ''} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...props} className={classes} disabled={loading || props.disabled}>
      {loading ? 'Please wait…' : children}
    </button>
  );
}
