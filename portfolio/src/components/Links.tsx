import LINKS from "../data/links";

function Links() {
  return (
    <>
      {LINKS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className=" uppercase p-5 ml-px hover:text-accent transition-colors hover:cursor-pointer "
        >
          {item.name}
        </a>
      ))}
    </>
  );
}

export default Links;
