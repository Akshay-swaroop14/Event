import Hero from '../components/sections/Hero';
import TrustBar from '../components/sections/TrustBar';
import Services from '../components/sections/Services';
import Process from '../components/sections/Process';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <TrustBar />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default Home;