import { useState, type FormEvent } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext.tsx';
import type { ContactMethod, InquiryProjectType } from '../../types/domain.ts';

interface ContactFormProps {
  defaultProjectType?: InquiryProjectType;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: InquiryProjectType;
  contactMethod: ContactMethod;
  areaEstimate: string;
  description: string;
}

export function ContactForm({ defaultProjectType = 'interior' }: ContactFormProps) {
  const { t, locale } = useI18n();
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    projectType: defaultProjectType,
    contactMethod: 'telegram',
    areaEstimate: '',
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<number | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = t.contact.validation.name;
    }
    if (form.phone.trim().length < 7) {
      next.phone = t.contact.validation.phone;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t.contact.validation.email;
    }
    if (form.description.trim().length < 10) {
      next.description = t.contact.validation.description;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          projectType: form.projectType,
          contactMethod: form.contactMethod,
          areaEstimate: form.areaEstimate.trim(),
          description: form.description.trim(),
          locale,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.inquiry?.id) {
        setServerError(payload?.error || t.contact.errorGeneric);
        return;
      }

      setConfirmedId(payload.inquiry.id);
    } catch {
      setServerError(t.contact.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmedId(null);
    setServerError(null);
    setErrors({});
    setForm({
      name: '',
      phone: '',
      email: '',
      projectType: defaultProjectType,
      contactMethod: 'telegram',
      areaEstimate: '',
      description: '',
    });
  };

  if (confirmedId !== null) {
    return (
      <div className="border border-[#D8D0C3] bg-[#FFFFFF] p-8 sm:p-10" role="status">
        <div className="inline-flex h-10 w-10 items-center justify-center border border-[#292925] text-[#292925]">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <h3 className="mt-6 font-editorial text-3xl text-[#292925]">
          {t.contact.successTitle}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#292925]/75">
          {t.contact.successBody}
        </p>
        <p className="mt-4 text-xs tracking-[0.06em] text-[#827967] tabular-nums">
          #{String(confirmedId).padStart(4, '0')}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center border border-[#292925] px-6 text-xs font-medium tracking-[0.06em] text-[#292925] transition-colors hover:bg-[#292925] hover:text-[#F5F2EC]"
        >
          {t.contact.submitAnother}
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full border-b border-[#D8D0C3] bg-transparent py-3 text-sm text-[#292925] placeholder:text-[#827967]/75 transition-colors focus:border-[#292925] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-8 border border-[#D8D0C3] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12"
    >
      <div className="flex items-baseline justify-between border-b border-[#D8D0C3] pb-5">
        <h2 className="font-editorial text-3xl text-[#292925]">
          {t.contact.formTitle}
        </h2>
      </div>

      {serverError && (
        <div
          role="alert"
          className="border border-[#7A3528]/40 bg-[#7A3528]/5 px-4 py-3 text-sm text-[#7A3528]"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
            {t.contact.nameLabel} *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={t.contact.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className={inputBase}
            required
          />
          {errors.name && <p className="mt-2 text-xs text-[#7A3528]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
            {t.contact.phoneLabel} *
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={t.contact.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} tabular-nums`}
            required
          />
          {errors.phone && <p className="mt-2 text-xs text-[#7A3528]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
            {t.contact.emailLabel} *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={t.contact.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
            required
          />
          {errors.email && <p className="mt-2 text-xs text-[#7A3528]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-area" className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
            {t.contact.areaLabel}
          </label>
          <input
            id="contact-area"
            type="text"
            value={form.areaEstimate}
            onChange={(e) => setForm({ ...form, areaEstimate: e.target.value })}
            placeholder={t.contact.areaPlaceholder}
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-type" className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
            {t.contact.projectTypeLabel}
          </label>
          <select
            id="contact-type"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value as InquiryProjectType })}
            className={`${inputBase} cursor-pointer bg-[#FFFFFF]`}
          >
            {Object.entries(t.contact.projectTypes).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
            {t.contact.contactMethodLabel}
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {(['telegram', 'phone', 'email'] as ContactMethod[]).map((method) => {
              const active = form.contactMethod === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => setForm({ ...form, contactMethod: method })}
                  aria-pressed={active}
                  className={`min-h-[40px] cursor-pointer border px-4 text-xs font-medium tracking-[0.05em] transition-colors ${
                    active
                      ? 'border-[#292925] bg-[#292925] text-[#F5F2EC]'
                      : 'border-[#D8D0C3] text-[#292925]/75 hover:border-[#292925]'
                  }`}
                >
                  {t.contact.contactMethods[method]}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div>
        <label htmlFor="contact-desc" className="block text-xs font-medium tracking-[0.05em] text-[#827967]">
          {t.contact.descriptionLabel} *
        </label>
        <textarea
          id="contact-desc"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder={t.contact.descriptionPlaceholder}
          aria-invalid={Boolean(errors.description)}
          className={`${inputBase} resize-y`}
          required
        />
        {errors.description && (
          <p className="mt-2 text-xs text-[#7A3528]">{errors.description}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#292925] px-8 text-xs font-medium tracking-[0.08em] text-[#F5F2EC] transition-colors hover:bg-[#827967] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />}
        <span>{submitting ? t.contact.submitting : t.contact.submitButton}</span>
      </button>
    </form>
  );
}
