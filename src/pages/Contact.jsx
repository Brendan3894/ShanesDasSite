import EnquiryForm from '../components/EnquiryForm';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <main className="pt-20">
      {/* Header */}
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Contact &amp; Enquiry
          </h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Ready to store? Get in touch and we will get back to you within one working day.
          </p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Contact details sidebar */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-blue-900 mb-5">Get In Touch</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                We aim to respond to all enquiries within one working day. For urgent queries, please call us directly.
              </p>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                <a
                  href="tel:+442812345678"
                  className="text-blue-800 font-bold hover:underline text-lg"
                >
                  +44 (028) 1234 5678
                </a>
                <p className="text-gray-400 text-xs mt-0.5">Click to call from mobile</p>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email</p>
                <a
                  href="mailto:info@shanesdasstorage.co.uk"
                  className="text-blue-800 font-semibold hover:underline text-sm break-all"
                >
                  info@shanesdasstorage.co.uk
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-green-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">WhatsApp</p>
                <a
                  href="https://wa.me/442812345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-semibold hover:underline text-sm"
                >
                  Message us on WhatsApp
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Address</p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  123 Storage Lane<br />
                  Ballymena, Co. Antrim<br />
                  BT43 6AB
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Office Hours</p>
                <div className="text-gray-700 text-sm space-y-1">
                  <p>Mon–Fri: 9:00am – 5:00pm</p>
                  <p>Sat: 9:00am – 1:00pm</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-blue-900 mb-2">Send an Enquiry</h2>
            <p className="text-gray-500 text-sm mb-7">
              Fill in the form below and we will contact you to discuss your storage needs and confirm availability.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
