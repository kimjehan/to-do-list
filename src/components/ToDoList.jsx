import { useState } from "react";
import { Button } from "./Button";
import { ToDoListItem } from "./ToDoListItem";

export const ToDoList = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const listLength = list.length;

  function handleChangeInput(e) {
    setInput(e.target.value);
  }

  function addItem() {
    if (input.length < 1) {
      return;
    }
    const newItem = {
      text: input,
      checked: false,
    };
    setList((p) => [...p, newItem]);
    setInput("");
  }

  function onChangeChecked(text) {
    const mapped = list.map((value) => {
      if (text === value.text) {
        return {
          text: value.text,
          checked: !value.checked,
        };
      } else {
        return value;
      }
    });
    setList(mapped);
  }

  return (
    <div className="bg-white shadow-md  border border-neutral-200 p-2 max-w-[800px] min-w-[320px] w-[50vw]">
      <header className="p-8 flex gap-6 border-b-2 border-neutral-300 border-dashed">
        <h1 className="font-bold text-3xl ">My To-do list</h1>
        <p className="p-2 rounded-full bg-[#e9e9e9]">{listLength} item(s)</p>
      </header>
      <main className="p-8 h-[600px] space-y-3 overflow-y-auto">
        {listLength === 0 && (
          <p className="text-neutral-400 p-2 text-xl">Your list is empty</p>
        )}
        {list.map((value, index) => {
          return (
            <ToDoListItem
              onClick={() => onChangeChecked(value.text)}
              key={index}
              checked={value.checked}
            >
              {value.text}
            </ToDoListItem>
          );
        })}
      </main>
      <footer className="p-6 flex justify-between items-center border-t-2 border-neutral-300 border-dashed">
        <input
          type="text"
          placeholder="Type your list here..."
          className="text-lg w-3/5 focus:outline-0"
          value={input}
          onChange={handleChangeInput}
        />
        <Button onClick={addItem}>Add item</Button>
      </footer>
    </div>
  );
};
