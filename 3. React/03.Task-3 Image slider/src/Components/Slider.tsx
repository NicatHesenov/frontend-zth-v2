import { useState } from "react";
import type { SliderData } from "../Pages/Home";
import { IoIosArrowDropleft, IoIosArrowDropright } from "react-icons/io";
import { Button, Flex, Image } from "@chakra-ui/react";
interface SliderProps {
  images: SliderData[];
}
function Slider({ images }: SliderProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  if (images.length === 0) return null;
  return (
    <Flex alignItems={"center"} justifyContent={"center"} height={"100vh"}>
      <Button p={"10px"} colorPalette={"green"} onClick={prevSlide}>
        <IoIosArrowDropleft />
      </Button>
      <Image src={images[currentIndex].src} alt={images[currentIndex].alt} />{" "}
      <Button p={"10px"} colorPalette={"green"} onClick={nextSlide}>
        <IoIosArrowDropright />
      </Button>
    </Flex>
  );
}

export default Slider;
