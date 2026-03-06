import QUESTIONS from "../data/questions";
import Question from "./Question";

function Questions() {
  return (
    <section
      id="faq"
      className=" px-5 py-15 flex flex-col gap-10 bg-black text-white large:flex-row"
    >
      <aside className="w-full flex flex-col gap-3 large:w-[50%]">
        <h2 className="uppercase font-oswald text-[32px]/[40px]">
          Frequently Asked Questions
        </h2>
        <p className="font-muslish text-[16px]/[24px]">
          Everything You Wanted to Ask (and a Bit More)
        </p>
      </aside>
      <aside className="w-full flex flex-col large:w-[50%]">
        {QUESTIONS.map((item, index) => (
          <Question data={item} initial={!index} key={item.question} />
        ))}
      </aside>
    </section>
  );
}

export default Questions;
