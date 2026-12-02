import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Phone, EnvelopeSimple, MapPin } from '@phosphor-icons/react';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { FieldLabel, FieldHint, FieldError, Input, Select, Textarea, fieldErrorClass } from '../ui/Field';
import { EASE_OUT } from '../../lib/motion';
import { api } from '../../lib/api';

type Status = 'idle' | 'submitting' | 'success';

type FieldErrors = Partial<Record<'name' | 'staffId' | 'message', string>>;

/** Pure validation, independent of the native `required` attribute — this is
 * what actually blocks submission and drives the inline, GESOPS-voiced error
 * copy, rather than leaving a bad submit to the browser's generic bubble. */
function validate(form: HTMLFormElement): FieldErrors {
  const data = new FormData(form);
  const errors: FieldErrors = {};
  if (!String(data.get('name') ?? '').trim()) errors.name = 'Enter your full name.';
  if (!String(data.get('staffId') ?? '').trim()) errors.staffId = 'Enter your staff ID or SSNIT number so we can find your record.';
  if (!String(data.get('message') ?? '').trim()) errors.message = 'Let us know what you need help with.';
  return errors;
}

const contactItems = [
  { Icon: Phone, href: 'tel:+233596921135', title: '059 692 1135', subtitle: 'Mon-Fri, 09:00-17:00' },
  { Icon: EnvelopeSimple, href: 'mailto:enquiries@gespensions.com.gh', title: 'enquiries@gespensions.com.gh', subtitle: 'We respond within 1 business day' },
];

/**
 * Morphing submit button: idle -> submitting -> success. AnimatePresence
 * crossfades the content with a subtle blur mask so the two states blend
 * instead of visibly swapping — Emil's "blur bridges an imperfect crossfade" trick.
 */
