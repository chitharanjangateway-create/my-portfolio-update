import React, { useState } from 'react';
import { developerInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${developerInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          payload.error ||
            'The email delivery service returned an error. Please try again or email directly.'
        );
      }

      setStatus({
        type: 'success',
        text:
          payload.message ||
          'Your message has been delivered successfully. Thank you for reaching out!',
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      const isNetworkFailure = err instanceof TypeError;
      setStatus({
        type: 'error',
        text: isNetworkFailure
          ? 'Could not reach the contact backend server. Start the backend server with configured SMTP credentials or send directly via your email client below.'
          : err.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-block contact-section" ref={sectionRef}>
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <i className="bi bi-envelope-paper" aria-hidden="true" />
            <span>Contact</span>
          </span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span> &amp; Build Together
          </h2>
          <p className="section-subtitle">
            Reach out for senior full-stack engineering roles, backend architecture discussions, or
            cloud-native collaborations.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="glass-card contact-info-card h-100">
              <h3 className="contact-card-title">Direct Contact Details</h3>
              <p className="contact-card-sub">
                Available through phone, email, LinkedIn, and GitHub.
              </p>

              <div className="contact-links-stack">
                <a href={developerInfo.phoneHref} className="contact-info-item">
                  <div className="contact-item-icon">
                    <i className="bi bi-telephone-fill" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-item-label">Phone</div>
                    <div className="contact-item-value">{developerInfo.phone}</div>
                  </div>
                </a>

                <a href={developerInfo.emailHref} className="contact-info-item">
                  <div className="contact-item-icon">
                    <i className="bi bi-envelope-fill" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-item-label">Email</div>
                    <div className="contact-item-value">{developerInfo.email}</div>
                  </div>
                </a>

                <a
                  href={developerInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-item"
                >
                  <div className="contact-item-icon">
                    <i className="bi bi-linkedin" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-item-label">LinkedIn</div>
                    <div className="contact-item-value">linkedin.com/in/chitharanjan-b-037a07246</div>
                  </div>
                </a>

                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-item"
                >
                  <div className="contact-item-icon">
                    <i className="bi bi-github" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="contact-item-label">GitHub</div>
                    <div className="contact-item-value">github.com/chithu770</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="glass-card contact-form-card h-100">
              <h3 className="contact-card-title">Send a Message</h3>
              <p className="contact-card-sub">
                Messages are submitted to the backend mail endpoint for real email delivery.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contact-name" className="form-label custom-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={`form-control custom-input ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contact-email" className="form-label custom-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`form-control custom-input ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-subject" className="form-label custom-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      className={`form-control custom-input ${errors.subject ? 'is-invalid' : ''}`}
                      placeholder="Role opportunity or project inquiry"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                    {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message" className="form-label custom-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      className={`form-control custom-input ${errors.message ? 'is-invalid' : ''}`}
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                    {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                  </div>
                </div>

                {status.type === 'success' && (
                  <div className="contact-alert alert-success-custom mt-3" role="status">
                    <i className="bi bi-check-circle-fill" aria-hidden="true" />
                    <span>{status.text}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div className="contact-alert alert-error-custom mt-3" role="alert">
                    <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" />
                    <div>
                      <div>{status.text}</div>
                      <a href={buildMailtoHref()} className="direct-mailto-link mt-2">
                        <i className="bi bi-envelope-arrow-up" aria-hidden="true" />
                        <span>Open in Email Client ({developerInfo.email})</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <button
                    type="submit"
                    className="btn-gradient"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm"
                          role="status"
                          aria-hidden="true"
                        />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <i className="bi bi-send-fill" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <a href={buildMailtoHref()} className="btn-glass">
                    <i className="bi bi-envelope" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
