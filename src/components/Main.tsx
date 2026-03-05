"use client";

//Next
import Image from "next/image";
import { useState } from "react";

//Data
import data from "@/data/data";

const Main = () => {
  const [actual, setActual] = useState<number>(0);

  const prevImg = () => {
    if (actual === 0) {
      setActual(2);
    } else {
      setActual(actual - 1);
    }
  };

  const nextImg = () => {
    if (actual === 2) {
      setActual(0);
    } else {
      setActual(actual + 1);
    }
  };

  return (
    <>
      <main className="flex-1 flex flex-row items-center justify-center gap-20 mt-[7%] text-white relative">
        <button
          className="absolute top-60 left-30 border w-12 h-12 rounded-full cursor-pointer hover:border-[#1FAEBA] hover:bg-[#0E3E4A] duration-300"
          onClick={() => prevImg()}
        >
          &lt;
        </button>
        <button
          className="absolute top-60 right-30 border w-12 h-12 rounded-full cursor-pointer hover:border-[#1FAEBA] hover:bg-[#0E3E4A] duration-300"
          onClick={() => nextImg()}
        >
          &gt;
        </button>
        <Image
          src={data[actual].image}
          alt="Image logo"
          width={500}
          height={500}
          className="drop-shadow-xl drop-shadow-[#1FAEBA] hover:scale-110 duration-500"
          key={data[actual].title}
          id="imgText-entry-1"
        />
        <div
          className="flex flex-col gap-4 w-[25%] items-start"
          id="imgText-entry-2"
          key={actual}
        >
          <h2 className="text-[#1FAEBA] font-black">
            {data[actual].secundaryTitle}
          </h2>
          <h1 className="font-black text-6xl">{data[actual].title}</h1>
          <p className="opacity-70">{data[actual].desc}</p>
          <button className="bg-linear-to-r from-cyan-500 via-sky-600 to-blue-700 px-6 py-2 rounded-full text-black font-semibold cursor-pointer hover:scale-105 duration-500">
            Saiba Mais
          </button>
        </div>
      </main>
      <div className="text-white flex flex-col gap-10 items-center mt-[4%] mb-[1%]">
        <p className="font-black text-6xl opacity-30">0{actual + 1}</p>
        <ul className="flex flex-row gap-2">
          <li
            className={`w-15 h-1 ${
              actual === 0 ? "bg-[#0EE8ED]" : "bg-[#424858]"
            }`}
          ></li>
          <li
            className={`w-15 h-1 ${
              actual === 1 ? "bg-[#0EE8ED]" : "bg-[#424858]"
            }`}
          ></li>
          <li
            className={`w-15 h-1 ${
              actual === 2 ? "bg-[#0EE8ED]" : "bg-[#424858]"
            }`}
          ></li>
        </ul>
      </div>
    </>
  );
};

export default Main;
