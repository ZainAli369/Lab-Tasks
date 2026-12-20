const DEFAULT_COLORS = ['#a855f7', '#6d28d9', '#06b6d4'];

/** The CSS-drawn jacket. Pass `small` for compact thumbnails (cart rows). */
export default function JacketArt({ colors = DEFAULT_COLORS, tag, small = false }) {
  const [a, b, c] = colors;

  return (
    <div className={`art ${small ? 'h-20 w-16 shrink-0 !rounded-xl' : ''}`}>
      {tag && <span className="tag">{tag}</span>}
      <div className="jacket" style={{ '--a': a, '--b': b, '--c': c }} />
    </div>
  );
}
