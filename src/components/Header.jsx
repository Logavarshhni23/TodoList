import React, { useEffect, useState } from "react";
import { ListTodo, SunMedium, Moon } from "lucide-react";

const Header = ({theme,setTheme}) => {

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <header className="flex justify-around items-center sm:px-2 py-2 md:px-6 py-4 lg:px-6 py-4 ">
      <div className="flex gap-3 items-center">
        <ListTodo className="text-green-600"/>
        <span className="md:text-xl lg:text-3xl text-green-600 font-bold font-semibold">Todo-List</span>
      </div>

      <button onClick={toggleTheme} >
        {theme === "light" ? <Moon size={35} className="bg-white border border-gray-300 p-2 shadow-md shadow-green-500 text-blue-950 rounded-full"/> : <SunMedium size={35}className="bg-white/10 p-2 shadow-md shadow-green-500 text-yellow-400 rounded-full"/>}
      </button>
    </header>
  );
};

export default Header;
