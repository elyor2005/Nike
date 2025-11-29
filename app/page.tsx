import CardFrame from "@/components/sections/CardFrame";
import Hero from "@/components/sections/Hero";
import LastHome from "@/components/sections/LastHome";
import Trending from "@/components/sections/Trending";

const page = () => {
  return (
    <main>
      <Hero />
      <CardFrame />
      <Trending />
      <LastHome />
    </main>
  );
};

export default page;
