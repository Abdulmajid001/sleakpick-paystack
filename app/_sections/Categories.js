import { SiNike, SiAdidas, SiPuma, SiNewbalance, SiReebok } from "react-icons/si";
import Heading from "../_components/Heading";

const sneakerBrands = [
  {
    name: "Nike",
    icon: <SiNike className="text-black text-8xl" />,
  },
  {
    name: "Adidas",
    icon: <SiAdidas className="text-black text-8xl" />,
  },
  {
    name: "Puma",
    icon: <SiPuma className="text-black text-8xl" />,
  },
  {
    name: "New Balance",
    icon: <SiNewbalance className="text-black text-8xl" />,
  },
  {
    name: "Reebok",
    icon: <SiReebok className="text-black text-8xl" />,
  },
];

export default function SneakerBrands() {
  return (
    <section className="max-w-[130rem] m-auto py-[9.6rem] px-[2rem] md:px-[9rem]">
      {/* Section heading */}
      <Heading
        h="Top Sneaker Brands"
        p="Discover the most iconic sneaker brands"
        hClass="text-brand-dark text-center"
        pClass="text-brand-dark text-center"
      />

      {/* Brand grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mt-12">
        {sneakerBrands.map((brand, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center bg-white rounded-2xl shadow-lg py-10 px-4 transition-transform duration-300 hover:scale-105"
          >
            <div className="flex justify-center items-center mb-4">
              {brand.icon}
            </div>
            <h3 className="text-lg font-semibold tracking-widest text-gray-700">{brand.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
