function About() {
  return (
    <section className="flex w-full h-full gap-10 py-15 px-5 font-muslish text-[16px]/[24px]">
      <div className="flex flex-col gap-10">
        <div className="bg-[url(./about1.png)] w-110 h-110" />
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
      <div className="flex flex-col gap-10">
        <p>
          I shoot all across Europe. I love natural light, genuine emotions, and
          beautiful details. Each shot is a small piece of art. My goal is to
          create timeless images that tell your unique story.
        </p>
        <div className="bg-[url(./about2.png)] w-110 h-110" />
      </div>
      <div className="flex flex-col gap-10">
        <div className="bg-[url(./about3.png)] w-110 h-110" />
        <p>Seeing with heart. Shooting with soul.</p>
      </div>
    </section>
  );
}

export default About;
