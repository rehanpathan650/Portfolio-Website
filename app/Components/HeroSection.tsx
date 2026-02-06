import React from "react";

function HeroSection() {
  return (
    <div className="flex flex-col justify-center items-center mt-20 gap-8">
      <div className="">
        <img src="/avatar.png" className="rounded-full  h-60" alt="" />
      </div>
      <div className="flex flex-col justify-center items-center text-center gap-2">
          <h1 className="text-5xl">Hello,I'm Rehan</h1>
          <h2 className="text-3xl text-center">Software Developer</h2>
      </div>
    </div>
  );
}

export default HeroSection;
