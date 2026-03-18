import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// ──────────────────────────────────────────────────────────
// Replace these three constants with your own EmailJS values
// from https://www.emailjs.com/
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
// ──────────────────────────────────────────────────────────

const VEHICLE_TYPES = ['Car', 'Motorhome', 'Caravan', 'Jet Ski / Watercraft', 'Van / Commercial', 'Other'];
const DURATIONS     = ['1 month', '2–3 months', '3–6 months', '6–12 months', '12+ months', 'Unsure'];

const INITIAL_STATE = {
  name: '', email: '', phone: '',
  vehicleType: '', duration: '', message: '',
};

export default function EnquiryForm() {
  const formRef = useRef(null);
  const [values, setValues]   = useState(INITIAL_STATE);
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error

  const validate = () => {
    const e = {};
    if (!values.name.trim())        e.name        = 'Name is required.';
    if (!values.email.trim())       e.email       = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(values.email)) e.email = 'Enter a valid email.';
    if (!values.vehicleType)        e.vehicleType = 'Please select a vehicle type.';
    if (!values.message.trim())     e.message     = 'Please add a short message.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      setValues(INITIAL_STATE);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-800 mb-2">Enquiry Sent!</h3>
        <p className="text-green-700 mb-6">
          Thanks! We'll be in touch within one working day to discuss your storage needs.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="btn-primary"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === 'error' && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p>Something went wrong. Please try again or call us directly.</p>
        </div>
      )}

      {/* Name */}
      <div>
        <label htmlFor="name" className="form-label">Full Name <span className="text-red-500">*</span></label>
        <input
          id="name" name="name" type="text"
          value={values.name} onChange={handleChange}
          placeholder="John Smith"
          className={`form-input ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="form-label">Email Address <span className="text-red-500">*</span></label>
        <input
          id="email" name="email" type="email"
          value={values.email} onChange={handleChange}
          placeholder="john@example.com"
          className={`form-input ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="form-label">Phone Number <span className="text-gray-400 font-normal">(optional)</span></label>
        <input
          id="phone" name="phone" type="tel"
          value={values.phone} onChange={handleChange}
          placeholder="+44 7700 900000"
          className="form-input"
        />
      </div>

      {/* Vehicle type */}
      <div>
        <label htmlFor="vehicleType" className="form-label">Vehicle / Item Type <span className="text-red-500">*</span></label>
        <select
          id="vehicleType" name="vehicleType"
          value={values.vehicleType} onChange={handleChange}
          className={`form-input bg-white ${errors.vehicleType ? 'border-red-400 focus:ring-red-400' : ''}`}
        >
          <option value="">-- Select type --</option>
          {VEHICLE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.vehicleType && <p className="text-red-500 text-xs mt-1">{errors.vehicleType}</p>}
      </div>

      {/* Duration */}
      <div>
        <label htmlFor="duration" className="form-label">Storage Duration</label>
        <select
          id="duration" name="duration"
          value={values.duration} onChange={handleChange}
          className="form-input bg-white"
        >
          <option value="">-- Select duration --</option>
          {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="form-label">Additional Details <span className="text-red-500">*</span></label>
        <textarea
          id="message" name="message" rows={4}
          value={values.message} onChange={handleChange}
          placeholder="Tell us about your vehicle, any special requirements, preferred start date..."
          className={`form-input resize-none ${errors.message ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full btn-accent text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="w-5 h-5" /> Send Enquiry
          </>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center">
        We respect your privacy. Your details will never be shared with third parties.
      </p>
    </form>
  );
}
