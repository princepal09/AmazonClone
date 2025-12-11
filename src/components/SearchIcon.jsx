import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";

const SearchIcon = () => {

    const [form, setForm] = useState({
        search : ''
    })

    const changeHandler = (e) =>{
        const {name,value} = e.target
        setForm( (prev) => ({

            ...prev,
            [name] : value
            
        }) );


    };

    const submitHandler = (e)=>{
        e.preventDefault();
        console.log(form);
        setForm({
            search : ''
        })

    }


  return (
    <form onSubmit={submitHandler} className="flex ml-4 flex-1 max-w-[850px] h-11 items-center bg-white rounded-md overflow-hidden">
      {" "}
      <select className="hidden w-14 md:block  text-center bg-gray-100 text-sm text-gray-600 border-r h-full">
        <option className="font-bold">All</option>
        <option>Books</option>
        <option>Electronics</option>
      </select>
      <input
        type="text" onChange={changeHandler} name="search" value={form.search}
        placeholder="Search Amazon.in"
        className="flex-1 px-3 text-black w-3/8 outline-none"
      />
      <button className="w-12 bg-[#febd69] h-full flex items-center justify-center text-black text-lg">
        <IoSearch />

      </button>
    </form>
  );
};

export default SearchIcon;
