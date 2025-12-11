// src/components/PromoCard.jsx
import React from "react";

const PromoCard = ({ heading, items, isSigninBox }) => {
        
  if (isSigninBox) {
    // Special right-side sign-in card
    return (
      <div className="bg-white shadow p-6 h-3.2 flex flex-col justify-start">
        <h3 className="text-xl font-bold mb-4">{heading}</h3>
        <button className="bg-yellow-400 text-black px-6 py-3 rounded-full w-full max-w-xs mx-auto">
          Sign in securely
        </button>
      </div>
    );
  }
  


  return (
    <div className="bg-white shadow p-4 h-full">
      <h3 className="text-lg font-semibold mb-4">{heading}</h3>

      <div className="grid grid-cols-2 gap-3">
        {items.map((it, idx) => (
          <div key={idx} className="flex flex-col">
            <img
              src={it.img}
              alt={it.title}
              className="w-full h-24 object-cover mb-2 rounded"
            />
            <div className="text-sm text-gray-700">{it.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
  
};

export default PromoCard;
