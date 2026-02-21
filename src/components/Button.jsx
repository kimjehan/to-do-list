export const Button = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="py-4 px-6 rounded-[48px] bg-[#ee889a] text-xl cursor-pointer hover:bg-[#de7184] active:scale-90 transition-all"
    >
      {children}
    </button>
  );
};
