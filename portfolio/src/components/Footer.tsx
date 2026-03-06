import CONTACTS from "../data/contacts";
import type { ContactType } from "../types/contact";

function Footer() {
  return (
    <footer
      id="contacts"
      className="py-5 flex flex-col justify-center items-center bg-black text-white uppercase font-oswald  text-[16px]/[24px] small:flex-row"
    >
      {CONTACTS.map((contact: ContactType) => (
        <a
          href={contact.href}
          target="blank"
          className="block  px-5 py-4.5 hover:text-accent transition-colors cursor-pointer"
          key={contact.name}
        >
          {contact.name}
        </a>
      ))}
    </footer>
  );
}

export default Footer;
