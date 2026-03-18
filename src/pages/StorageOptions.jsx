import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    icon: '🚗',
    title: 'Car Storage',
    badge: '🏠 Indoor Available',
    badgeColor: 'bg-blue-100 text-blue-800',
    description:
      "Whether you're heading on holiday, have a classic car to protect, or simply need somewhere safe off the street, we have indoor and outdoor car storage options to suit your needs.",
    details: [
      { label: 'Type', value: 'Indoor & Outdoor bays' },
      { label: 'Size limit', value: 'Up to 5.5m length, standard width' },
      { label: 'Access', value: 'Mon–Fri 7am–8pm, Sat–Sun 8am–6pm' },
    ],
    features: [
      'Individual secure bays',
      '24/7 CCTV monitored',
      'Motion-activated lighting',
      'Keypad gate entry',
      'No long-term contract required',
      'Classic & prestige vehicles welcome',
    ],
  },
  {
    icon: '🏕️',
    title: 'Motorhome & Caravan Storage',
    badge: '☀️ Outdoor',
    badgeColor: 'bg-green-100 text-green-800',
    description:
      "Spacious, hard-standing plots designed for touring caravans, motorhomes, and camper vans up to 12 metres. Wide access lanes make manoeuvring easy — even for large twin-axle vans.",
    details: [
      { label: 'Type', value: 'Outdoor hard-standing' },
      { label: 'Size limit', value: 'Up to 12m length' },
      { label: 'Surface', value: 'Compacted hardcore / tarmac' },
    ],
    features: [
      'Large clearly marked plots',
      'Wide entry and exit lanes',
      'Secure barrier access',
      'Suitable for twin-axle caravans',
      'Level, well-drained surfaces',
      'Discounts for 6-month+ bookings',
    ],
  },
  {
    icon: '🛥️',
    title: 'Jet Ski & Watercraft Storage',
    badge: '☀️ Outdoor',
    badgeColor: 'bg-green-100 text-green-800',
    description:
      "Protect your jet ski, RIB, kayak, or small dinghy during the off-season or between trips. Stored on or off trailer with secure tie-down points and easy access for launching days.",
    details: [
      { label: 'Type', value: 'Outdoor secure bay' },
      { label: 'Size limit', value: 'Up to 6m on trailer' },
      { label: 'Trailer', value: 'Trailer storage included in price' },
    ],
    features: [
      'Secure tie-down anchor points',
      'Trailer and tow vehicle parking',
      'Easy low-loader / road access',
      'CCTV and perimeter fencing',
      'Ideal for off-season storage',
      'Short-term and seasonal rates available',
    ],
  },
  {
    icon: '🚐',
    title: 'Van & Commercial Vehicle Storage',
    badge: '☀️ Outdoor',
    badgeColor: 'bg-green-100 text-green-800',
    description:
      "Fleet overflow, seasonal vehicles, or a work van you need off the road temporarily — we accommodate vans and light commercial vehicles on our secure, monitored site.",
    details: [
      { label: 'Type', value: 'Outdoor hard-standing' },
      { label: 'Size limit', value: 'Up to 7.5m length' },
      { label: 'Access', value: 'Standard business hours + keypad access' },
    ],
    features: [
      'Large parking plots available',
      'Suitable for transit / Sprinter size',
      'Secure gated site',
      'CCTV throughout',
      'Commercial accounts welcome',
      'Flexible monthly invoicing',
    ],
  },
];

export default function StorageOptions() {
  return (
    <main className="pt-20">
      {/* Page header */}
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Storage Options
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            From classic cars to touring caravans, we have secure storage for whatever you need to keep safe in Northern Ireland.
          </p>
        </div>
      </div>

      {/* Category list */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {categories.map(({ icon, title, badge, badgeColor, description, details, features }) => (
            <div
              key={title}
              className="bg-white rounded-2xl shadow-md overflow-hidden md:flex"
            >
              {/* Left colour block */}
              <div className="bg-gradient-to-br from-blue-800 to-blue-900 md:w-1/3 p-10 flex flex-col justify-center items-center text-center">
                <span className="text-7xl mb-4" role="img" aria-label={title}>{icon}</span>
                <h2 className="text-2xl font-extrabold text-white mb-2">{title}</h2>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${badgeColor}`}>
                  {badge}
                </span>
              </div>

              {/* Right content */}
              <div className="md:w-2/3 p-8 md:p-10">
                <p className="text-gray-600 leading-relaxed mb-6">{description}</p>

                {/* Specs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {details.map(({ label, value }) => (
                    <div key={label} className="bg-gray-50 rounded-lg p-4">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
                      <p className="text-sm font-semibold text-gray-800">{value}</p>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-green-600 font-bold">✓</span> {f}
                    </li>
                  ))}
                </ul>

                <Link to="/contact" className="btn-primary text-sm">
                  Enquire About {title} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-50 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-blue-900 mb-3">
            Not Sure Which Option Is Right For You?
          </h2>
          <p className="text-gray-500 mb-7">
            Give us a call or send an enquiry and we will help you find the best fit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/pricing" className="btn-secondary">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
