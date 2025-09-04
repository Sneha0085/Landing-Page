import React, { useState, useEffect } from 'react';
const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [des, setDes] = useState("");
  const [task, setTask] = useState("");

  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (task.trim() === "") return alert("Enter Task");

    try {
      setTasks([
        { title: task, description: des, time: currentTime, highlighted: false },
        ...tasks,
      ]);
      setTask("");
      setDes("");
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleHighlight = (index) => {
    setTasks(tasks.map((t, i) =>
      i === index ? { ...t, highlighted: !t.highlighted } : t
    ));
  };

  return (
  <div className="min-h-screen min-w-screen flex flex-col items-center bg-gray-200 font-['Press_Start_2P',_monospace] text-[#e2e2e2] px-2 py-4">
      {/* Header */}
      <div className="bg-sky-700 border-[8px] border-[#222] p-4 mt- mb-8 w-full max-w-2xl text-center shadow-[8px_8px_0px_#000] rounded-none">
        <h1 className="text-3xl font-extrabold tracking-widest uppercase drop-shadow-[2px_2px_0_#222] select-none" style={{fontFamily: 'Press Start 2P, monospace'}}>My Todo</h1>
        <h2 className="text-xs mt-2 text-[#b7b7b7] tracking-wider select-none">{currentTime}</h2>
      </div>

      {/* Form */}
  <form onSubmit={handleSubmit} className="flex flex-col bg-sky-700 p-4 border-[8px] border-[#222] shadow-[8px_8px_0px_#000] w-full max-w-2xl mb-8 rounded-none">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            placeholder="Title"
            className="border-[6px] border-[#222] p-3  text-[#1a233c] placeholder-[#2e3a5d] font-bold shadow-[4px_4px_0px_#000] rounded-none focus:outline-none focus:ring-2 focus:ring-[#1976d2] text-xs tracking-widest"
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{fontFamily: 'Press Start 2P, monospace'}}
          />
          <input
            placeholder="Description"
            className="border-[6px] border-[#222] p-3 bg-[#e2e2e2] text-[#1a233c] font-bold shadow-[4px_4px_0px_#000] rounded-none focus:outline-none focus:ring-2 focus:ring-[#90caf9] text-xs tracking-widest"
            type="text"
            value={des}
            onChange={(e) => setDes(e.target.value)}
            style={{fontFamily: 'Press Start 2P, monospace'}}
          />
        </div>

        <button
          type="submit"
          className="border-[6px] border-[#222] p-3 mt-4 bg-sky-600 text-[#e2e2e2] font-extrabold uppercase tracking-widest shadow-[4px_4px_0px_#000] rounded-none hover:bg-[#4fc3f7] hover:text-[#1a233c] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-75"
          style={{fontFamily: 'Press Start 2P, monospace'}}
        >
          Add Task
        </button>
      </form>

      {/* Task List */}
  <div className="border-[8px] border-[#222] w-full max-w-2xl bg-sky-700 shadow-[8px_8px_0px_#000] rounded-none">
        <ul className="flex flex-col w-full pb-2 max-h-96 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {tasks.map((item, index) => (
            <li
              key={index}
              className={`py-4 px-4 mx-4 my-3 border-[6px] border-[#222] flex justify-between items-center shadow-[4px_4px_0px_#000] rounded-none ${
                item.highlighted ? "bg-green-500" : "bg-[#e2e2e2]"
              }`}
              style={{fontFamily: 'Press Start 2P, monospace'}}
            >
              <div className="flex flex-col justify-between text-black gap-1">
                <p className="font-bold uppercase text-lg tracking-widest ">{item.title}</p>
                {item.description && <p className="text-sm font-bold text-[#2e3a5d]">{item.description}</p>}
                <p className="text-xs text-sky-900 mt-1">{item.time}</p>
              </div>
              <div className="flex flex-col gap-2 ml-4">
                <button
                  onClick={() => handleHighlight(index)}
                  className="px-3 py-2 border-[4px] border-[#222] bg-green-500 text-[#1a233c] font-extrabold uppercase shadow-[2px_2px_0px_#000] rounded-none hover:bg-green-600 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-xs tracking-widest transition-all duration-75"
                  style={{fontFamily: 'Press Start 2P, monospace'}}
                >
                  {item.highlighted ? "Redo" : "Done"}
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="px-3 py-2 border-[4px] border-[#222] bg-red-600 text-[#fff] font-extrabold uppercase shadow-[2px_2px_0px_#000] rounded-none hover:bg-red-700 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-xs tracking-widest transition-all duration-75"
                  style={{fontFamily: 'Press Start 2P, monospace'}}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
