import { memo } from "react";
import Haeder from "./components/haeder";
import Hero from "./components/hero";
import Product from "./components/product";
import AboutUs from "./components/about-us";
import ContactUs from "./components/contact-us";
import Footer from "./components/footer";

const App = () => {
  return (
    <div>
      <Haeder />
      <div className="max-w-[1240px] m-auto">
        <Hero />
        <Product />
        <AboutUs />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
};

export default memo(App);
