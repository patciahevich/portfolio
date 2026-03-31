const photoSessions = 487;
const satisfiedClients = 356;

function VisitCard() {
  return (
    <div className="w-fill relative  mt-15 px-5 flex flex-col gap-4 large:w-185 small:mt-40  small:px-0">
      <div className=" flex gap-15">
        <div className=" grid grid-cols-[20px_1fr] grid-rows-2 gap-2 ">
          <p className=" font-oswald uppercase text-[48px]/[54px] font-normal">
            +
          </p>
          <p className=" font-oswald uppercase text-[48px]/[54px] font-normal">
            {photoSessions}
          </p>
          <p />
          <p className="text-[16px]/[24px]">Photo sessions</p>
        </div>
        <div className=" grid grid-cols-[20px_1fr] grid-rows-2 gap-2 ">
          <p className="font-oswald uppercase text-[48px]/[54px]">+</p>
          <p className="font-oswald uppercase text-[48px]/[54px]">
            {satisfiedClients}
          </p>
          <p />
          <p className="text-[16px]/[24px]">Satisfied clients</p>
        </div>
      </div>

      <h1 className="text-[56px]/[64px] font-oswald font-light uppercase large:text-[116px]/[132px] small:text-[68px]/[80px]">
        Professional <br /> photographer
      </h1>
      <h3 className="pt-5  text-[20px]/[28px] font-oswald font-light uppercase small:text-[20px]/[28px]">
        Capture the Moment. Tell Your Story.
      </h3>
      <a
        className="absolute bottom-15  hidden gap-2 text-white group hover:text-accent cursor-pointer small:flex"
        href="#price"
      >
        <span className="">Scroll down</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 5V19"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M19 12L12 19L5 12"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </a>
    </div>
  );
}

export default VisitCard;
