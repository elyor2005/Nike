// import { Cards } from "@/const/Cards";
// import Image from "next/image";

// const CardFrame = () => {
//   return (
//     <section className="w-full bg-light-100 flex flex-col items-start py-12 px-12">
//       {/* Title */}
//       <h1 className="text-heading-3 text-dark-900 mb-8">Best of Air Max</h1>

//       {/* Cards */}
//       <ul className="flex gap-6 w-full ">
//         {Cards.map((i) => (
//           <li key={i.id} className="w-[432px] flex flex-col gap-1">
//             <Image src={i.img} alt={i.name} width={432} height={432} className="w-full h-auto " />
//             <div className="flex justify-between items-center">
//               <h1 className="text-body-medium text-dark-900">{i.name}</h1>
//               <p className="text-body-medium text-dark-900">${i.price}</p>
//             </div>
//             <p className="text-body text-dark-700">{i.type}</p>
//             <p className="text-body text-dark-700">{i.number_of_colour}</p>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// };

// export default CardFrame;
import { Cards } from "@/const/Cards";
import Image from "next/image";

const CardFrame = () => {
  return (
    <section className="w-full bg-light-100 flex flex-col items-start py-12 px-6 md:px-12">
      {/* Title */}
      <h1 className="text-heading-3 text-dark-900 mb-8">Best of Air Max</h1>

      {/* Cards */}
      <ul
        className="
        grid grid-cols-1 
        sm:grid-cols-2 
        lg:grid-cols-3 
        xl:flex xl:flex-row xl:gap-6 
        gap-6 w-full
      "
      >
        {Cards.map((i) => (
          <li key={i.id} className="w-full xl:w-[432px] flex flex-col gap-1">
            <Image src={i.img} alt={i.name} width={432} height={432} className="w-full h-auto object-cover rounded-md" />

            <div className="flex justify-between items-center mt-2">
              <h1 className="text-body-medium text-dark-900">{i.name}</h1>
              <p className="text-body-medium text-dark-900">${i.price}</p>
            </div>

            <p className="text-body text-dark-700">{i.type}</p>
            <p className="text-body text-dark-700">{i.number_of_colour}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CardFrame;
