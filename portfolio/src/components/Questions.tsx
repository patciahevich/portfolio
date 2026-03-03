import QUESTIONS from "../data/questions";
import Question from "./Question";

function Questions() {
  return (
    <section className=" px-5 py-15 flex gap-10 bg-black text-white">
      <aside className="w-[50%] flex flex-col gap-3">
        <h2 className="uppercase font-oswald text-[32px]/[40px]">
          Frequently Asked Questions
        </h2>
        <p className="font-muslish text-[16px]/[24px]">
          Everything You Wanted to Ask (and a Bit More)
        </p>
      </aside>
      <aside className="w-[50%]  flex flex-col">
        {QUESTIONS.map((item, index) => (
          <Question data={item} initial={!index} />
        ))}
      </aside>
    </section>
  );
}

export default Questions;
