import { useAuth } from "@clerk/clerk-react";
import { Image, Sparkle } from "lucide-react";
import React, { useState } from "react";
import Lodings from "../../components/Dashboard/Loding";
import axios from "axios";

function Generate_Images() {
  const imgType = [
    "Realistic",
    "Ghibli Style",
    "3D Style",
    "Cartoon Style",
    "Anime Style",
    "Fantasy Style",
  ];
  const { getToken } = useAuth();

  const [img, setimg] = useState("Realistic");
  const [dataimg, setdataimg] = useState("");
  const [Publish, setPublish] = useState(false);

  const [genimg, setgenimg] = useState("");
  const [loading, setLoading] = useState(false);

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Generate an image about ${dataimg} in ${img} style`;
      const { data } = await axios.post(
        "http://localhost:5000/ai/generateimage",
        { prompt, publish: Publish },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) {
        setgenimg(data.content);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" w-270 mx-auto px-4">
      <div className="py-10 px-2 flex gap-8  ">
        {/* Section 1 */}
        <div className="w-1/2 bg-[#FFFFFF] shadow-md rounded-md min-h-[320px] px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Sparkle className="text-[#00AD25]" />
            AI Image Generator
          </h1>
          <form onSubmit={handlesubmit}>
            <label
              htmlFor="Image"
              className="block text-md font-medium text-gray-700 mt-4"
            >
              Describe Your Image
            </label>
            <textarea
              rows={5}
              value={dataimg}
              onChange={(e) => setdataimg(e.target.value)}
              type="text"
              placeholder="Describe what you want to see in the image.."
              className="w-full border border-gray-300 rounded-md p-2 mt-2"
              required
            />
            <h1 className="mt-3">Style</h1>
            <div className="flex flex-wrap gap-3 mt-2">
              {imgType.map((length) => (
                <span
                  onClick={() => setimg(length)}
                  className={`px-2 py-1 cursor-pointer border-1 border-zinc-400 rounded-2xl 
                  ${
                    img === length
                      ? "bg-green-100 text-green-700"
                      : "text-gray-500 bg-gray-100"
                  }
                    `}
                >
                  {length}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2">
              <label className="relative  cursor-pointer">
                <input
                  onChange={() => setPublish(!Publish)}
                  type="checkbox"
                  checked={Publish}
                  className="sr-only peer"
                />
                <div className="w-11 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition"></div>
                <span className="absolute left-1 top-[2px] bg-white w-4 h-4 rounded-full peer-checked:translate-x-full transition"></span>
              </label>
              <p>Make this image public</p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r cursor-pointer flex justify-center gap-2 text-[#FFFFFF] from-[#00AD25] to-[#04FF50] mt-4 w-full p-2 rounded-md"
            >
              {loading ? <Lodings /> : <Image />}
              Generate image
            </button>
          </form>
        </div>
        {/* Section 2 */}
        <div className="w-1/2 bg-[#FFFFFF]  shadow-md rounded-md min-h-[420px] px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Image className="text-[#00AD25]" /> Generated image
          </h1>
          {!genimg ? (
            <div className="flex flex-col gap-2 justify-center items-center h-90">
              <Image className="text-zinc-300" size={70} />
              <p className="text-[#64748B]">
                Enter a topic and click “Generate article ” to get started
              </p>
            </div>
          ) : (
            <img
              src={genimg}
              alt="genimg"
              className="w-full h-100 object-cover"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Generate_Images;
