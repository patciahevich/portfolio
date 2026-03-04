import { useState } from "react";
import type { QuestionType } from "../types/question";

type QuestionOptions = {
  data: QuestionType;
  initial: boolean;
};

function Question({ data, initial }: QuestionOptions) {
  const { question, answer } = data;

  const [isOpen, setIsOpen] = useState(initial);

  function toggleOpen() {
    setIsOpen((prev) => !prev);
  }

  return (
    <div className="relative py-4.5 flex flex-col gap-4.5 border-b border-white">
      <div className="group">
        <p
          className="text-[20px]/[28px] uppercase font-oswald group-hover:text-accent transition-colors cursor-pointer"
          onClick={toggleOpen}
        >
          {question}
        </p>
        <div
          className="absolute top-7.5 right-0 w-6 h-6  group cursor-pointer"
          onClick={toggleOpen}
        >
          <p className="h-px w-5 bg-white group-hover:bg-accent transition-colors" />
          {!isOpen ? (
            <p className="h-px w-5 bg-white rotate-90 group-hover:bg-accent transition-colors" />
          ) : null}
        </div>
      </div>
      {isOpen ? (
        <p className="text-[16px]/[24px] font-muslish">{answer}</p>
      ) : null}
    </div>
  );
}

export default Question;
