import PACKAGES from "../data/packages";
import type { PackageType } from "../types/package";
import Package from "./Package";

function Packages() {
  return (
    <section id="price" className="px-5 py-15">
      <h2 className="uppercase font-oswald text-[32px]/[40px] mb-2.5">
        Packages & Pricing
      </h2>
      <p className=" text-[16px]/[24px] font-muslish mt-3">
        Choose the package that suits your story. All options are customizable
        to your needs.
      </p>

      <div className="flex justify-center flex-wrap gap-5 mt-10 desktop:justify-between">
        {PACKAGES.map((item: PackageType) => (
          <Package data={item} key={item.name} />
        ))}
      </div>
    </section>
  );
}

export default Packages;
