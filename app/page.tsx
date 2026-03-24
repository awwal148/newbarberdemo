import Navbar from './component/nav.js';
import About from './component/about.js';
import Contact from './component/contact.js';
import Gallery from './component/gallery.js';
import Hero from './component/hero.js';
import Services from './component/servicecard.js';
import Footer from './component/footer.js';
import Booking from './component/booking.js'
import { memo } from 'react';

const Page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Booking />
      <Contact />
      <Footer />
    </div>
  );
};

export default memo(Page);
