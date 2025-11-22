import React, { useState } from "react";

function Kalkulator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    const operators = ["+", "-", "*", "/"];

    if (operators.includes(value) && operators.includes(input.slice(-1))) {
      return;
    }

    if (value === ".") {
      const parts = input.split(/[+\-*/]/);
      const lastNumber = parts[parts.length - 1];

      if (lastNumber.includes(".")) {
        return;
      }
    }

    setInput(input + value);
  };

  const calculate = () => {
    try {
      if (/[\+\-\*\/]$/.test(input)) {
        setInput("Error");
        return;
      }

      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  const clear = () => setInput("");

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-green-100 to-pink-100 p-8">

      <h1 className="text-3xl font-bold text-green-700 mb-6 drop-shadow">
        Kalkulator
      </h1>

      <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-5 border border-green-200 w-64">

        <input
          className="border border-green-300 p-3 mb-4 w-full rounded-lg text-right font-mono text-xl bg-white shadow-inner"
          type="text"
          value={input}
          readOnly
        />

        <div className="grid grid-cols-4 gap-2">

          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+","="]
            .map((btn, index) => (
              <button
                key={index}
                className={`
                  p-3 rounded-xl text-lg font-semibold shadow 
                  transition active:scale-95
                  ${btn === "="
                    ? "bg-green-400 text-white hover:bg-pink-500"
                    : "bg-green-200 text-green-900 hover:bg-pink-300"}
                `}
                onClick={() => (btn === "=" ? calculate() : handleClick(btn))}
              >
                {btn}
              </button>
          ))}

          <button
            className="col-span-4 bg-pink-400 hover:bg-green-500 text-white font-bold p-3 rounded-xl shadow active:scale-95"
            onClick={clear}
          >
            Clear
          </button>

        </div>
      </div>
    </div>
  );
}

export default Kalkulator;