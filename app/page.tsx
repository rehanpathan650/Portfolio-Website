"use client";

import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import ProjectsSection from "./Components/ProjectsSection";
import { roboto } from "@/app/font/font";
import Intro from "./Components/Intro";

export default function Home() {
  const [isIntro, setIsIntro] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsIntro(false);
    }, 2000);
  }, []);

  return (
    <div
      className={`bg-[#FFFFFF] min-h-screen text-[#000000] ${roboto.className}`}
    >
      {isIntro ? <Intro />
           : <div>
        <Navbar />
        <div className="flex flex-col justify-center items-center gap-20">
          <HeroSection />
          <ProjectsSection />
        </div>
      </div>}
    </div>
  );
}
