import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Logo from './Logo';
import { SHOP_LINKS } from './navLinks';

const linkClass = 'text-[#9a97b0] transition-colors hover:text-white';
const pillClass = 'pill px-4 py-2 text-sm hover:border-[#a855f7]';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1c1a2b] bg-[#07060d]/90 backdrop-blur">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-5 py-3" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {SHOP_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="hidden text-sm text-[#9a97b0] sm:block">Hi, {user.firstName}</span>
              <button type="button" onClick={logout} className={`${pillClass} hidden sm:block`}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={`${pillClass} hidden sm:block`}>Log in</Link>
              <Link to="/signup" className={`${pillClass} hidden sm:block`}>Sign up</Link>
            </>
          )}

          <Link to="/cart" className={pillClass}>
            Cart ({cart.count})
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="pill grid h-10 w-10 place-items-center md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="block h-0.5 w-4 bg-white shadow-[0_6px_0_#fff,0_-6px_0_#fff]" />
          </button>
        </div>

        {menuOpen && (
          <div className="absolute left-0 right-0 top-full flex flex-col gap-4 border-b border-[#1c1a2b] bg-[#07060d] px-5 py-5 md:hidden">
            {SHOP_LINKS.map((l) => (
              <Link key={l.to} to={l.to} onClick={closeMenu} className={linkClass}>
                {l.label}
              </Link>
            ))}
            {user ? (
              <button type="button" onClick={() => { logout(); closeMenu(); }} className={`${linkClass} text-left`}>
                Log out
              </button>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className={linkClass}>Log in</Link>
                <Link to="/signup" onClick={closeMenu} className={linkClass}>Sign up</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
