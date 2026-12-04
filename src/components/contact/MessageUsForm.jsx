import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { submitContactMessage } from '../../services/contactApi';

const MAX_MESSAGE_LENGTH = 400;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
};

export default function MessageUsForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);

  const validate = (formValues) => {
    const nextErrors = {};

    if (!formValues.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!formValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formValues.message.trim()) {
      nextErrors.message = 'Please enter how we can help you.';
    } else if (formValues.message.length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = `Message must not exceed ${MAX_MESSAGE_LENGTH} characters.`;
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const rawValue = event.target.value;
    const nextValue =
      field === 'message' ? rawValue.slice(0, MAX_MESSAGE_LENGTH) : rawValue;

    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }

    if (submitState) {
      setSubmitState(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitState(null);

    const result = await submitContactMessage({
      name: values.name.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    });

    setIsSubmitting(false);

    if (result.ok) {
      setSubmitState({ type: 'success', text: result.message });
      setValues(INITIAL_VALUES);
      setErrors({});
    } else {
      setSubmitState({
        type: 'error',
        reason: result.reason,
        text: result.message,
      });
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Website Inquiry from ${values.name.trim() || 'Visitor'}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${values.name.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Email: ${values.email.trim()}`,
      values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
      '',
      values.message.trim(),
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section className="mt-8" aria-labelledby="message-us-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_rgba(9,43,80,0.08)] sm:p-8">
          {/* Light-Opacity Chemical Watermark Inside White Form Card */}
          <img
            src="/images/bg-chemical-molecular.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-[0.15]"
          />

          <div className="relative z-10">
            {/* Heading with Vertical Red Accent Line */}
            <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-4">
              <span className="h-6 w-1 rounded-full bg-[#E51E32]" aria-hidden="true" />
              <h2
                id="message-us-heading"
                className="text-[20px] font-bold text-[#092B50] sm:text-[22px]"
              >
                Message Us
              </h2>
            </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              {/* Row 1: Name * */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#263449]"
                >
                  Name <span className="text-[#E51E32]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={values.name}
                  onChange={handleChange('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`h-11 w-full rounded-md border bg-slate-50/40 px-3.5 text-[13.5px] text-[#263449] shadow-inner transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-[#E51E32] focus:border-[#E51E32] focus:ring-[#E51E32]/20'
                      : 'border-slate-300 focus:border-[#07569A] focus:ring-[#07569A]/20'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-xs text-[#E51E32]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Row 1: Company */}
              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#263449]"
                >
                  Company
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={values.company}
                  onChange={handleChange('company')}
                  className="h-11 w-full rounded-md border border-slate-300 bg-slate-50/40 px-3.5 text-[13.5px] text-[#263449] shadow-inner transition-colors focus:border-[#07569A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#07569A]/20"
                />
              </div>

              {/* Row 2: Email * */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#263449]"
                >
                  Email <span className="text-[#E51E32]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={handleChange('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`h-11 w-full rounded-md border bg-slate-50/40 px-3.5 text-[13.5px] text-[#263449] shadow-inner transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-[#E51E32] focus:border-[#E51E32] focus:ring-[#E51E32]/20'
                      : 'border-slate-300 focus:border-[#07569A] focus:ring-[#07569A]/20'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 text-xs text-[#E51E32]">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Row 2: Phone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#263449]"
                >
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={handleChange('phone')}
                  className="h-11 w-full rounded-md border border-slate-300 bg-slate-50/40 px-3.5 text-[13.5px] text-[#263449] shadow-inner transition-colors focus:border-[#07569A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#07569A]/20"
                />
              </div>

              {/* Row 3: How can we help? * */}
              <div className="md:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#263449]"
                >
                  How can we help? <span className="text-[#E51E32]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={values.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-count'}
                  className={`w-full resize-y rounded-md border bg-slate-50/40 px-3.5 py-2.5 text-[13.5px] text-[#263449] shadow-inner transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-[#E51E32] focus:border-[#E51E32] focus:ring-[#E51E32]/20'
                      : 'border-slate-300 focus:border-[#07569A] focus:ring-[#07569A]/20'
                  }`}
                />
                <div className="mt-1 flex items-center justify-between gap-2">
                  {errors.message ? (
                    <p id="contact-message-error" className="text-xs text-[#E51E32]">
                      {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span
                    id="contact-message-count"
                    className="text-[11.5px] font-medium text-slate-500"
                  >
                    {values.message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
              </div>
            </div>

            {/* Submission Feedback Banner */}
            {submitState && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-3 rounded-lg border px-4 py-3 text-[13px] ${
                  submitState.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-red-200 bg-red-50 text-red-900'
                }`}
              >
                {submitState.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#E51E32]" />
                )}
                <div>
                  <p className="font-medium">{submitState.text}</p>
                  {submitState.reason === 'not_configured' && (
                    <p className="mt-1 text-xs text-red-800">
                      You can send this inquiry directly via email:{' '}
                      <a
                        href={`mailto:info@saudioilsolutions.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                        className="font-semibold underline hover:text-[#092B50]"
                      >
                        info@saudioilsolutions.com
                      </a>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="mt-5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 w-full items-center justify-center gap-2.5 rounded-md bg-[#E51E32] px-6 text-[13.5px] font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#c8182b] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#E51E32]/40 disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
          </div>
        </div>
      </div>
    </section>
  );
}
