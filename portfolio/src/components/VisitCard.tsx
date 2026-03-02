const photoSessions = 487;
const satisfiedClients = 356;

function VisitCard() {
  return (
    <div className="relative mt-40 flex flex-col gap-4 w-185">
      <div className=" flex gap-15">
        <div className=" grid grid-cols-[20px_1fr] grid-rows-2 gap-2 ">
          <p className=" font-oswald uppercase text-[48px]/[54px] font-normal">
            +
          </p>
          <p className=" font-oswald uppercase text-[48px]/[54px] font-normal">
            {photoSessions}
          </p>
          <p />
          <p className="">Photo sessions</p>
        </div>
        <div className=" grid grid-cols-[20px_1fr] grid-rows-2 gap-2 ">
          <p className="font-oswald uppercase text-[48px]/[54px]">+</p>
          <p className="font-oswald uppercase text-[48px]/[54px]">
            {satisfiedClients}
          </p>
          <p />
          <p className="">Satisfied clients</p>
        </div>
      </div>

      <h1 className="text-[116px]/[132px] font-oswald font-light uppercase">
        Professional photographer
      </h1>
      <h3 className="pt-5 text-[20px]/[28px] font-oswald font-light uppercase">
        Capture the Moment. Tell Your Story.
      </h3>
      <div className="absolute bottom-15 flex gap-2 text-white group hover:text-accent cursor-pointer">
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
      </div>
    </div>
  );
}

export default VisitCard;
