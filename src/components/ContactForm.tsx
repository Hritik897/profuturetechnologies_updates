'use client';

import React, { useState } from 'react';

interface ContactFormProps {
  variant?: 'default' | 'compact';
}

export function ContactForm({ variant = 'default' }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setToast(null);

    try {
      const response = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, company, message }),
      });
      const result = await response.json();

      if (result.success) {
        setToast({
          type: 'success',
          text: 'Message sent successfully! We will get back to you soon.',
        });
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
      } else {
        setToast({
          type: 'error',
          text: result.error || 'Failed to send message. Please try again.',
        });
      }
    } catch {
      setToast({
        type: 'error',
        text: 'An unexpected error occurred. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {toast && (
        <div
          className={`px-4 py-3 rounded-[11px] text-sm font-semibold border ${
            toast.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
              : 'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 border-red-200 dark:border-red-500/30'
          }`}
        >
          {toast.text}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-poppins text-xs font-semibold text-[#212529] dark:text-slate-300 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="destiny-input"
          />
        </div>
        <div>
          <label className="block font-poppins text-xs font-semibold text-[#212529] dark:text-slate-300 mb-2">
            Work Email *
          </label>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@company.com"
            className="destiny-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-poppins text-xs font-semibold text-[#212529] dark:text-slate-300 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="destiny-input"
          />
        </div>
        <div>
          <label className="block font-poppins text-xs font-semibold text-[#212529] dark:text-slate-300 mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Corp"
            className="destiny-input"
          />
        </div>
      </div>

      <div>
        <label className="block font-poppins text-xs font-semibold text-[#212529] dark:text-slate-300 mb-2">
          Project Details *
        </label>
        <textarea
          name="message"
          required
          rows={variant === 'compact' ? 3 : 5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project requirements, timeline, and goals..."
          className="destiny-input resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="destiny-btn-primary w-full py-3.5 px-6 text-[15px] disabled:opacity-70"
      >
        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </form>
  );
}
