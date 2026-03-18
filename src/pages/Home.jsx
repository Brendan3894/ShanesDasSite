import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import StorageCard from '../components/StorageCard';
import PricingCard from '../components/PricingCard';
import { Shield, Lock, MapPin, Clock, ArrowRight, Phone } from 'lucide-react';

const storageHighlights = [
  {
    icon: '🚗',
    title: 'Car Storage',
    description: 'Secure indoor and outdoor car storage for short and long-term needs.',
    indoor: true,
    features: ['Climate-stable conditions', 'Individual bays available', 'All car sizes accepted'],
    to: '/storage-options',
  },
  {
    icon: '🏕️',
    title: 'Motorhome & Caravan',
    description: 'Spacious plots for motorhomes, caravans, and touring vehicles.',
    indoor: false,
    features: ['Hard-standing surfaces', 'Wide access lanes', 'Up to 12m length accepted'],
    to: '/storage-options',
  },
  {
    icon: '🛥️',
    title: 'Jet Ski & Watercraft',
    description: 'Safe storage for jet skis, RIBs, and small watercraft on or off trailers.',
    indoor: false,
    features: ['Trailer storage included', 'Secure tie-down points', 'Easy low-loader access'],
    to: '/storage-options',
  },
];

const sellingPoints = [
  {
    icon: <Lock className="w-7 h-7 text-blue-600" />,
    title: 'CCTV & Gated Access',
    desc: '24/7 HD CCTV, motion-activated lighting, and keypad-controlled access gates.',
  },
  {
    icon: <MapPin className="w-7 h-7 text-blue-600" />,
    title: 'Central NI Location',
    desc: 'Conveniently located with easy access from Belfast, Ballymena, and surrounding areas.',
  },
  {
    icon: <Shield className="w-7 h-7 text-blue-600" />,
    title: 'Fully Secured Site',
    desc: 'Perimeter fencing, security lighting, and on-call support for total peace of mind.',
  },
  {
    icon: <Clock className="w-7 h-7 text-blue-600" />,
    title: 'Flexible Terms',
    desc: 'Month-to-month contracts with no hidden fees. Stay for as long as you need.',
  },
];

const pricingPreviews = [
  {
    tier: 'Standard Car',
    price: '49',
    features: ['Outdoor secure bay', 'CCTV coverage', 'Keypad gate access', 'Monthly rolling contract'],
    highlight: false,
  },
  {
    tier: 'Motorhome / Caravan',
    price: '89',
    features: ['Large hard-standing plot', '24/7 CCTV', 'Barrier entry', 'Flexible contract', '10% off 6-month bookings'],
    highlight: true,
  },
  {
    tier: 'Jet Ski / Watercraft',
    price: '59',
    features: ['Outdoor secure bay', 'Trailer space included', 'CCTV & lighting', 'Easy access road'],
    highlight: false,
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Storage options overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
              What Can We Store For You?
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              From classic cars to touring caravans, we have a secure space for it all.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {storageHighlights.map((s) => (
              <StorageCard key={s.title} {...s} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/storage-options" className="btn-secondary">
              See All Storage Options <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
              Why Choose Shane's Da's Storage?
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Trusted by hundreds of customers across Northern Ireland.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sellingPoints.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {icon}
                </div>
                <h3 className="font-bold text-blue-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              No hidden charges. Pay monthly and cancel anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {pricingPreviews.map((p) => (
              <PricingCard key={p.tier} {...p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/pricing" className="btn-secondary">
              View Full Pricing <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Store with Us?
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Get in touch today for a no-obligation quote. We'll find the perfect space for your vehicle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-accent text-base px-8 py-4">
              Get a Free Quote <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:+442812345678" className="btn-secondary border-blue-300 text-blue-200 hover:bg-blue-800 text-base px-8 py-4">
              <Phone className="w-5 h-5" /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
