const links = ["about me", "portfolio", "price", "faq", "contacts"];

function Navigation() {
  return (
    <nav className=" flex font-oswald">
      {links.map((item) => (
        <a
          key={item}
          href="#"
          className=" uppercase p-5 ml-px hover:text-accent transition-colors hover:cursor-pointer "
        >
          {item}
        </a>
      ))}
    </nav>
  );
}

export default Navigation;
