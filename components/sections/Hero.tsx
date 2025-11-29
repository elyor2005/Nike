import Image from "next/image";
import herobg from "@/public/hero-bg.png";
import hero from "@/public/hero-shoe.png";

const Hero = () => {
  return (
    <section className="relative w-full h-[715px] -top-4">
      {/* CONTENT WRAPPER */}
      <div
        className="absolute inset-0 z-10 flex flex-col-reverse items-center justify-center gap-10 px-6
                      md:flex-row md:justify-between md:items-center md:px-12"
      >
        {/* TEXT CONTENT */}
        <div
          className="flex flex-col justify-center gap-6 
                        w-full max-w-[668px] 
                        md:mt-[171px]"
        >
          <p className="text-lead bg-linear-to-r from-[#E2418D] to-[#FB7C76] bg-clip-text text-transparent font-medium">Bold & Spoty</p>

          <h1 className="text-heading-1 text-dark-900 tracking-[-2px] leading-tight">
            Style That Moves <br /> With You
          </h1>

          <p className="text-heading-3 font-normal text-dark-900 max-w-xl">Not just style. Not just comfort. Footwear that effortlessly moves with your every step.</p>

          <button className="bg-dark-900 text-light-100 w-[190px] h-[52px] py-3.5 px-5 rounded-[30px]">Find Your Shoe</button>
        </div>

        {/* HERO IMAGE */}
        <Image
          src={hero}
          alt="hero"
          className="w-[350px] h-auto 
                     sm:w-[450px]
                     md:w-[650px] md:h-[420px] 
                     lg:w-[721px] lg:h-[464px]"
        />
      </div>

      {/* BACKGROUND IMAGE */}
      <Image src={herobg} alt="hero bg" className="w-full h-full object-cover" fill />
    </section>
  );
};

export default Hero;
