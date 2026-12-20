export default function Panel({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`panel ${className}`}>{children}</Tag>;
}
