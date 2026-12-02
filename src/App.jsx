import { useState } from 'react';
import { BookingProvider } from './booking/BookingContext';
import BookingModal from './components/booking/BookingModal';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import StickyBook from './components/layout/StickyBook';
import LegalPage from './components/legal/LegalPage';
import PaymentReturn from './components/payment/PaymentReturn';
import WebinarPage from './components/webinar/WebinarPage';
import WhatsAppButton from './components/ui/WhatsAppButton';
import { isPayRef } from './services/paystack';
import About from './components/sections/About';
import Approach from './components/sections/Approach';
import BookingPanel from './components/sections/BookingPanel';
import Contact from './components/sections/Contact';
import Credentials from './components/sections/Credentials';
import Faq from './components/sections/Faq';
import Hero from './components/sections/Hero';
import Process from './components/sections/Process';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Webinars from './components/sections/Webinars';

// /privacy/ and /terms/ show the policy pages. Every other address shows the site.
const legalRoute = () => {
  const match = window.location.pathname.match(/(?:^|\/)(privacy|terms)\/?$/);
  return match ? match[1] : null;
};

// /webinar/ shows the webinar sign-up page.
const isWebinarRoute = () => /(?:^|\/)webinar\/?$/.test(window.location.pathname);

// Paystack sends clients back to the site with ?reference=RC-...; that shows the payment check.
const paymentReference = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const value = params.get('reference') || params.get('trxref');
    return isPayRef(value) ? value : null;
  } catch {
    return null;
  }
};

export default function App() {
  const [legal] = useState(legalRoute);
  const [payRef] = useState(paymentReference);
  const [webinar] = useState(isWebinarRoute);
  if (payRef) return <PaymentReturn payRef={payRef} />;
  if (legal) return <LegalPage slug={legal} />;
  if (webinar) return <WebinarPage />;

  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-action focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Webinars />
        <BookingPanel />
        <Services />
        <Approach />
        <About />
        <Credentials />
        <Process />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyBook />
      <WhatsAppButton />
      <BookingModal />
    </BookingProvider>
  );
}
