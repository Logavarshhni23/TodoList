import React from "react";
import { SquarePen, Trash2 } from "lucide-react";

const ShowTask = ({ tasklist, setTasklist ,task,setTask}) => {
  const deleteTask = id => {
    setTasklist(tasklist.filter(task => task.id !== id));
  };

  const updateTask = (id) => {
    const selected = tasklist.find(todo => todo.id===id)
    setTask(selected);
  }

  const clearAll = () => {
    setTasklist([]);
  };

  return (
    <section className="bg-green-500/10 max-w-6xl mx-auto mt-10 p-5 rounded-xl border border-green-500/30">
      
      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center font-bold">
          <span>Todo</span>
          <span className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500">
            {tasklist.length}
          </span>
        </div>

        <button onClick={clearAll} className="bg-red-500/20 shadow shadow-red-500 border border-red-500 px-4 py-1 rounded-full font-bold hover:bg-red-500/30 transition">
          Clear All
        </button>
      </div>

      <hr className="my-5 border-green-500/30" />

      {tasklist.length === 0 ? (
        <p className="text-center text-gray-500">No tasks added</p>
      ) : (
        <ul className="flex flex-wrap sm:flex-col md:flex-row lg:flex-row gap-4 justify-center">
          {tasklist.map(todo => (
            <li
              key={todo.id}
              className="flex gap-20 justify-between items-center p-4 bg-green-500/20 border border-green-500/30 rounded-lg hover:shadow transition">
              <div>
                <p className="font-semibold">{todo.name}</p>
                <p className="text-sm text-gray-500">{todo.time}</p>
              </div>

              <div className="flex gap-3">
                <button onClick={() => updateTask(todo.id)} className="p-2 rounded-full hover:bg-blue-500/20">
                  <SquarePen size={18} className="text-blue-500" />
                </button>
                <button onClick={() => deleteTask(todo.id)} className="p-2 rounded-full hover:bg-red-500/20">
                  <Trash2 size={18} className="text-red-500" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ShowTask;
