import CONTACTS from "../data/contacts";
import type { ContactType } from "../types/contact";

function Footer() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("submit");
  }
  return (
    <>
      <section className="mt-9 mb-5 mx-5 ">
        <h3 className="text-center uppercase font-oswald text-[20px]/[28px]">
          Like my portfolio? Sign up for a shoot!
        </h3>
        <form
          onSubmit={handleSubmit}
          className="mt-5 flex gap-2 justify-center"
        >
          <input
            className="w-95 h-15 px-3 py-4.5 border uppercase font-oswald text-[16px]/[24px] text-placeholder"
            name="name"
            placeholder="your name"
          />
          <input
            className="w-95 h-15 px-3 py-4.5 border uppercase font-oswald text-[16px]/[24px] text-placeholder"
            name="phone"
            type="tel"
            placeholder="+1"
          />
          <button
            type="submit"
            className=" w-50 h-15 px-5 py-4.5 bg-black text-white font-oswald  text-[16px]/[24px] uppercase hover:bg-accent transition-colors cursor-pointer"
          >
            book now
          </button>
        </form>
      </section>
      <footer className="py-5 flex justify-center bg-black text-white uppercase font-oswald  text-[16px]/[24px]">
        {CONTACTS.map((contact: ContactType) => (
          <a
            href={contact.href}
            target="blank"
            className="block  px-5 py-4.5 hover:text-accent transition-colors cursor-pointer"
          >
            {contact.name}
          </a>
        ))}
      </footer>
    </>
  );
}

export default Footer;
