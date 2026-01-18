import React, { useEffect } from 'react'
import { useState } from 'react'
import AddTask from './components/AddTask'
import Header from './components/Header'
import ShowTask from './components/ShowTask'

const App = () => {
  const [theme, setTheme] = useState("light");
  const[tasklist,setTasklist] = useState(()=>{
    const saved = localStorage.getItem("tasklist");
    return saved?JSON.parse(saved):[];
  });
  const[task,setTask] = useState({});

  useEffect(()=>{
    localStorage.setItem("tasklist",JSON.stringify(tasklist));
  },[tasklist]);
  
  return (
    <div className={`min-h-screen p-5 ${theme==="dark"?"bg-black text-white":"bg-white"}`}>
      <Header theme={theme} setTheme={setTheme}/>
      <AddTask tasklist={tasklist} setTasklist={setTasklist} task={task} setTask={setTask}/>
      <ShowTask tasklist={tasklist} setTasklist={setTasklist} task={task} setTask={setTask}/>
    </div>
  )
}

export default App