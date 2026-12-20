import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 font-bold tracking-[.3em]">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#a855f7] text-lg tracking-normal">N</span>
      NYX
    </Link>
  );
}
