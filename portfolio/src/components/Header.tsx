import Navigation from "./Navigation";
import VisitCard from "./VisitCard";

function Header() {
  return (
    <div className=" bg-black text-white font-muslish">
      <header className="flex justify-between h-15">
        <div className="bg-[url(./favicon.png)] w-5 h-5 bg-cover m-5" />
        <Navigation />
      </header>
      <main className="h-fit flex  gap-10 medium:h-215.5 small:h-189.5">
        <div className="w-16 hidden flex-col  text-[12px] px-5.5 py-15 small:flex">
          <p className=" [writing-mode:sideways-lr] text-nowrap">
            Best Photographer by MAX
          </p>
          <p className="w-0.5 bg-white grow-2 self-center my-3" />
          <p className="[writing-mode:sideways-lr]">2025</p>
        </div>

        <div className="w-full  flex flex-col justify-between  small:flex-row">
          <VisitCard />
          <div className="mr-5 flex justify-end gap-10">
            <div className="hidden bg-[url(./card1.png)] w-55 h-55 self-center desktop:block " />
            <div className="w-fill flex flex-col justify-between  my-0 mt-5  medium:w-70 small:my-15">
              <div className="w-55 h-73.5  bg-[url(./card2.png)] self-end bg-cover medium:w-70 medium:h-93.5 small:self-center" />
              <p className="my-15 pl-31 text-[16px] text-right medium:pl-15 small:my-0 small:pl-2">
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
