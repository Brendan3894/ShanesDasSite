import { MapPin, Clock, Car, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const directions = [
  {
    from: 'Belfast City Centre',
    desc: 'Take the M2 motorway northbound toward Antrim. Exit at Junction 5 (Ballymena South). Follow signs for Ballymena town centre, then turn left onto Storage Lane. Site is on the right.',
    time: '~35 mins',
  },
  {
    from: 'Derry / Londonderry',
    desc: 'Take the A6 eastbound toward Belfast. Merge onto the M22 toward Antrim / Ballymena. Take the Ballymena North exit and follow the A26 south. Storage Lane is signposted from the roundabout.',
    time: '~55 mins',
  },
  {
    from: 'Coleraine',
    desc: 'Head south on the A26 toward Ballymena. Pass through Ballymoney and continue south. Storage Lane is approximately 2 miles south of Ballymena town centre on the left.',
    time: '~30 mins',
  },
];

export default function Location() {
  return (
    <main className="pt-20">
      {/* Header */}
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Find Us</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Centrally located in Co. Antrim, we are easy to reach from across Northern Ireland.
          </p>
        </div>
      </div>

      {/* Map + address */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Map embed */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-md">
            {/* Replace the src below with your real Google Maps embed URL */}
            <iframe
              title="Shane's Da's Storage Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18577.20539316489!2d-6.2757!3d54.8647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4861087b78f97c91%3A0x7c0e4843ee2b6765!2sBallymena!5e0!3m2!1sen!2suk!4v1710000000000"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-96 lg:h-full min-h-[350px]"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-800 mb-1">Address</p>
                  <p className="text-gray-600 text-sm">
                    123 Storage Lane<br />
                    Ballymena<br />
                    Co. Antrim<br />
                    BT43 6AB<br />
                    Northern Ireland
                  </p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Ballymena,+Northern+Ireland"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm w-full justify-center"
              >
                Get Directions <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="font-bold text-gray-800">Access Hours</p>
              </div>
              <div className="space-y-1.5 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span className="font-semibold text-gray-800">7:00am – 8:00pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold text-gray-800">8:00am – 6:00pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold text-gray-800">8:00am – 6:00pm</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <Car className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="font-bold text-gray-800">Parking</p>
              </div>
              <p className="text-sm text-gray-600">
                Free customer parking available on site when dropping off or collecting your vehicle.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="font-bold text-gray-800">Need Help Finding Us?</p>
              </div>
              <a
                href="tel:+442812345678"
                className="text-blue-700 font-semibold text-sm hover:underline"
              >
                Call +44 (028) 1234 5678
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-blue-900 mb-2 text-center">Directions</h2>
          <p className="text-gray-500 text-center mb-10">Getting here from around Northern Ireland.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {directions.map(({ from, desc, time }) => (
              <div key={from} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-blue-900">From {from}</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 font-semibold px-2 py-1 rounded-full">{time}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry nudge */}
      <section className="bg-blue-50 py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-blue-900 mb-3">Ready to Book a Space?</h2>
          <p className="text-gray-500 mb-7">
            Get in touch to check availability and reserve your storage bay today.
          </p>
          <Link to="/contact" className="btn-primary">
            Make an Enquiry <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
