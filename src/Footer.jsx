import retro from "../public/images/image-retro-pcs.jpg";
import laptop from "../public/images/image-top-laptops.jpg";
import gaming from "../public/images/image-gaming-growth.jpg";

function Footer() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {/* Item 1 */}
      <div className="flex flex-row gap-4 items-start">
        <img className="w-24 md:w-36 h-auto" src={retro} alt="Retro PC" />
        <div className="flex flex-col gap-1">
          <span className="text-4xl text-red-500">01</span>
          <h1 className="font-bold text-lg md:text-xl">Reviving Retro Pcs</h1>
          <p className="text-gray-700 text-sm md:text-base">
            What happens when old PCs are given modern upgrades?
          </p>
        </div>
      </div>

      {/* Item 2 */}
      <div className="flex flex-row gap-4 items-start">
        <img className="w-24 md:w-36 h-auto" src={laptop} alt="Top Laptops" />
        <div className="flex flex-col gap-1">
          <span className="text-4xl text-red-500">02</span>
          <h1 className="font-bold text-lg md:text-xl">
            Top On Laptops of 2022
          </h1>
          <p className="text-gray-700 text-sm md:text-base">
            Our best picks for various needs and budgets.
          </p>
        </div>
      </div>

      {/* Item 3 */}
      <div className="flex flex-row gap-4 items-start">
        <img className="w-24 md:w-36 h-auto" src={gaming} alt="Gaming Growth" />
        <div className="flex flex-col gap-1">
          <span className="text-4xl text-red-500">03</span>
          <h1 className="font-bold text-lg md:text-xl">The Growth Of Gaming</h1>
          <p className="text-gray-700 text-sm md:text-base">
            How the pandemic has sparked fresh opportunities.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
