import React, { useState } from "react";
import { AiToolsData } from "../assets/assets.js";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

function AiTools() {
  const { user } = useUser();
  const navigate = useNavigate();

  // console.log("cc", user);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const threshold = 22;

  const handleMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ x: y * -threshold, y: x * threshold });
  };
  return (
    <div className="mt-19 text-center">
      <h1 className="font-semibold text-3xl">Powerful AI Tools</h1>
      <p className="text-[#858585]">
        Everything you need to create, enhance, and optimize your content with
        <br />
        cutting-edge AI technology.
      </p>
      <div className="grid grid-cols-1  md:grid-cols-3 gap-4  justify-center py-10">
        {AiToolsData.map((tool) => (
          <div
            onClick={() => user && navigate(tool.path)}
            key={tool.id}
            className="rounded-xl py-2 shadow-xl overflow-hidden transition-transform duration-200 ease-out cursor-pointer max-w-80 bg-white mx-auto"
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {tool.Icon && (
              <tool.Icon
                className="w-16 h-16 mx-auto rounded-full p-4 text-white"
                style={{
                  background: `linear-gradient(to right, ${tool.bg.from}, ${tool.bg.to})`,
                }}
              />
            )}
            <h3 className="mt-3 px-4 pt-3 mb-1 text-lg font-semibold text-gray-800">
              {tool.title}
            </h3>
            <p className="text-sm px-4 pb-6 text-gray-600 w-5/6">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AiTools;
