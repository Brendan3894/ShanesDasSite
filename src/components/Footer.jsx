import { Link } from 'react-router-dom';
import { Warehouse, Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Warehouse className="w-7 h-7 text-blue-300" />
              <span className="text-white font-extrabold text-lg">
                Shane's Da's Storage
              </span>
            </div>
            <p className="text-sm leading-relaxed text-blue-300">
              Secure, affordable vehicle and equipment storage in the heart of Northern Ireland.
              CCTV monitored, gated access, flexible terms.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-blue-800 hover:bg-blue-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-blue-800 hover:bg-blue-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/storage-options', label: 'Storage Options' },
                { to: '/pricing', label: 'Pricing' },
                { to: '/security', label: 'Security & Facilities' },
                { to: '/location', label: 'Location' },
                { to: '/contact', label: 'Contact / Enquiry' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="hover:text-white transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-300 mt-0.5 flex-shrink-0" />
                <a href="tel:+442812345678" className="hover:text-white transition-colors">
                  +44 (028) 1234 5678
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-300 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@shanesdasstorage.co.uk" className="hover:text-white transition-colors">
                  info@shanesdasstorage.co.uk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-300 mt-0.5 flex-shrink-0" />
                <span>123 Storage Lane, Ballymena,<br />Co. Antrim, BT43 6AB</span>
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Access Hours</p>
              <p className="text-sm">Mon–Fri: 7am – 8pm</p>
              <p className="text-sm">Sat–Sun: 8am – 6pm</p>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-10 pt-6 text-xs text-blue-500 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Shane's Da's Storage. All rights reserved.</p>
          <p>Northern Ireland, United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}
