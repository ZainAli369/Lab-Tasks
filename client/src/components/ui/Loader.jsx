export default function Loader({ text = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-sm text-[#9a97b0]">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#a855f7] border-t-transparent" />
      {text}
    </div>
  );
}
