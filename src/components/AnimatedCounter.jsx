import React, { useRef } from "react";
import { counterItems } from "../constants";
import { div } from "three/tsl";

const AnimatedCounter = () => {
  const counterRef = useRef(null);
  return (
    <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item) => (
          <div
            className="bg-zinc-900 rounded-lg p-10 flex flex-col
         justify-center"
          >
            <div
              key={item.label}
              className="counter-number
          text-white-50 text-5xl font-bold mb-2"
            >
              0 {item.suffix}
            </div>
            <div>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
