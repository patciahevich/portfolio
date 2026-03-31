import { createPortal } from "react-dom";
import handleSubmit from "../tools/handleSubmit";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function Modal({ isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 bg-gray-700/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="relative max-w-125 h-89 mx-5 bg-white p-15 "
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-center uppercase font-oswald text-[20px]/[28px]">
          Like my portfolio? Sign up for a shoot!
        </h3>
        <form
          onSubmit={handleSubmit}
          className="mt-5 flex flex-col gap-2 justify-between"
        >
          <input
            className="w-full h-15 px-3 py-4.5 grow border uppercase font-oswald text-[16px]/[24px] text-placeholder"
            name="name"
            placeholder="your name"
          />
          <input
            className="w-full h-15 px-3 py-4.5 grow border uppercase font-oswald text-[16px]/[24px] text-placeholder"
            name="phone"
            type="tel"
            placeholder="+1"
          />
          <button
            type="submit"
            className="w-full  h-15 px-5 py-4.5 bg-black text-white font-oswald  text-[16px]/[24px] uppercase hover:bg-accent transition-colors cursor-pointer "
          >
            book now
          </button>
        </form>
        <svg
          onClick={onClose}
          className="absolute top-4.5 right-4.5 text-black hover:text-accent hover:cursor-pointer"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 6L6 18"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M6 6L18 18"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>,
    document.getElementById("modal-root")!
  );
}
