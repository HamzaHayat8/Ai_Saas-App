import { useAuth } from "@clerk/clerk-react";
import { Eraser, Sparkle } from "lucide-react";
import React, { useState } from "react";
import Lodings from "../../components/Dashboard/Loding";
import axios from "axios";

function Background_Removal() {
  const [input, setInput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const { getToken } = useAuth();

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("image", input);

      const { data } = await axios.post(
        "http://localhost:5000/ai/removebackground",
        formData,
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) {
        setContent(data.imageUrl);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" w-270 mx-auto px-4">
      <div className="py-10 px-2 flex gap-8 h-[100%] ">
        {/* Section 1 */}
        <div className="w-1/2 bg-[#FFFFFF] h-[50%] shadow-md rounded-md px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Sparkle className="text-[#FF4938]" />
            Background Removal
          </h1>
          <form onSubmit={handlesubmit}>
            <label
              htmlFor="Image"
              className="block text-md font-medium text-gray-700 mt-4"
            >
              Upload image
            </label>
            <input
              onChange={(e) => setInput(e.target.files[0])}
              className="w-full cursor-pointer mt-3 p-2 outline-none text-sm rounded-md border border-gray-300 text-gray-600"
              accept="image/*"
              type="file"
              name="Image"
              required
            />
            <h1 className="mt-3 text-[#6F6F6F] text-sm">
              Supports JPG, PNG, and other image formats
            </h1>
            <button
              disabled={loading}
              type="submit"
              className="bg-gradient-to-r cursor-pointer flex justify-center gap-2 text-[#FFFFFF] from-[#F6AB41] to-[#FF4938] mt-4 w-full p-2 rounded-md"
            >
              {loading ? <Lodings /> : <Eraser />}
              Remove background
            </button>
          </form>
        </div>
        {/* Section 2 */}
        <div className="w-1/2 bg-[#FFFFFF]  shadow-md rounded-md  px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Eraser className="text-[#FF4938]" /> Generated image
          </h1>
          {!content ? (
            <div className="flex flex-col h-full  gap-2 justify-center items-center ">
              <Eraser className="text-zinc-300" size={70} />
              <p className="text-[#64748B]">
                Enter a topic and click “Generate article ” to get started
              </p>
            </div>
          ) : (
            <img src={content} alt="" className="w-full mt-4 h-100" />
          )}
        </div>
      </div>
    </div>
  );
}

export default Background_Removal;
