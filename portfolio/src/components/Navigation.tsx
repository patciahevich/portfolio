import { useState } from "react";
import Links from "./Links";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen() {
    setIsOpen((prev) => !prev);
  }
  return (
    <>
      <nav className=" hidden font-oswald medium:flex">
        <Links />
      </nav>
      <nav className="block medium:hidden">
        <div
          className="relative w-5 h-5  mt-7 mr-7 flex flex-col items-end gap-1.5 group hover:cursor-pointer"
          onClick={handleOpen}
        >
          <span
            className={`absolute  h-0.5 bg-white transition-all duration-300 origin-center ${
              isOpen ? "w-5 rotate-45 " : "w-3 -translate-y-1.5"
            } group-hover:bg-accent`}
          />

          <span
            className={` absolute w-5 h-0.5 bg-white transition-all duration-300 origin-center ${
              isOpen ? "-rotate-45" : "translate-y-1.5"
            }  group-hover:bg-accent`}
          />
        </div>
        <div
          className={`z-1 fixed top-15 right-0 py-55 h-fit w-full flex flex-col text-center  bg-black transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {" "}
          <Links />
        </div>
      </nav>
    </>
  );
}

export default Navigation;
