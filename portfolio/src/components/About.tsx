function About() {
  return (
    <section
      id="about "
      className="flex flex-col gap-10  py-15 px-5 font-muslish text-[16px]/[24px]  medium:flex-row  medium:justify-between medium:gap-none"
    >
      <div className="w-full mr-10 flex flex-col  gap-10 desktop:w-1/3 desktop:mr-0 medium:w-1/2">
        <div className="w-85 h-85 bg-[url(./about1.png)] bg-cover medium:w-110 medium:h-110 small:w-182 small:h-182" />
        <div>
          <h2 className="uppercase font-oswald text-[32px]/[40px] mb-2.5">
            about me
          </h2>
          <p>
            Hi! I’m Vera, a photographer with 5 years of experience. For me,
            photography is more than just an image. It’s a way to feel the
            moment, capture the atmosphere, and freeze time. I work with people,
            stories, and emotions.
          </p>
        </div>
      </div>
      <div className="w-full flex flex-col gap-10 desktop:w-1/3 medium:w-1/2">
        <p>
          I shoot all across Europe. I love natural light, genuine emotions, and
          beautiful details. Each shot is a small piece of art. My goal is to
          create timeless images that tell your unique story.
        </p>
        <div className="w-85 h-85 bg-[url(./about2.png)] bg-cover medium:w-110 medium:h-110 small:w-182 small:h-182 " />
      </div>
      <div className=" flex-col gap-10 flex desktop:w-1/3 medium:hidden large:flex">
        <div className="hidden bg-[url(./about3.png)] w-110 h-110 desktop:block" />
        <p>Seeing with heart. Shooting with soul.</p>
      </div>
    </section>
  );
}

export default About;