function SubmitButton({ status }: { status: Status }) {
  return (
    <Button type="submit" disabled={status !== 'idle'} className="relative w-full overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'idle' && (
          <motion.span
            key="idle"
            className="inline-flex items-center gap-2"
            initial={{ opacity: 0, filter: 'blur(2px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(2px)' }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            Submit Ticket
          </motion.span>
        )}
        {status === 'submitting' && (
          <motion.span
            key="submitting"
            className="inline-flex items-center gap-2"
            initial={{ opacity: 0, filter: 'blur(2px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(2px)' }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Submitting&hellip;
          </motion.span>
        )}
        {status === 'success' && (
          <motion.span
            key="success"
            className="inline-flex items-center gap-2"
            initial={{ opacity: 0, filter: 'blur(2px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(2px)' }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            Ticket Submitted
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
}

export function Support() {
  const [status, setStatus] = useState<Status>('idle');
  const [reference, setReference] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const [submitError, setSubmitError] = useState<string | null>(null);

  /** Saves a real ticket through api/tickets.php; the reference shown on
   * success is the one stored in the database and listed in the admin panel. */
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== 'idle') return;
    const form = e.currentTarget;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;
    const data = new FormData(form);
    setStatus('submitting');
    try {
      const res = await api.post<{ reference: string }>('tickets.php', {
        full_name: String(data.get('name') ?? '').trim(),
        staff_id: String(data.get('staffId') ?? '').trim(),
        enquiry_type: String(data.get('topic') ?? ''),
        message: String(data.get('message') ?? '').trim(),
        website: String(data.get('website') ?? ''),
      });
      setReference(res.reference);
      setStatus('success');
    } catch (err) {
      setSubmitError((err as Error).message || 'We couldn’t submit your ticket. Please try again.');
      setStatus('idle');
    }
  }

  /** Clears a field's error the moment it has content again, so the message
   * doesn't linger and nag once the user has actually fixed it. */
  function clearErrorIfFilled(field: keyof FieldErrors, value: string) {
    if (errors[field] && value.trim()) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function reset() {
    formRef.current?.reset();
    setErrors({});
    setSubmitError(null);
    setStatus('idle');
  }

  return (
    <section id="support" className="bg-brand-950 py-28 lg:py-36">
      <Container size="wide" className="grid items-start gap-16 lg:grid-cols-2">
        <Reveal>
          <h2 className="mb-5 font-display text-5xl font-bold tracking-[-0.02em] text-white sm:text-6xl">Talk to our support team</h2>
          <p className="mb-10 text-lg leading-relaxed text-brand-200">
            Whether it&rsquo;s a question about your statement, a claim in progress, or a general enquiry, reach us directly or raise a ticket for tracked support.
          </p>
          <div className="space-y-5 border-t-2 border-white/20 pt-6">
            {contactItems.map((item) => (
              <a key={item.title} href={item.href} className="group flex items-start gap-3 transition-colors duration-150 ease-emil-out">
                <item.Icon size={18} weight="bold" className="mt-0.5 shrink-0 text-brand-400 transition-colors duration-150 ease-emil-out group-hover:text-brand-200" aria-hidden="true" />
                <div>
                  <div className="font-medium text-white group-hover:text-brand-200">{item.title}</div>
                  <div className="mt-0.5 text-xs text-brand-300">{item.subtitle}</div>
                </div>
              </a>
            ))}
            <div className="flex items-start gap-3">
              <MapPin size={18} weight="bold" className="mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />
              <div>
                <div className="font-medium text-white">GESOPS Trust Building</div>
                <div className="mt-0.5 text-xs text-brand-300">1B Sixth Circular Rd, Cantonments, Accra</div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="rounded-lg bg-white p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {status !== 'success' ? (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }}>
                  <h3 className="mb-1 font-display text-lg font-bold text-brand-950">Raise a Support Ticket</h3>
                  <p className="mb-5 text-sm text-gray-500">Get a tracked reference number for your enquiry or claim.</p>
                  <form ref={formRef} className="relative space-y-4" noValidate onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="full-name">Full Name</FieldLabel>
                        <Input
                          id="full-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'full-name-error' : undefined}
                          className={fieldErrorClass(Boolean(errors.name))}
                          onChange={(e) => clearErrorIfFilled('name', e.target.value)}
                        />
                        {errors.name && <FieldError id="full-name-error">{errors.name}</FieldError>}
                      </div>
                      <div>
                        <FieldLabel htmlFor="staff-id">Staff ID / SSNIT No.</FieldLabel>
                        <Input
                          id="staff-id"
                          name="staffId"
                          type="text"
                          autoComplete="off"
                          aria-invalid={Boolean(errors.staffId)}
                          aria-describedby="staff-id-hint"
                          className={fieldErrorClass(Boolean(errors.staffId))}
                          onChange={(e) => clearErrorIfFilled('staffId', e.target.value)}
                        />
                        {errors.staffId ? (
                          <FieldError id="staff-id-hint">{errors.staffId}</FieldError>
                        ) : (
                          <FieldHint id="staff-id-hint">Helps us find your record quickly.</FieldHint>
                        )}
                      </div>
                    </div>
                    <div>
                      <FieldLabel htmlFor="topic">Enquiry Type</FieldLabel>
                      <Select id="topic" name="topic">
                        <option>Statement Request</option>
                        <option>Claim Status</option>
                        <option>Portal Access Issue</option>
                        <option>General Enquiry</option>
                      </Select>
                    </div>
                    <div>
                      <FieldLabel htmlFor="message">Message</FieldLabel>
                      <Textarea
                        id="message"
                        name="message"
                        rows={3}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={fieldErrorClass(Boolean(errors.message))}
                        onChange={(e) => clearErrorIfFilled('message', e.target.value)}
                      />
                      {errors.message && <FieldError id="message-error">{errors.message}</FieldError>}
                    </div>
                    {/* Honeypot: hidden from people and assistive tech, filled only by bots. */}
                    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>
                    {submitError && (
                      <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
                        {submitError} You can also call us on{' '}
                        <a href="tel:+233596921135" className="font-semibold underline underline-offset-2">059 692 1135</a>.
                      </div>
                    )}
                    <SubmitButton status={status} />
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  role="status"
                  aria-live="polite"
                  className="py-6 text-center"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-950">Ticket Received</h3>
                  <p className="mt-1 text-sm text-gray-500">Your reference number is</p>
                  <p className="mt-1 select-all font-display text-2xl font-bold tracking-wide text-brand-700">{reference}</p>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
                    Keep this number. Quote it if you call or email us about this request.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 text-sm font-semibold text-brand-700 transition-colors duration-150 ease-emil-out hover:text-brand-800"
                  >
                    Submit another ticket
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
