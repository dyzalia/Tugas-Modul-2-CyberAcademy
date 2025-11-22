import React, { useState } from "react";

function StudentCard({ name, nim, dob, hobby }) {
  const [showHobby, setShowHobby] = useState(false);

  return (
    <div className="
      w-80 bg-white shadow-lg rounded-2xl p-6 m-4 
      transition-all duration-300 hover:shadow-2xl 
      border border-green-100
    ">
      
      <h2 className="text-xl font-bold text-green-800">{name}</h2>
      <p className="text-sm text-gray-600 mt-1">{nim}</p>
      <div className="border-t border-green-200 my-3"></div>

      <p className="text-gray-700">
        <span className="font-semibold text-green-800">Tgl. Lahir: </span>
        {dob}
      </p>

      <button
        onClick={() => setShowHobby(!showHobby)}
        className="
          mt-4 px-4 py-2 rounded-full text-sm font-semibold
          bg-green-100 text-green-900
          hover:bg-pink-200 transition 
          shadow-sm hover:shadow 
        "
      >
        {showHobby ? "Sembunyikan Hobi" : "Tampilkan Hobi"}
      </button>

      {showHobby && (
        <div className="mt-3 p-3 bg-green-50 border border-green-100 rounded-lg">
          <p className="text-gray-700 leading-relaxed">
            <span className="font-semibold text-green-800">Hobi: </span>
            {hobby}
          </p>
        </div>
      )}
    </div>
  );
}

export default StudentCard;