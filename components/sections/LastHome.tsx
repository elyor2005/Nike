import Image from "next/image";
import hero from "@/public/feature.png";

const LastHome = () => {
  return (
    <section
      className="
        w-full 
        flex flex-col lg:flex-row 
        items-center justify-between 
        px-6 md:px-12 
        py-12 
        gap-10 lg:gap-0
      "
    >
      {/* LEFT TEXT */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6 pr-0 lg:pr-6 text-center lg:text-left">
        <p className="text-lead bg-linear-to-r from-[#E2418D] to-[#FB7C76] bg-clip-text text-transparent font-medium">Bold & Sporty</p>

        <h1 className="text-heading-1 text-dark-900 tracking-[-2px] leading-[60px] lg:leading-[78px]">
          Nike React <br className="hidden lg:block" /> Presto by you
        </h1>

        <p className="text-heading-3 font-normal text-dark-900">Not just style. Take advantage of brand new, proprietary cushioning technology with a fresh pair of Nike React shoes.</p>

        <button className="bg-dark-900 text-light-100 w-[190px] h-[52px] rounded-[30px] mx-auto lg:mx-0">Shop Now</button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <Image src={hero} alt="Nike React Presto" width={1000} height={1000} className="object-contain max-h-[350px] sm:max-h-[450px] lg:max-h-[600px]" />
      </div>
    </section>
  );
};

export default LastHome;
