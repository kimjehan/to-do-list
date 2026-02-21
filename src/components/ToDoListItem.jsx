export const ToDoListItem = ({ children, checked, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 hover:bg-neutral-100 transition-colors duration-300 cursor-pointer"
    >
      <img
        src={checked ? "/checked.png" : "/not-checked.png"}
        alt="check"
        className="size-12 object-cover"
      />
      <p className="text-2xl">{children}</p>
    </div>
  );
};
