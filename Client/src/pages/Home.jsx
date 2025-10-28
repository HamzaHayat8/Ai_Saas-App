import Navebar from "../components/Navebar";
import Herosection from "../components/Herosection";
import AiTools from "../components/AiTools";
import Testimonial from "../components/Testimonial";
import Footer from "../components/Footer";
import PLans from "../components/PLans";

function Home() {
  return (
    <div>
      <Navebar />
      <Herosection />
      <AiTools />
      <Testimonial />
      <PLans />
      <Footer />
    </div>
  );
}

export default Home;
