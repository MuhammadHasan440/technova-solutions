import { useState, useEffect } from 'react';
import Icons from '../../components/Icons/Icons.jsx';
import './Contact.css';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const CONTACT_INFO = [
  {
    icon: <Icons.Location size={24} />,
    label: 'Visit Us',
    value: '123 Innovation Drive, Silicon Valley, CA 94025',
    sub: 'Mon – Fri, 9AM – 6PM PST',
  },
  {
    icon: <Icons.Phone size={24} />,
    label: 'Call Us',
    value: '+1 (555) 123-4567',
    sub: 'Always ready to talk',
    href: 'tel:+15551234567',
  },
  {
    icon: <Icons.Mail size={24} />,
    label: 'Email Us',
    value: 'hello@technova.io',
    sub: 'Response within 2 hours',
    href: 'mailto:hello@technova.io',
  },
  {
    icon: <Icons.Chat size={24} />,
    label: 'Live Chat',
    value: 'Available 24/7',
    sub: 'Average response: < 5 min',
  },
];

/**
 * Contact page - Split-panel layout with contact info + form.
 * Features controlled form, validation, and success state.
 */
function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Handle input change (controlled components)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Form validation
  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (formData.phone && !/^[\d\s\-+()]{7,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please select a subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters.';
    }

    return newErrors;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    console.log('📬 Form submitted:', formData);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="contact-page">
      {/* ── Hero ── */}
      <section className="contact-hero">
        <div className="container contact-hero__content">
          <span className="section-badge"><Icons.Mail size={14} /> Get In Touch</span>
          <h1 className="contact-hero__heading">
            Let's Build Something
            <br />
            <span className="text-gradient">Amazing Together</span>
          </h1>
          <p className="contact-hero__desc">
            Have a project in mind or just want to say hello? 
            We'd love to hear from you and explore how we can help.
          </p>
        </div>
      </section>

      {/* ── Contact Layout ── */}
      <section className="section contact-layout">
        <div className="container contact-grid">
          {/* ── Left: Info + Map ── */}
          <aside className="contact-info reveal">
            <h2 className="contact-info__title">Contact Information</h2>
            <p className="contact-info__desc">
              Reach us through any of these channels. Our team responds within 2 business hours.
            </p>

            <div className="contact-info__items">
              {CONTACT_INFO.map(item => (
                <div key={item.label} className="contact-info__item">
                  <div className="contact-info__icon">{item.icon}</div>
                  <div>
                    <span className="contact-info__label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="contact-info__value contact-info__value--link">
                        {item.value}
                      </a>
                    ) : (
                      <p className="contact-info__value">{item.value}</p>
                    )}
                    <p className="contact-info__sub">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="contact-map" id="contact-map" aria-label="Office location map">
              <div className="contact-map__inner">
                <div className="contact-map__pin" aria-hidden="true"><Icons.Location size={40} /></div>
                <p className="contact-map__label">Silicon Valley HQ</p>
                <p className="contact-map__sublabel">123 Innovation Drive, CA 94025</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map__link"
                  id="view-on-maps-btn"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </aside>

          {/* ── Right: Form ── */}
          <div className="contact-form-wrap reveal reveal-delay-2">
            {isSuccess ? (
              /* Success State */
              <div className="contact-success" id="contact-success-msg" role="alert">
                <div className="contact-success__icon"><Icons.Celebration size={64} /></div>
                <h3 className="contact-success__title">Message Sent Successfully!</h3>
                <p className="contact-success__desc">
                  Thank you for reaching out! Our team will review your message and 
                  get back to you within 2 business hours.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={handleReset}
                  id="send-another-btn"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              /* Contact Form */
              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
                id="contact-form"
              >
                <div className="contact-form__header">
                  <h2 className="contact-form__title">Send Us a Message</h2>
                  <p className="contact-form__subtitle">
                    Fill in the form below and we'll be in touch shortly.
                  </p>
                </div>

                {/* Row 1: Name + Email */}
                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label className="contact-form__label" htmlFor="fullName">
                      Full Name <span className="contact-form__required">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`contact-form__input ${errors.fullName ? 'contact-form__input--error' : ''}`}
                      placeholder="John Smith"
                      autoComplete="name"
                    />
                    {errors.fullName && (
                      <span className="contact-form__error" role="alert">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="contact-form__group">
                    <label className="contact-form__label" htmlFor="email">
                      Email Address <span className="contact-form__required">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
                      placeholder="john@company.com"
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className="contact-form__error" role="alert">{errors.email}</span>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone + Subject */}
                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label className="contact-form__label" htmlFor="phone">
                      Phone Number <span className="contact-form__optional">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`contact-form__input ${errors.phone ? 'contact-form__input--error' : ''}`}
                      placeholder="+1 (555) 000-0000"
                      autoComplete="tel"
                    />
                    {errors.phone && (
                      <span className="contact-form__error" role="alert">{errors.phone}</span>
                    )}
                  </div>

                  <div className="contact-form__group">
                    <label className="contact-form__label" htmlFor="subject">
                      Subject <span className="contact-form__required">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`contact-form__input contact-form__select ${errors.subject ? 'contact-form__input--error' : ''}`}
                    >
                      <option value="">Select a subject...</option>
                      <option value="new-project">New Project Inquiry</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="support">Technical Support</option>
                      <option value="careers">Careers & Jobs</option>
                      <option value="general">General Inquiry</option>
                    </select>
                    {errors.subject && (
                      <span className="contact-form__error" role="alert">{errors.subject}</span>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="contact-form__group">
                  <label className="contact-form__label" htmlFor="message">
                    Your Message <span className="contact-form__required">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`contact-form__input contact-form__textarea ${errors.message ? 'contact-form__input--error' : ''}`}
                    placeholder="Tell us about your project, timeline, and budget..."
                    rows={6}
                  />
                  <div className="contact-form__char-count">
                    {formData.message.length} characters
                  </div>
                  {errors.message && (
                    <span className="contact-form__error" role="alert">{errors.message}</span>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn btn-primary contact-form__submit"
                  disabled={isSubmitting}
                  id="contact-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <span className="contact-form__spinner" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
