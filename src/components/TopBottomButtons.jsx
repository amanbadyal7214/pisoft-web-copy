import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const ScrollButtons = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll to Top Button */}
      <div className="fixed bottom-16 right-4 z-50 group">
        <button
          onClick={scrollToTop}
          className="p-2.5 bg-white/95 backdrop-blur-md border border-slate-200 shadow-md text-[#091642] rounded-full hover:bg-[#0EA5E9] hover:text-white transition cursor-pointer"
          aria-label="Scroll to top"
        >
          <FaArrowUp size={16} />
        </button>
        <div className="pointer-events-none absolute right-full mr-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#091642] text-white text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
          Scroll to top
        </div>
      </div>

      {/* Scroll to Bottom Button */}
      <div className="fixed bottom-5 right-4 z-50 group">
        <button
          onClick={scrollToBottom}
          className="p-2.5 bg-white/95 backdrop-blur-md border border-slate-200 shadow-md text-[#091642] rounded-full hover:bg-[#8B2CF5] hover:text-white transition cursor-pointer"
          aria-label="Scroll to bottom"
        >
          <FaArrowDown size={16} />
        </button>
         <div className="pointer-events-none absolute right-full mr-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#091642] text-white text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
          Scroll to bottom
        </div>
      </div>
    </>
  );
};

export default ScrollButtons;
