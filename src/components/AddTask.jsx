import React from 'react'
import {Plus} from 'lucide-react';
const AddTask = ({tasklist,setTasklist,task,setTask}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.id) {
        const date = new Date();
        const updatedList = tasklist.map(t =>
        t.id === task.id
          ? { id:task.id, name: task.name ,time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`}
          : t
       );
       setTasklist(updatedList);
       setTask({});
    }
    else{
        const date = new Date();
        const newTask = {
        id:date.getTime(),
        name:task.name,
        time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
        
       }
       setTasklist([...tasklist,newTask])
       setTask({});
    }
  }
  return (
    <section>
        <form className='flex items-center justify-center mt-5 gap-5' onSubmit={handleSubmit}>
            <input type="text" name="task" placeholder="Add Task" value={task.name || ""} onChange={e => setTask({...task,name:e.target.value})} required className='border border-green-500  p-2 md:p-3 lg:p-4 w-3/4 md:w-1/2 lg:w-1/2 focus:border-green-500 focus:outline-none'/>
            <button className='shadow-md shadow-green-500 bg-green-500/10 border border-green-500 p-1 md:px-3 py-2 lg:px-4 py-3 rounded-lg md:rounded-full lg:rounded-full text-xs font-bold md:text-lg lg:text-lg'>{task.id?"Update task":"Add task"}</button>
        </form>
    </section>
  )
}

export default AddTask;