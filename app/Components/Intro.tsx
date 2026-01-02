import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Intro() {
  useGSAP(() => {
    gsap.from("#intro", {
      y: -20,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
    });

  }, []);
  return (
    <div className="flex bg-black justify-center items-center min-h-screen">
      <h1 className="text-6xl text-white" id="intro">
        Rehan Pathan
      </h1>
    </div>
  );
}

export default Intro;
