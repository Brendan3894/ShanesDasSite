import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Warehouse } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/storage-options', label: 'Storage Options' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/security', label: 'Security & Facilities' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-blue-900 shadow-lg' : 'bg-blue-900/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-lg md:text-xl">
            <Warehouse className="w-7 h-7 text-blue-300 flex-shrink-0" />
            <span className="leading-tight">
              Shane's Da's<br />
              <span className="text-blue-300 text-sm md:text-base font-semibold tracking-wide">Storage</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-white bg-blue-700'
                      : 'text-blue-200 hover:text-white hover:bg-blue-800'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link to="/contact" className="ml-3 btn-accent text-sm py-2 px-4">
              Get a Quote
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2 rounded-md hover:bg-blue-800 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-blue-900 border-t border-blue-800 px-4 pb-4">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-md text-sm font-medium my-1 transition-colors ${
                  isActive
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="block mt-3 btn-accent text-sm text-center"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
