import Navbar from './component/nav.js';
import About from './component/about.js';
import Contact from './component/contact.js';
import Gallery from './component/gallery.js';
import LocationSection from './component/locationsection.js'
import Hero from './component/hero.js';
import Services from './component/servicecard.js';
import Footer from './component/footer.js';
import Testimonials from './component/testimonial.js'
import Booking from './component/booking.js'
import { memo } from 'react';

const Page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Testimonials /> 
      <About />
      <Services />
      <Gallery />
      <Booking />
       <Contact />
      <LocationSection />
     
      <Footer />
    </div>
  );
};

export default memo(Page);
