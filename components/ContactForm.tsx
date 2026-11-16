'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { siteContent } from '@/content/site-content';
import { cn } from '@/lib/utils';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  business: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const VALID_BUSINESS_VALUES = new Set<string>(
  siteContent.contactPage.form.businessOptions.map((opt) => opt.value)
);

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }

  if (!values.business || !VALID_BUSINESS_VALUES.has(values.business)) {
    errors.business = 'Please select which business your enquiry is for.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a brief message (at least 10 characters).';
  }

  return errors;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const businessQuery = searchParams.get('business') ?? '';
  const queryBusiness = VALID_BUSINESS_VALUES.has(businessQuery)
    ? businessQuery
    : 'ecosystem';

  const [values, setValues] = useState<Omit<FormValues, 'business'> & { business: string | null }>({
    name: '',
    email: '',
    phone: '',
    business: null,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedBusiness = values.business ?? queryBusiness;

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm({
      ...values,
      business: selectedBusiness,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setValues({
      name: '',
      email: '',
      phone: '',
      business: null,
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  }

  const { form } = siteContent.contactPage;

  if (submitted) {
    const selectedBusinessLabel =
      form.businessOptions.find((opt) => opt.value === selectedBusiness)
        ?.label ?? selectedBusiness;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[var(--accent-text)]"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              {form.successTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {form.successMessage}
            </p>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 text-sm text-[var(--text-secondary)]">
              <p>
                <span className="font-semibold text-[var(--text-primary)]">
                  Venture:
                </span>{' '}
                {selectedBusinessLabel}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-[var(--text-primary)]">
                  From:
                </span>{' '}
                {values.name} ({values.email})
              </p>
            </div>
            <div className="pt-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                {form.resetLabel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Full Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
        >
          {form.nameLabel}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder={form.namePlaceholder}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={cn(
            'min-h-[44px] w-full rounded-lg border bg-[var(--surface-page)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-neutral-400',
            errors.name
              ? 'border-red-600'
              : 'border-[var(--border-subtle)] hover:border-neutral-400'
          )}
        />
        {errors.name ? (
          <p
            id="contact-name-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.name}</span>
          </p>
        ) : null}
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
          >
            {form.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder={form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={cn(
              'min-h-[44px] w-full rounded-lg border bg-[var(--surface-page)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-neutral-400',
              errors.email
                ? 'border-red-600'
                : 'border-[var(--border-subtle)] hover:border-neutral-400'
            )}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
          >
            {form.phoneLabel}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder={form.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={cn(
              'min-h-[44px] w-full rounded-lg border bg-[var(--surface-page)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-neutral-400',
              errors.phone
                ? 'border-red-600'
                : 'border-[var(--border-subtle)] hover:border-neutral-400'
            )}
          />
          {errors.phone ? (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          ) : null}
        </div>
      </div>

      {/* Business Selector */}
      <div>
        <label
          htmlFor="contact-business"
          className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
        >
          {form.businessLabel}
        </label>
        <select
          id="contact-business"
          name="business"
          value={selectedBusiness}
          onChange={(e) => handleChange('business', e.target.value)}
          aria-invalid={Boolean(errors.business)}
          aria-describedby={
            errors.business ? 'contact-business-error' : undefined
          }
          className={cn(
            'min-h-[44px] w-full rounded-lg border bg-[var(--surface-page)] px-3.5 py-2.5 text-base text-[var(--text-primary)]',
            errors.business
              ? 'border-red-600'
              : 'border-[var(--border-subtle)] hover:border-neutral-400'
          )}
        >
          {form.businessOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.business ? (
          <p
            id="contact-business-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.business}</span>
          </p>
        ) : null}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]"
        >
          {form.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder={form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(
            'w-full rounded-lg border bg-[var(--surface-page)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-neutral-400',
            errors.message
              ? 'border-red-600'
              : 'border-[var(--border-subtle)] hover:border-neutral-400'
          )}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary" size="lg">
          {form.submitLabel}
        </Button>
      </div>
    </form>
  );
}
