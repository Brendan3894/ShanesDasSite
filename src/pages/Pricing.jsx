import { Link } from 'react-router-dom';
import PricingCard from '../components/PricingCard';
import { ArrowRight, Info } from 'lucide-react';

const plans = [
  {
    tier: 'Standard Car',
    price: '49',
    features: [
      'Outdoor secure bay',
      '24/7 CCTV coverage',
      'Keypad gate access',
      'Monthly rolling contract',
      'Access 7 days a week',
    ],
    highlight: false,
  },
  {
    tier: 'Motorhome / Caravan',
    price: '89',
    features: [
      'Large hard-standing plot',
      '24/7 CCTV & security lighting',
      'Barrier-controlled entry',
      'Up to 12m length',
      'Monthly rolling contract',
      '10% off 6-month bookings',
    ],
    highlight: true,
  },
  {
    tier: 'Jet Ski / Watercraft',
    price: '59',
    features: [
      'Outdoor secure bay',
      'Trailer space included',
      'CCTV & perimeter lighting',
      'Easy access road',
      'Monthly rolling contract',
    ],
    highlight: false,
  },
  {
    tier: 'Van / Commercial',
    price: '75',
    features: [
      'Outdoor hard-standing plot',
      'Up to 7.5m length',
      '24/7 CCTV coverage',
      'Gated site',
      'Commercial accounts available',
    ],
    highlight: false,
  },
];

const extras = [
  { name: 'Indoor unit upgrade (cars only)', price: '+£15/mo' },
  { name: 'Extra width bay (motorhomes)', price: '+£10/mo' },
  { name: 'Additional access card/fob', price: '£5 one-off' },
  { name: '6-month prepay discount', price: '10% off total' },
  { name: '12-month prepay discount', price: '15% off total' },
];

export default function Pricing() {
  return (
    <main className="pt-20">
      {/* Header */}
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Pricing</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Transparent, monthly pricing with no hidden fees. All prices inclusive of VAT.
          </p>
        </div>
      </div>

      {/* Pricing cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            {plans.map((p) => (
              <PricingCard key={p.tier} {...p} />
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-5 flex items-start gap-3 max-w-3xl mx-auto">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              Prices shown are starting rates. Final pricing may vary based on vehicle size and plot availability.
              Contact us for a personalised quote — we are always happy to help.
            </p>
          </div>
        </div>
      </section>

      {/* Optional extras */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-blue-900 mb-2 text-center">Optional Extras</h2>
          <p className="text-gray-500 text-center mb-10">Add-ons available to enhance your storage experience.</p>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <th className="text-left px-6 py-4 font-semibold">Extra</th>
                  <th className="text-right px-6 py-4 font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {extras.map(({ name, price }) => (
                  <tr key={name} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-700">{name}</td>
                    <td className="px-6 py-4 text-right font-semibold text-blue-800">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Long term note */}
      <section className="bg-blue-50 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-blue-900 mb-3">Long-Term Storage Discounts</h2>
          <p className="text-gray-600 mb-3">
            Store with us for 6 months or more and save. Pay upfront for 6 months and receive
            <strong> 10% off</strong>, or pay for a full year and receive <strong>15% off</strong>.
          </p>
          <p className="text-gray-500 text-sm mb-7">Discounts applied at time of booking. Cannot be combined with other offers.</p>
          <Link to="/contact" className="btn-primary">
            Claim Your Discount <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
