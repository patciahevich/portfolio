import PHOTOS from "../data/portfolio";

function Portfolio() {
  return (
    <section id="portfolio" className="bg-black h-228.5 text-white py-15 px-5">
      <h2 className="uppercase font-oswald text-[32px]/[40px]">my portfolio</h2>
      <p className="w-90 mt-3.5">
        Every shoot is a story. Here you’ll find portraits, love stories, family
        sessions, and more.
      </p>
      <div className="overflow-hidden ">
        <div className=" mt-10 flex gap-5 -translate-x-310">
          {PHOTOS.map((item) => {
            const { id, width, height, marginTop } = item;

            return (
              <div
                className="bg-cover shrink-0"
                style={{
                  width,
                  height,
                  marginTop,
                  backgroundImage: `url(/portfolio${id}.png)`,
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
