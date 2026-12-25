import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-5">
      <div className="w-full max-w-sm bg-slate-800 text-white rounded-2xl shadow-xl p-6 flex flex-col gap-5">
        {/* Heading */}
        <div>
          <h1 className="text-2xl font-bold">Aditya Counter</h1>
          <p className="text-sm text-slate-400 mt-1">
            Track and manage your count
          </p>
        </div>

        {/* Count Display */}
        <div className="bg-slate-950 rounded-xl p-6 text-center">
          <p className="text-xs tracking-widest text-slate-400">
            CURRENT COUNT
          </p>

          <h2 className="text-7xl font-bold my-4">{count}</h2>

          <p className="text-sm text-slate-400">Even Number</p>
        </div>

        {/* Counter Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => {
              setCount(count - 5);
            }}
            className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold cursor-pointer"
          >
            -5
          </button>

          <button
            onClick={() => {
              setCount(count - 1);
            }}
            className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold cursor-pointer"
          >
            -1
          </button>

          <button
            onClick={() => {
              setCount(count + 1);
            }}
            className="bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold cursor-pointer"
          >
            +1
          </button>

          <button
            onClick={() => {
              setCount(count + 5);
            }}
            className="bg-green-600 hover:bg-green-700 py-3 rounded-lg font-semibold cursor-pointer"
          >
            +5
          </button>
        </div>

        {/* Custom Value */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-slate-400">Custom Value</label>

          <div className="flex gap-2">
            <input
              onChange={(e) => {
                setInputValue(e.target.value);
              }}
              type="number"
              placeholder="Enter number"
              className="w-full min-w-0 bg-slate-950 border border-slate-600 rounded-lg p-3 outline-none focus:border-blue-500"
            />

            <button
              onClick={() => {
                setCount(count + Number(inputValue));
                setInputValue("");
              }}
              className="bg-blue-600 hover:bg-blue-700 px-5 rounded-lg cursor-pointer"
            >
              Add
            </button>
          </div>
        </div>

        {/* Undo and Reset */}
        <div className="flex gap-3">
          <button
            onClick={() => {
              setCount(0);
            }}
            className="flex-1 bg-slate-600 hover:bg-slate-500 py-3 rounded-lg cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
