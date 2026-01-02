"use client";

import Image from "next/image";
import Intro from "./Components/Intro";
import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import ToggleButton from "./Components/ToggleButton";

export default function Home() {
  const [isIntro, setIsIntro] = useState(true)
  const [isDark, setIsDark] = useState(false);

  useEffect(()=> {
      setTimeout(()=> { 
         setIsIntro(false);
      },100)
  }, [])

  return (
    <div className={`w-screen ${isDark ? "bg-black": "bg-[#ffffff]"} `}>
      <div className="mt-10">
       {isIntro ? <Intro /> :
          (
            <Navbar dark={isDark}  setIsDark={setIsDark} />
          )
        }
    </div>
    </div>
  );
}
