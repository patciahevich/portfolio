import Navigation from "./Navigation";
import VisitCard from "./VisitCard";

function Header() {
  return (
    <div className=" bg-black text-white font-muslish">
      <header className="flex justify-between h-15">
        <div className="bg-[url(./favicon.png)] w-5 h-5 bg-cover m-5" />
        <Navigation />
      </header>
      <main className="flex  gap-10 h-215.5">
        <div className="w-16 flex flex-col  text-[12px] px-5.5 py-15">
          <p className=" [writing-mode:sideways-lr] text-nowrap">
            Best Photographer by MAX
          </p>
          <p className="w-0.5 bg-white grow-2 self-center my-3" />
          <p className="[writing-mode:sideways-lr]">2025</p>
        </div>

        <div className="w-full  flex justify-between">
          <VisitCard />
          <div className="mr-5 flex gap-10">
            <div className=" bg-[url(./card1.png)] w-55 h-55 self-center" />
            <div className="flex flex-col justify-between my-15 flex-wrap w-70">
              <div className="bg-[url(./card2.png)] w-70 h-93.5" />
              <p className="text-[16px] text-right pl-15">
                Hi! I’m Vera, a photographer. For me, photography is more than
                just an image.{" "}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Header;
