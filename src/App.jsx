import React, { useState } from "react";

const App = () => {
  const [todo, setTodo] = useState("");
  const [cap,setCap]=useState("No To dos")
  const [save, setSave] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    setCap('')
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
    if(copySave.length == 0){
    setCap('No To dos')}
    
  };
  return (
    <div className="h-screen p-10 ">
      <form className="relative  flex justify-center w-full " onSubmit={submitHandler}>
        <input
         className="bg-white px-5 w-80 py-3 rounded-xl outline-0 pr-22 "
          required
          onChange={Add}
          type="text"
          value={todo}
          placeholder="enter todo"
        />

        <button className="absolute right-0 bg-emerald-600 px-6 py-3 rounded-xl">Save</button>
      </form>
      <div className="pr-10 w-80 bg-zinc-400 pt-1 mt-10 opacity-55 flex justify-center flex-col items-center gap-4  rounded-2xl">
       <div className="text-center">{ cap}</div> 
        {save.map((e, idx) => {
          return (
            <div className=" items-center rounded-full bg-amber-200 h-30  px-6 flex justify-between " key={idx}>
              <h1 className="font-bold text-2xl p-3" >{e.todo}</h1>{" "}
              <button
                onClick={(idx) => {
                  del(idx);
                }}
              >
                del
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
