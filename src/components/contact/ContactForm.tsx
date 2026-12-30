import { useEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { flushSync } from 'react-dom';
import type copy from '../../i18n/views/contact.ts';
import { fields, problemIn, type Field, type Problem, type Values } from '../../lib/contact-fields.ts';

interface Props {
  text: (typeof copy)['it'];
  privacyHref: string;
}

type Status = 'editing' | 'sending' | 'sent' | 'failed' | 'limited';

const empty: Values = { name: '', email: '', message: '', privacy: false };
const card =
  '@container flex flex-col rounded-general bg-panel px-5 py-6 shadow-[0_12px_32px_light-dark(#05122e38,transparent)] desk:p-12';
const control =
  'w-full rounded-xl border border-text/35 bg-page p-4 text-base leading-6 placeholder:text-text/65 aria-invalid:border-2 aria-invalid:border-error';
const errorText = 'text-sm leading-5 font-semibold text-error';
const arrow = <span aria-hidden="true">→</span>;

export default function ContactForm({ text, privacyHref }: Props) {
  const [values, setValues] = useState(empty);
  const [problems, setProblems] = useState<Partial<Record<Field, Problem>>>({});
  const [status, setStatus] = useState<Status>('editing');
  const [ready, setReady] = useState(false);
  const busy = useRef(false);
  const trap = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const sentTitle = useRef<HTMLHeadingElement>(null);
  const sending = status === 'sending';
  const failure = status === 'failed' ? text.failed : status === 'limited' ? text.tooMany : '';

  useEffect(() => setReady(true), []);

  const focusField = (field: Field) => {
    const element = form.current?.querySelector<HTMLElement>(`[name="${field}"]`);
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: 'center' });
  };

  const showProblems = (found: Partial<Record<Field, Problem>>) => {
    flushSync(() => {
      setProblems(found);
      setStatus('editing');
    });
    const first = fields.find((field) => found[field]);
    if (first) focusField(first);
  };

  const showFailure = (next: 'failed' | 'limited') => {
    flushSync(() => setStatus(next));
    if (document.activeElement === document.body) button.current?.focus({ preventScroll: true });
  };

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy.current) return;

    const found: Partial<Record<Field, Problem>> = {};
    for (const field of fields) {
      const problem = problemIn(field, values[field]);
      if (problem) found[field] = problem;
    }
    if (Object.keys(found).length) return showProblems(found);

    busy.current = true;
    setProblems({});
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, website: trap.current?.value ?? '' }),
        signal: AbortSignal.timeout(45_000),
      });
      if (response.ok) {
        flushSync(() => {
          setValues(empty);
          setStatus('sent');
        });
        sentTitle.current?.focus();
      } else if (response.status === 400) {
        const { fields: rejected } = (await response.json()) as { fields: Field[] };
        if (!rejected.length) throw new Error('rejected');
        showProblems(Object.fromEntries(rejected.map((field) => [field, problemIn(field, values[field]) ?? field])));
      } else {
        showFailure(response.status === 429 ? 'limited' : 'failed');
      }
    } catch {
      showFailure('failed');
    } finally {
      busy.current = false;
    }
  };

  const restart = () => {
    flushSync(() => setStatus('editing'));
    focusField('name');
  };

  const change = (field: Field, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }));
    setProblems((current) => ({ ...current, [field]: undefined }));
  };

  const bind = (field: Exclude<Field, 'privacy'>) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    readOnly: sending,
    required: true,
    'aria-invalid': problems[field] ? true : undefined,
    'aria-describedby': problems[field] ? `contact-${field}-error` : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(field, event.target.value),
  });

  const error = (field: Field) => {
    const problem = problems[field];
    return (
      problem && (
        <p id={`contact-${field}-error`} className={errorText}>
          {text.errors[problem]}
        </p>
      )
    );
  };

  const label = (field: Exclude<Field, 'privacy'>) => (
    <label htmlFor={`contact-${field}`} className="text-base leading-6 font-semibold">
      {text[field]}
    </label>
  );

  return (
    <>
      <p role="status" className="sr-only">
        {sending ? text.sending : status === 'sent' ? text.sentTitle : ''}
      </p>
      {status === 'sent' ? (
        <div className={`${card} items-start gap-4`}>
          <h2 ref={sentTitle} tabIndex={-1} className="font-mono text-2xl leading-8 font-extrabold desk:text-3xl desk:leading-9">
            {text.sentTitle}
          </h2>
          <p className="text-lg leading-7 opacity-80">{text.sentText}</p>
          <button type="button" onClick={restart} className="min-h-11 cursor-pointer text-left font-bold text-[light-dark(var(--color-ink),var(--color-accent))]">
            {text.again} {arrow}
          </button>
        </div>
      ) : (
        <form ref={form} method="post" noValidate onSubmit={submit} aria-busy={sending} className={`${card} gap-6`}>
          <div className="grid items-start gap-6 @lg:grid-cols-2">
            <div className="flex flex-col gap-2">
              {label('name')}
              <input {...bind('name')} type="text" autoComplete="name" placeholder={text.namePlaceholder} className={`${control} h-14`} />
              {error('name')}
            </div>
            <div className="flex flex-col gap-2">
              {label('email')}
              <input {...bind('email')} type="email" autoComplete="email" placeholder={text.emailPlaceholder} className={`${control} h-14`} />
              {error('email')}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {label('message')}
            <textarea {...bind('message')} placeholder={text.messagePlaceholder} className={`${control} h-48 resize-y`} />
            {error('message')}
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-3 py-3">
              <span className="relative grid size-6 shrink-0">
                <input
                  id="contact-privacy"
                  name="privacy"
                  type="checkbox"
                  required
                  checked={values.privacy}
                  disabled={sending}
                  aria-invalid={problems.privacy ? true : undefined}
                  aria-describedby={problems.privacy ? 'contact-privacy-error' : undefined}
                  onChange={(event) => change('privacy', event.target.checked)}
                  className="peer col-start-1 row-start-1 size-6 cursor-pointer appearance-none rounded-md border-[1.5px] border-text/45 bg-page checked:border-accent checked:bg-accent aria-invalid:border-2 aria-invalid:border-error"
                />
                <span aria-hidden="true" className="pointer-events-none invisible col-start-1 row-start-1 self-center justify-self-center text-base font-bold text-ink peer-checked:visible">
                  ✓
                </span>
              </span>
              <p className="text-base leading-6">
                <label htmlFor="contact-privacy" className="cursor-pointer">
                  {text.consent}
                </label>{' '}
                <a href={privacyHref} target="_blank" rel="noopener" className="underline underline-offset-4">
                  {text.privacyLink}
                  <span className="sr-only"> {text.newTab}</span>
                </a>
                .
              </p>
            </div>
            {error('privacy')}
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
            <label>
              {text.trap}
              <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div role="alert" className="empty:hidden">
            {failure && <p className="text-base leading-6 font-semibold text-error">{failure}</p>}
          </div>
          <button ref={button} type="submit" disabled={!ready || sending} className={`btn @lg:self-start ${sending ? 'cursor-wait! opacity-50' : ''}`}>
            {sending ? text.sending : failure ? text.retry : text.send} {arrow}
          </button>
        </form>
      )}
    </>
  );
}
