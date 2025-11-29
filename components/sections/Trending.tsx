import Image from "next/image";
import tr from "@/public/trending-1.png";
import tr1 from "@/public/trending-2.png";
import tr2 from "@/public/trending-3.png";

const Trending = () => {
  return (
    <section className="w-full bg-light-100 flex flex-col items-start py-12 px-6 md:px-12 gap-10">
      {/* Title */}
      <h1 className="text-heading-3 text-dark-900">Trending Now</h1>

      {/* -------- FIRST BIG CARD -------- */}
      <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[490px] overflow-hidden rounded-xl">
        <div className="absolute inset-0 z-10 flex flex-col justify-center gap-5 px-6 sm:px-12 max-w-[500px]">
          <h1 className="text-light-100 text-heading-2 uppercase">React Presto</h1>

          <p className="text-[18px] sm:text-[20px] text-light-100">With React foam for the most comfortable Presto ever.</p>

          <button className="bg-light-100 text-dark-900 w-[190px] h-[52px] rounded-[30px] mx-auto lg:mx-0">Shop Now</button>
        </div>

        <Image src={tr} alt="React Presto" fill className="object-cover" />
      </div>

      {/* -------- SECOND TWO-CARD GRID -------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {/* LEFT CARD */}
        <div className="relative h-[350px] sm:h-[450px] lg:h-[490px] overflow-hidden rounded-xl">
          <h1 className="absolute z-10 text-heading-3 text-light-100 bottom-6 left-6 max-w-[300px]">Summer Must-Haves: Air Max Dia</h1>
          <Image src={tr1} alt="Air Max Dia" fill className="object-cover" />
        </div>

        {/* RIGHT CARD */}
        <div className="relative h-[350px] sm:h-[450px] lg:h-[490px] overflow-hidden rounded-xl">
          <h1 className="absolute z-10 text-heading-3 text-light-100 bottom-6 left-6 max-w-[300px]">Air Jordan 11 Retro Low LE</h1>
          <Image src={tr2} alt="Air Jordan Retro" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
};

export default Trending;
