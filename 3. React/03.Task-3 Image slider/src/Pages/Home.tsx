import Slider from "../Components/Slider";
import Product1 from "../assets/product1.jpeg";
import Product2 from "../assets/product2.jpeg";
import Product3 from "../assets/product3.jpeg";
export interface SliderData {
  id: number;
  src: string;
  alt: string;
}
function Home() {
  const images: SliderData[] = [
    { id: 1, src: Product1, alt: "Headphones" },
    { id: 2, src: Product2, alt: "Photograph" },
    { id: 3, src: Product3, alt: "Hours" },
  ];
  return <Slider images={images} />;
}

export default Home;
