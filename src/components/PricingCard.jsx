import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';

export default function PricingCard({ tier, price, period = 'per month', features, highlight = false, cta = 'Get a Quote' }) {
  return (
    <div
      className={`rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 ${
        highlight
          ? 'bg-blue-900 text-white shadow-2xl ring-4 ring-blue-400'
          : 'bg-white text-gray-800 shadow-md'
      }`}
    >
      {highlight && (
        <div className="bg-blue-400 text-blue-900 text-xs font-bold text-center py-1.5 tracking-widest uppercase">
          Most Popular
        </div>
      )}
      <div className="p-8 flex-1">
        <h3 className={`text-xl font-bold mb-2 ${highlight ? 'text-white' : 'text-blue-900'}`}>
          {tier}
        </h3>
        <div className="flex items-end gap-1 mb-1">
          <span className={`text-4xl font-extrabold ${highlight ? 'text-blue-200' : 'text-blue-800'}`}>
            £{price}
          </span>
          <span className={`text-sm mb-1 ${highlight ? 'text-blue-300' : 'text-gray-500'}`}>
            /{period}
          </span>
        </div>
        <p className={`text-xs mb-6 ${highlight ? 'text-blue-300' : 'text-gray-400'}`}>
          *Prices inclusive of VAT. Discounts available for 6+ months.
        </p>

        <ul className="space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm">
              <Check
                className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                  highlight ? 'text-blue-300' : 'text-green-600'
                }`}
              />
              <span className={highlight ? 'text-blue-100' : 'text-gray-700'}>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="px-8 pb-8">
        <Link
          to="/contact"
          className={`w-full flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 ${
            highlight
              ? 'bg-white text-blue-900 hover:bg-blue-50'
              : 'btn-primary'
          }`}
        >
          {cta} <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
