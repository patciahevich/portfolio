function Form() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("submit");
  }
  return (
    <section className="mt-9 mb-5 mx-5 ">
      <h3 className="text-center uppercase font-oswald text-[20px]/[28px]">
        Like my portfolio? Sign up for a shoot!
      </h3>
      <form
        onSubmit={handleSubmit}
        className="mt-5 flex flex-col gap-2 justify-between large:justify-center small:flex-row"
      >
        <input
          className="w-full h-15 px-3 py-4.5 grow border uppercase font-oswald text-[16px]/[24px] text-placeholder small:max-w-95"
          name="name"
          placeholder="your name"
        />
        <input
          className="w-full h-15 px-3 py-4.5 grow border uppercase font-oswald text-[16px]/[24px] text-placeholder small:max-w-95"
          name="phone"
          type="tel"
          placeholder="+1"
        />
        <button
          type="submit"
          className="w-full  h-15 px-5 py-4.5 bg-black text-white font-oswald  text-[16px]/[24px] uppercase hover:bg-accent transition-colors cursor-pointer medium:w-50 small:w-60"
        >
          book now
        </button>
      </form>
    </section>
  );
}

export default Form;
