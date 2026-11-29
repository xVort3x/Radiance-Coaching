import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Brain, CalendarDays, Clock, HeartCrack, Sprout, Sunrise, Video } from 'lucide-react';
import { WEBINAR_TOPICS } from '../../config/content';
import { TIME, WEBINAR, webinarHref } from '../../config/site';
import { RingsArt } from '../art/SunriseArt';
import Button from '../ui/Button';
import Container from '../ui/Container';

const EASE = [0.22, 1, 0.36, 1];
const ICONS = { breaks: HeartCrack, trauma: Brain, wounds: Sprout, through: Sunrise };

// How softly the poster leans toward the mouse.
const TILT_SPRING = { stiffness: 140, damping: 20, mass: 0.6 };

export default function Webinars() {
  const reduce = useReducedMotion();

  // With a mouse, the poster leans toward the pointer and a soft light follows it. Touch screens skip this.
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const tiltY = useSpring(useTransform(pointerX, [0, 1], [-8, 8]), TILT_SPRING);
  const tiltX = useSpring(useTransform(pointerY, [0, 1], [7, -7]), TILT_SPRING);
  const lightX = useTransform(pointerX, (v) => `${v * 100}%`);
  const lightY = useTransform(pointerY, (v) => `${v * 100}%`);
  const light = useMotionTemplate`radial-gradient(circle at ${lightX} ${lightY}, rgba(255,255,255,0.4), transparent 55%)`;
  const lightOpacity = useSpring(0, TILT_SPRING);

  const onTilt = (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width);
    pointerY.set((event.clientY - box.top) / box.height);
    lightOpacity.set(1);
  };
  const onTiltEnd = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
    lightOpacity.set(0);
  };

  // Each piece of text eases up as it scrolls into view, one after another.
  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 0.9, ease: EASE, delay },
        };

  return (
    <section
      id="webinar"
      aria-labelledby="webinar-title"
      className="relative isolate overflow-hidden bg-mist-200 py-24 sm:py-32"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 -top-44 -z-10 h-[30rem] w-[30rem] opacity-50 sm:h-[38rem] sm:w-[38rem]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 180, ease: 'linear', repeat: Infinity }}
      >
        <RingsArt className="h-full w-full" />
      </motion.div>

      <Container className="grid items-center gap-14 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <motion.div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm lg:max-w-none"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 48, rotate: -2.5, scale: 0.96 },
                whileInView: { opacity: 1, y: 0, rotate: 0, scale: 1 },
                viewport: { once: true, amount: 0.25 },
                transition: { duration: 1.1, ease: EASE },
              })}
        >
          <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-sun-200 opacity-70 blur-3xl" />
          <motion.div
            className="relative"
            style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000 }}
            onPointerMove={reduce ? undefined : onTilt}
            onPointerLeave={reduce ? undefined : onTiltEnd}
          >
            <motion.div
              className="relative overflow-hidden rounded-[1.5rem] shadow-[0_28px_60px_-28px_rgba(42,34,51,0.5)]"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
            >
              <img
                src={WEBINAR.posterUrl}
                alt={WEBINAR.posterAlt}
                width="896"
                height="1152"
                loading="lazy"
                className="block h-auto w-full"
              />

              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: '0%' }}
                  whileInView={{ x: '400%' }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1.8, ease: EASE, delay: 0.7 }}
                />
              )}

              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ backgroundImage: light, opacity: lightOpacity }}
                />
              )}

              <motion.a
                href={webinarHref}
                tabIndex={-1}
                aria-hidden="true"
                style={WEBINAR.posterButton}
                className="absolute block rounded-full transition-shadow duration-300 before:absolute before:-inset-y-2.5 before:inset-x-0 before:content-[''] hover:shadow-[0_0_0_3px_rgba(241,203,126,0.95),0_12px_28px_-8px_rgba(47,74,63,0.6)]"
                whileHover={reduce ? undefined : { scale: 1.035 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
              >
                {!reduce && (
                  <motion.span
                    className="absolute inset-0 rounded-full border-2 border-[#F1CB7E]"
                    animate={{ opacity: [0.8, 0], scale: [1, 1.14] }}
                    transition={{ duration: 2.4, ease: 'easeOut', repeat: Infinity }}
                  />
                )}
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>

        <div>
          <motion.h2
            id="webinar-title"
            {...rise(0)}
            className="text-4xl leading-[1.08] text-fig-900 sm:text-5xl"
          >
            {WEBINAR.title}
          </motion.h2>
          <motion.p {...rise(0.08)} className="mt-6 max-w-md text-lg text-fig-700">
            {WEBINAR.tagline}
          </motion.p>

          <motion.dl {...rise(0.16)} className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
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
          </motion.dl>

          <motion.div {...rise(0.24)}>
            <h3 className="mt-10 text-2xl text-fig-900">What we’ll explore</h3>
            <ul className="mt-5 grid max-w-xl gap-3 sm:grid-cols-2">
              {WEBINAR_TOPICS.map((topic) => {
                const Icon = ICONS[topic.id];
                return (
                  <li key={topic.id} className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-moss-100 text-moss-700">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="text-fig-800">{topic.label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div {...rise(0.32)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button as="a" href={webinarHref} size="lg">
              <Video size={19} aria-hidden="true" />
              Join the conversation
            </Button>
            <p className="text-[0.95rem] text-fig-700">Free to join, online on Google Meet.</p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
