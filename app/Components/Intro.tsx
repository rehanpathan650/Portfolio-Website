import React, { useEffect, useState } from "react";

function Intro() {
  const introInfo = [
    "Hello",
    "Bonjour",
    "नमस्ते",
    "السلام علیکم",
    "Hola",
    "こんにちは",
    "Hallo",
    "Olá",
    "Ciao",
    "你好",
    "مرحبا",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const value = setInterval(() => {
      setIndex((ind) => {
        if (ind == introInfo.length - 1) {
          clearInterval(value);
          return ind;
        }
        return ind + 1;
      });
    }, 180);
  }, []);

  return (
    <div className="bg-black flex justify-center items-center text-white min-h-screen">
      <ul className="list-disc">
        <li className="text-5xl">{introInfo[index]}</li>
      </ul>
    </div>
  );
}

export default Intro;
