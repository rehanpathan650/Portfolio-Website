"use client"

import { MoonStar, Sun } from "lucide-react";
import React, { useState } from "react";

interface NavbarProps {
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
}

function ToggleButton({isDark, setIsDark}: NavbarProps) {
  const [rotating, setRotating] = useState(false);
  return (
    <div
      className={`relative w-10 h-10  transition-transform duration-500  rounded-full cursor-pointer flex justify-center items-center border border-black ${
        isDark ? "bg-[#0B0F19] ": "bg-linear-to-b from-white to-[#87CEEB] "
      }`}
      onClick={() => {
        setRotating(true);
        setTimeout(() => {
          setIsDark((prev) => !prev);
          setRotating(false);
        }, 1000);
      }}
    >
      <div
        className={`absolute w-6 h-6 rounded-full`}
        style={{ transform: `rotate(${rotating}deg)` }}
      >
        {isDark ?  (
          <MoonStar color="white" 
                    className={`transition-transform duration-300 ${
              rotating ? "rotate-360" : "rotate-0"
            }`}/>
        ): (
          <Sun
            color="black"
            className={`transition-transform duration-300 ${
              rotating ? "rotate-360" : "rotate-0"
            }`}
          />
        )}
      </div>
    </div>
  );
}

export default ToggleButton;
