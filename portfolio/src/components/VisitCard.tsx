const photoSessions = 487;
const satisfiedClients = 356;

function VisitCard() {
  return (
    <div className="flex flex-col gap-10 w-185">
      <div className="flex gap-22 mt-40 ml-6">
        <div className="flex flex-col gap-2 ">
          <p className=" text-5xl/[54px] font-oswald font-light">
            {photoSessions}
          </p>
          <p className="text-[16px]/[24px] font-muslish">Photo sessions</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className=" text-5xl/[54px] font-oswald font-light">
            {satisfiedClients}
          </p>
          <p className="text-[16px]/[24px] font-muslish">Satisfied clients</p>
        </div>
      </div>

      <h1 className="text-[116px]/[132px] font-oswald font-light uppercase">
        Professional photographer
      </h1>
      <h3 className="text-[20px]/[28px] font-oswald font-light uppercase">
        Capture the Moment. Tell Your Story.
      </h3>
    </div>
  );
}

export default VisitCard;
