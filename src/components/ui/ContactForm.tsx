import { useId, useState, type SyntheticEvent } from 'react';

export interface ContactFormCopy {
  nameLabel: string;
  namePlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  serviceLabel: string;
  servicePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitButton: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  resetButton: string;
  errorRequired: string;
  errorEmail: string;
  errorMinMessage: string;
}

interface Props {
  copy: ContactFormCopy;
  services: Array<{ code: string; title: string }>;
  preselectedService?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ copy, services, preselectedService = '' }: Props) {
  const baseId = useId();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [ticketId, setTicketId] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = copy.errorRequired;
    if (!email.trim()) {
      next.email = copy.errorRequired;
    } else if (!EMAIL_RE.test(email.trim())) {
      next.email = copy.errorEmail;
    }
    if (message.trim().length < 15) {
      next.message = copy.errorMinMessage;
    }
    return next;
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStatus('submitting');

    // Autonomous simulated submission ready for future API/CRM integration
    window.setTimeout(() => {
      const code = `HDS-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketId(code);
      setStatus('submitted');
    }, 350);
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setService('');
    setMessage('');
    setErrors({});
    setTicketId('');
    setStatus('idle');
  };

  if (status === 'submitted') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-6 sm:p-8 dark:border-[#065F46] dark:bg-[#064E3B]/30"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#6EE7B7] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#047857] dark:border-[#047857] dark:bg-[#111116] dark:text-[#6EE7B7]">
          <span aria-hidden="true">●</span>
          <span>REF: {ticketId}</span>
        </div>
        <h3 className="font-display text-xl font-semibold text-[#0F172A] dark:text-[#FAFAFA]">{copy.successTitle}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#334155] dark:text-[#D4D4D8]">{copy.successBody}</p>
        <div className="mt-6">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] shadow-xs transition-colors hover:bg-[#F8FAFC] dark:border-[#3F3F46] dark:bg-[#111116] dark:text-[#FAFAFA] dark:hover:bg-[#18181F]"
          >
            {copy.resetButton}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-name`} className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#FAFAFA]">
            {copy.nameLabel} <span className="text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
            className="w-full min-h-[44px] rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-[#3F3F46] dark:bg-[#18181F] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA] dark:focus:border-[#60A5FA]"
          />
          {errors.name && (
            <p id={`${baseId}-name-err`} role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${baseId}-company`} className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#FAFAFA]">
            {copy.companyLabel}
          </label>
          <input
            id={`${baseId}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={copy.companyPlaceholder}
            className="w-full min-h-[44px] rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-[#3F3F46] dark:bg-[#18181F] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA] dark:focus:border-[#60A5FA]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-email`} className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#FAFAFA]">
            {copy.emailLabel} <span className="text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
            className="w-full min-h-[44px] rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-[#3F3F46] dark:bg-[#18181F] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA] dark:focus:border-[#60A5FA]"
          />
          {errors.email && (
            <p id={`${baseId}-email-err`} role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${baseId}-service`} className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#FAFAFA]">
            {copy.serviceLabel}
          </label>
          <select
            id={`${baseId}-service`}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full min-h-[44px] rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none dark:border-[#3F3F46] dark:bg-[#18181F] dark:text-[#FAFAFA] dark:focus:border-[#60A5FA]"
          >
            <option value="">{copy.servicePlaceholder}</option>
            {services.map((srv) => (
              <option key={srv.code} value={srv.code}>
                {srv.code} — {srv.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${baseId}-message`} className="mb-2 block text-sm font-medium text-[#0F172A] dark:text-[#FAFAFA]">
          {copy.messageLabel} <span className="text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true">*</span>
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-msg-err` : undefined}
          className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-[#3F3F46] dark:bg-[#18181F] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA] dark:focus:border-[#60A5FA]"
        />
        {errors.message && (
          <p id={`${baseId}-msg-err`} role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? copy.submitting : copy.submitButton}
      </button>
    </form>
  );
}
