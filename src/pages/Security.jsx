import { Link } from 'react-router-dom';
import { Shield, Camera, Zap, Lock, Eye, Bell, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Camera className="w-8 h-8 text-blue-600" />,
    title: 'HD CCTV Coverage',
    desc: 'High-definition cameras cover every corner of the site, recording 24 hours a day, 7 days a week. Footage is retained for 30 days.',
  },
  {
    icon: <Lock className="w-8 h-8 text-blue-600" />,
    title: 'Electronic Gated Access',
    desc: 'Keypad-controlled entry and exit barriers. Only authorised customers can access the site — no tailgating, no exceptions.',
  },
  {
    icon: <Zap className="w-8 h-8 text-blue-600" />,
    title: 'Motion-Activated Lighting',
    desc: 'The entire perimeter and internal roads are equipped with bright LED motion-sensor lighting for safety and deterrence.',
  },
  {
    icon: <Shield className="w-8 h-8 text-blue-600" />,
    title: 'Perimeter Security Fencing',
    desc: 'The site is surrounded by heavy-duty security fencing with anti-climb features to prevent unauthorised access.',
  },
  {
    icon: <Eye className="w-8 h-8 text-blue-600" />,
    title: 'Regular Site Inspections',
    desc: 'Our team carry out routine on-site inspections to ensure everything is in order and conditions are maintained.',
  },
  {
    icon: <Bell className="w-8 h-8 text-blue-600" />,
    title: 'Alarm System',
    desc: 'Integrated alarm system with monitoring that triggers alerts for any out-of-hours activity or breach attempts.',
  },
];

const facilities = [
  { emoji: '🛣️', title: 'Wide Access Roads', desc: 'Fully tarmacked internal roads wide enough for motorhomes and commercial vehicles to manoeuvre safely.' },
  { emoji: '💧', title: 'Drained Hard Standings', desc: 'All plots are on hard-standing surfaces with proper drainage to keep your vehicle clean and dry.' },
  { emoji: '🚿', title: 'Wash-Down Area', desc: 'On-site rinse station available for customers to clean down vehicles before and after collection.' },
  { emoji: '🔦', title: 'Good Lighting Throughout', desc: 'Well-lit access roads and bays make early morning or evening visits safe and easy.' },
  { emoji: '📍', title: 'Numbered & Signed Plots', desc: 'Every storage bay is clearly numbered and signed for easy navigation around the site.' },
  { emoji: '🅿️', title: 'Customer Parking', desc: 'Dedicated visitor parking available when dropping off or collecting your vehicle.' },
];

export default function Security() {
  return (
    <main className="pt-20">
      {/* Header */}
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Security &amp; Facilities
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            We take the security of your vehicle seriously. Here is exactly how we protect what you store with us.
          </p>
        </div>
      </div>

      {/* Security features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-blue-900 mb-3">Security Features</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Multiple layers of security protecting your vehicle around the clock.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors duration-200"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-5">
                  {icon}
                </div>
                <h3 className="font-bold text-blue-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-blue-900 mb-3">Site Facilities</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A well-maintained, accessible site designed to make your visits easy.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map(({ emoji, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-4">
                <span className="text-3xl flex-shrink-0">{emoji}</span>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peace of mind banner */}
      <section className="bg-blue-900 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Complete Peace of Mind</h2>
          <p className="text-blue-200 mb-8 leading-relaxed">
            Every vehicle stored with Shane&#39;s Da&#39;s Storage benefits from all of our security measures as standard.
            No extras, no upgrades — just comprehensive protection included in your monthly price.
          </p>
          <Link to="/contact" className="btn-accent">
            Reserve Your Space <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
