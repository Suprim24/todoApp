import React, { useState } from "react";
import 'remixicon/fonts/remixicon.css'
const App = () => {
  const [todo, setTodo] = useState("");
  const [cap, setCap] = useState("No To dos");
  const [save, setSave] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setCap("");
    const copySave = [...save];
    copySave.push({ todo });
    setSave(copySave);
    setTodo("");
  };

  const Add = (e) => {
    setTodo(e.target.value);
  };

  const del = (idx) => {
    const copySave = [...save];
    copySave.splice(idx, 1);
    setSave(copySave);
    if (copySave.length === 0) {
      setCap("No To dos");
    }
  };

  return (
    <div className="p-10 flex flex-col justify-center items-center">
      <form
        className="relative flex justify-center w-full"
        onSubmit={submitHandler}
      >
        <input
        
          className="bg-white lg:text-2xl lg:w-100 px-5 w-80 py-3 rounded-xl outline-0 pr-22"
          required
          onChange={Add}
          type="text"
          value={todo}
          placeholder="enter todo"
        />
        <button className="absolute right-0 lg:right-125 lg:text-2xl active:bg-emerald-400 bg-emerald-600 px-6 py-3 rounded-xl">
          Save
        </button>
      </form>

      <div
        
        className="mt-10 w-auto bg-zinc-500 lg:w-1/2 flex flex-col  px-7 py-4 rounded-2xl"
      >
        <div className="text-center px-7 ">{cap}</div>
        {save.map((e, idx) => {
          return (
            <div
              className=" flex justify-between  lg:w-full lg:pr-3 "
              key={idx}
            >
              <h1 className="font-bold text-2xl p-3">{e.todo}</h1>
              <button className="text-3xl text-red-500 hover:text-red-800"
                onClick={() => {
                  del(idx);
                }}
              >
                <i className="ri-delete-bin-line"></i>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
