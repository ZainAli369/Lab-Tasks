import { Link } from 'react-router-dom';
import NewsletterForm from './NewsletterForm';
import { SHOP_LINKS } from './navLinks';

const ACCOUNT_LINKS = [
  { to: '/login', label: 'Log in' },
  { to: '/signup', label: 'Create account' },
  { to: '/cart', label: 'Cart' },
];

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="mb-3 font-semibold">{title}</p>
      <ul className="space-y-2 text-sm text-[#9a97b0]">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[#1c1a2b]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <p className="font-bold tracking-[.3em]">NYX</p>
          <p className="mt-3 max-w-xs text-sm text-[#9a97b0]">
            Outerwear built from recycled fabric, tested to -20°C.
          </p>
        </div>
        <FooterColumn title="Shop" links={SHOP_LINKS} />
        <FooterColumn title="Account" links={ACCOUNT_LINKS} />
        <NewsletterForm />
      </div>
      <p className="border-t border-[#1c1a2b] py-5 text-center text-xs text-[#5d5a73]">
        © {new Date().getFullYear()} NYX. All rights reserved.
      </p>
    </footer>
  );
}
