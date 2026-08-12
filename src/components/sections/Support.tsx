import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { FieldLabel, Input, Select, Textarea } from '../ui/Field';
import { EASE_OUT } from '../../lib/motion';

type Status = 'idle' | 'submitting' | 'success';

const contactItems = [
  { href: 'tel:+233596921135', title: '059 692 1135', subtitle: 'Mon – Fri, 09:00 – 17:00' },
  { href: 'mailto:enquiries@gespensions.com.gh', title: 'enquiries@gespensions.com.gh', subtitle: 'We respond within 1 business day' },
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
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('submitting');
    window.setTimeout(() => {
      setReference(`GSP-${Math.floor(100000 + Math.random() * 900000)}`);
      setStatus('success');
    }, 900);
  }

  function reset() {
    formRef.current?.reset();
    setStatus('idle');
  }

  return (
    <section id="support" className="bg-brand-950 py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-start gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-brand-300">[ We&rsquo;re Here to Help ]</span>
          <h2 className="mb-5 mt-4 font-display text-5xl font-bold tracking-tighter text-white sm:text-6xl">Talk to our support team</h2>
          <p className="mb-10 text-lg leading-relaxed text-brand-200">
            Whether it&rsquo;s a question about your statement, a claim in progress, or general enquiries &mdash; reach us directly or raise a ticket for tracked support.
          </p>
          <div className="space-y-5 border-t-2 border-white/20 pt-6">
            {contactItems.map((item) => (
              <a key={item.title} href={item.href} className="block transition-colors duration-150 ease-emil-out">
                <div className="font-medium text-white group-hover:text-brand-200">{item.title}</div>
                <div className="mt-0.5 text-xs text-brand-300">{item.subtitle}</div>
              </a>
            ))}
            <div>
              <div className="font-medium text-white">GESOPS Trust Building</div>
              <div className="mt-0.5 text-xs text-brand-300">1B Sixth Circular Rd, Cantonments, Accra</div>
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
                  <form ref={formRef} className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="full-name">Full Name</FieldLabel>
                        <Input id="full-name" name="name" type="text" autoComplete="name" required />
                      </div>
                      <div>
                        <FieldLabel htmlFor="staff-id">Staff ID / SSNIT No.</FieldLabel>
                        <Input id="staff-id" name="staffId" type="text" autoComplete="off" />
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
                      <Textarea id="message" name="message" rows={3} required />
                    </div>
                    <SubmitButton status={status} />
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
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
                  <p className="mt-1 font-display text-2xl font-bold tracking-wide text-brand-700">{reference}</p>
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
      </div>
    </section>
  );
}
