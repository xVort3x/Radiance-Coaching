import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Brain,
  CalendarDays,
  CircleAlert,
  Clock,
  HeartCrack,
  LoaderCircle,
  Sprout,
  Sunrise,
  UserPlus,
  Video,
} from 'lucide-react';
import { WEBINAR_STEPS, WEBINAR_TOPICS } from '../../config/content';
import { SITE, TIME, WEBINAR, homeHref, legalHref } from '../../config/site';
import { formatLocalTime, localDiffers, userZone } from '../../lib/dates';
import { isEmail } from '../../lib/validation';
import { submitWebinarSignup } from '../../services/booking';
import { AnimatedCheck } from '../booking/Confirmation';
import Logo from '../art/Logo';
import Button from '../ui/Button';
import Container from '../ui/Container';
import ThemeToggle from '../ui/ThemeToggle';

const EASE = [0.22, 1, 0.36, 1];
const ICONS = { breaks: HeartCrack, trauma: Brain, wounds: Sprout, through: Sunrise };
const EMPTY = { name: '', email: '', website: '' };

// Sessions that have not finished yet. Once the last one has ended, sign-ups close.
const upcomingSessions = () => WEBINAR.sessions.filter((s) => new Date(s.end).getTime() > Date.now());

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

// The sign-up page for the free webinars, reached from /webinar/.
export default function WebinarPage() {
  const reduce = useReducedMotion();
  const heading = useRef(null);
  const arrivedClosed = useRef(upcomingSessions().length === 0);
  const [upcoming] = useState(upcomingSessions);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(upcoming.length === 0 ? 'closed' : 'idle'); // idle | sending | sent | failed | closed
  const [done, setDone] = useState(null); // { name, email, emailed }

  useEffect(() => {
    const previous = document.title;
    document.title = `Free ${WEBINAR.title} webinar series | ${SITE.name}`;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
    return () => {
      document.title = previous;
    };
  }, []);

  // The confirmation appears only after the form has faded out, so focus moves to it when it mounts.
  const focusDone = useCallback((node) => node?.focus({ preventScroll: true }), []);

  // The poster's drawn button takes people to the form.
  const goToForm = (event) => {
    const field = document.getElementById('webinar-name');
    if (!field) return;
    event.preventDefault();
    field.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    field.focus({ preventScroll: true });
  };

  const update = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!isEmail(values.email)) next.email = 'Please enter a valid email address.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.getElementById(`webinar-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    const name = values.name.trim();
    const email = values.email.trim();
    try {
      const result = await submitWebinarSignup({ name, email, website: values.website });
      setDone({ name, email, emailed: result.emailed });
      setValues(EMPTY);
      setStatus('sent');
    } catch (error) {
      setStatus(error?.code === 'closed' ? 'closed' : 'failed');
    }
  };

  // For visitors in another time zone: what 7 to 9 pm East Africa Time is on their own clock.
  const first = upcoming[0];
  const firstStart = first ? new Date(first.start) : null;
  const showLocal = firstStart && localDiffers(firstStart);
  const sending = status === 'sending';
  const stagger = reduce ? undefined : { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };

  return (
    <>
      <header className="border-b border-moss-200 bg-mist-100">
        <Container className="flex items-center justify-between py-4">
          <a href={homeHref} aria-label={`${SITE.name}, back to the home page`}>
            <Logo />
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href={homeHref} className="inline-flex items-center gap-2 text-[0.95rem] text-moss-800 hover:text-moss-600">
              <ArrowLeft size={18} aria-hidden="true" /> Back to the website
            </a>
          </div>
        </Container>
      </header>

      <main id="main" className="py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-x-20 lg:gap-y-16">
          <motion.div
            className="relative z-10 lg:col-start-1"
            variants={stagger}
            initial={reduce ? false : 'hidden'}
            animate="show"
          >
            <motion.p
              variants={reduce ? undefined : item}
              className="inline-flex rounded-full bg-moss-100 px-4 py-1.5 text-sm font-medium text-moss-800"
            >
              Free webinar series
            </motion.p>
            <motion.h1
              variants={reduce ? undefined : item}
              ref={heading}
              tabIndex={-1}
              className="mt-5 text-4xl leading-[1.1] text-fig-900 outline-none sm:text-5xl"
            >
              {WEBINAR.title}
            </motion.h1>
            <motion.p variants={reduce ? undefined : item} className="mt-5 max-w-xl text-lg text-fig-700">
              {WEBINAR.tagline}
            </motion.p>

            <motion.dl variants={reduce ? undefined : item} className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="grid grid-cols-[auto_1fr] gap-x-3 rounded-2xl border border-moss-200 bg-surface px-5 py-4">
                <CalendarDays size={22} strokeWidth={1.6} className="row-span-2 mt-1 text-moss-700" aria-hidden="true" />
                <dt className="text-sm text-fig-600">Dates</dt>
                <dd className="text-lg font-medium text-fig-900">{WEBINAR.datesText}</dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-x-3 rounded-2xl border border-moss-200 bg-surface px-5 py-4">
                <Clock size={22} strokeWidth={1.6} className="row-span-2 mt-1 text-moss-700" aria-hidden="true" />
                <dt className="text-sm text-fig-600">Time</dt>
                <dd className="text-lg font-medium text-fig-900">{WEBINAR.timeText} {TIME.label}</dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-x-3 rounded-2xl border border-moss-200 bg-surface px-5 py-4">
                <Video size={22} strokeWidth={1.6} className="row-span-2 mt-1 text-moss-700" aria-hidden="true" />
                <dt className="text-sm text-fig-600">Where</dt>
                <dd className="text-lg font-medium text-fig-900">Online, on Google Meet</dd>
              </div>
            </motion.dl>
            {showLocal && (
              <motion.p variants={reduce ? undefined : item} className="mt-3 text-[0.95rem] text-fig-700">
                On your own clock that is {formatLocalTime(firstStart)} to{' '}
                {formatLocalTime(new Date(first.end))} ({userZone().replace(/_/g, ' ')}).
              </motion.p>
            )}

            <motion.div variants={reduce ? undefined : item} className="mt-10">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' && done ? (
                  <motion.div
                    key="sent"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                    className="rounded-[2rem] border border-moss-200 bg-mist-50 p-6 sm:p-10"
                  >
                    <div className="flex items-center gap-4">
                      <AnimatedCheck />
                      <h2 ref={focusDone} tabIndex={-1} className="text-2xl text-fig-900 outline-none">
                        You’re registered
                      </h2>
                    </div>
                    <p role="status" className="mt-5 max-w-xl text-lg text-fig-700">
                      {done.emailed
                        ? `Thank you, ${done.name.split(/\s+/)[0]}. We’ve sent a confirmation to ${done.email} with your Google Meet link and the dates. If you don’t see it within a few minutes, please check your spam folder.`
                        : `Thank you, ${done.name.split(/\s+/)[0]}. You’re on the list. ${SITE.coachFirstName} will email your Google Meet link to ${done.email} before the first session.`}
                    </p>
                    <Button as="a" href={homeHref} variant="secondary" size="lg" className="mt-8">
                      Back to the website
                    </Button>
                  </motion.div>
                ) : status === 'closed' ? (
                  <motion.div
                    key="closed"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                    className="rounded-[2rem] border border-moss-200 bg-mist-50 p-6 sm:p-10"
                  >
                    <h2
                      ref={arrivedClosed.current ? undefined : focusDone}
                      tabIndex={-1}
                      className="text-2xl text-fig-900 outline-none"
                    >
                      Sign-ups have closed
                    </h2>
                    <p role="status" className="mt-3 max-w-xl text-fig-700">
                      This webinar series has finished. Thank you for your interest. To hear about the next one, write to{' '}
                      <a className="underline" href={`mailto:${SITE.email}`}>
                        {SITE.email}
                      </a>
                      .
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                    className="relative rounded-[2rem] border border-moss-200 bg-mist-50 p-6 sm:p-10"
                    aria-labelledby="webinar-form-title"
                  >
                    <h2 id="webinar-form-title" className="text-2xl text-fig-900">
                      Save your seat
                    </h2>
                    <p className="mt-2 max-w-xl text-fig-700">
                      Sign up with your name and email. We’ll send you a confirmation with the Google Meet link.
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="webinar-name" className="mb-2 block text-sm font-medium text-fig-800">
                          Your name
                        </label>
                        <input
                          id="webinar-name"
                          className="field"
                          autoComplete="name"
                          value={values.name}
                          onChange={update('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'webinar-name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="webinar-name-error" className="mt-2 text-sm text-err-icon">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="webinar-email" className="mb-2 block text-sm font-medium text-fig-800">
                          Email address
                        </label>
                        <input
                          id="webinar-email"
                          type="email"
                          className="field"
                          autoComplete="email"
                          value={values.email}
                          onChange={update('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'webinar-email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="webinar-email-error" className="mt-2 text-sm text-err-icon">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Hidden from people. Automated spam fills it in, and the booking helper then ignores the sign-up. */}
                    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                      <label htmlFor="webinar-website">Leave this empty</label>
                      <input
                        id="webinar-website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={update('website')}
                      />
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button type="submit" size="lg" disabled={sending}>
                        {sending ? (
                          <LoaderCircle size={20} className="animate-spin" aria-hidden="true" />
                        ) : (
                          <UserPlus size={19} aria-hidden="true" />
                        )}
                        Sign up
                      </Button>

                      <div role="status" aria-live="polite" className="text-[0.95rem]">
                        {status === 'failed' && (
                          <p className="flex items-start gap-2 text-err-icon">
                            <CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                            <span>
                              The sign-up did not go through. Please try again, or email{' '}
                              <a className="underline" href={`mailto:${SITE.email}`}>
                                {SITE.email}
                              </a>{' '}
                              and we will add you.
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-6 text-sm text-fig-600">
                      By signing up you agree that we may email you about this webinar series. Read our{' '}
                      <a className="underline" href={legalHref('privacy')} target="_blank" rel="noopener noreferrer">
                        privacy policy
                      </a>
                      . It opens in a new tab.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-sm lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-start lg:sticky lg:top-8"
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 40, rotate: 2.5, scale: 0.97 },
                  animate: { opacity: 1, y: 0, rotate: 0, scale: 1 },
                  transition: { duration: 1.1, ease: EASE, delay: 0.25 },
                })}
          >
            <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-sun-200 opacity-70 blur-3xl" />
            <motion.div
              className="relative overflow-hidden rounded-[1.5rem] shadow-[0_28px_60px_-28px_rgba(42,34,51,0.5)]"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
            >
              <img src={WEBINAR.posterUrl} alt={WEBINAR.posterAlt} width="896" height="1152" className="block h-auto w-full" />
              <a
                href="#webinar-form-title"
                onClick={goToForm}
                tabIndex={-1}
                aria-hidden="true"
                style={WEBINAR.posterButton}
                className="absolute block rounded-full transition-shadow duration-300 before:absolute before:-inset-y-2.5 before:inset-x-0 before:content-[''] hover:shadow-[0_0_0_3px_rgba(241,203,126,0.95),0_12px_28px_-8px_rgba(47,74,63,0.6)]"
              />
            </motion.div>
          </motion.div>

          <div className="relative z-10 lg:col-start-1">
            <section aria-labelledby="webinar-explore-title">
              <h2 id="webinar-explore-title" className="text-2xl text-fig-900">
                What we’ll explore
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {WEBINAR_TOPICS.map((topic) => {
                  const Icon = ICONS[topic.id];
                  return (
                    <li key={topic.id} className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moss-100 text-moss-700">
                        <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="text-lg text-fig-800">{topic.label}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section aria-labelledby="webinar-next-title" className="mt-14">
              <h2 id="webinar-next-title" className="text-2xl text-fig-900">
                What happens next
              </h2>
              <ol className="mt-6 grid gap-6 sm:grid-cols-3">
                {WEBINAR_STEPS.map((step, index) => (
                  <li key={step.title}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-action font-display text-xl text-white">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 text-2xl text-fig-900">{step.title}</h3>
                    <p className="mt-2 text-fig-700">{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </Container>
      </main>

      <footer className="border-t border-moss-200 bg-mist-50">
        <Container className="flex flex-col gap-2 py-6 text-sm text-fig-600 sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
          <p>
            <a className="underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </p>
        </Container>
      </footer>
    </>
  );
}
