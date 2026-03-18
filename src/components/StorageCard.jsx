import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function StorageCard({ icon, title, description, indoor, features, to }) {
  return (
    <div className="card flex flex-col group">
      {/* Icon header */}
      <div className="bg-gradient-to-br from-blue-800 to-blue-900 p-6 flex items-center gap-4">
        <span className="text-5xl" role="img" aria-label={title}>{icon}</span>
        <div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <span
            className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${
              indoor
                ? 'bg-blue-300 text-blue-900'
                : 'bg-green-400 text-green-900'
            }`}
          >
            {indoor ? '🏠 Indoor' : '☀️ Outdoor'}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-gray-600 text-sm leading-relaxed mb-5">{description}</p>
        <ul className="space-y-2 mb-6 flex-1">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-600 mt-0.5 flex-shrink-0">✓</span>
              {f}
            </li>
          ))}
        </ul>
        <Link
          to={to ?? '/contact'}
          className="btn-primary text-sm mt-auto group-hover:bg-blue-900"
        >
          Enquire Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
