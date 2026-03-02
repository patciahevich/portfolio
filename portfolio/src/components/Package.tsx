import type { PackageType } from "../types/package";

type Options = {
  data: PackageType;
};

function Package({ data }: Options) {
  return (
    <aside className="w-[320px] h-125 flex flex-col justify-between p-6 border  font-normal group hover:border-accent">
      <div className="flex flex-col gap-3">
        <h3 className="font-oswald text-[20px]/[28px] uppercase">
          {data.name}
        </h3>
        <ul className="flex flex-col gap-1">
          {data.characteristics.map((item) => (
            <li className="flex gap-1.5 ">
              <span className="h-1.5 w-1.5 bg-black self-center" />
              <span className="text-[16px]/[24px]">{item}</span>
            </li>
          ))}
        </ul>
        <h4 className="font-oswald ">{data.price}</h4>
      </div>

      <div className="justify-end">
        <p className="italic mb-3 text-[16.5px]/[20px]">{data.clue}</p>
        <button className="w-full px-5 py-4  bg-black group-hover:bg-accent transition-colors duration-300 text-white uppercase font-oswald">
          {" "}
          book now
        </button>
      </div>
    </aside>
  );
}

export default Package;
