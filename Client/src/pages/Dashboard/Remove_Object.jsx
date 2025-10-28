import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { Scissors, Sparkle } from "lucide-react";
import React, { useState } from "react";
import Lodings from "../../components/Dashboard/Loding";

function Remove_Object() {
  const [input, setInput] = useState(null); // should be a File, not a string
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [obj, setObj] = useState("");

  const { getToken } = useAuth();

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", input);
      formData.append("object", desc);

      const token = await getToken();

      const { data } = await axios.post(
        "http://localhost:5000/ai/removeobject",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (data.success) {
        setObj(data.imageUrl);
      }
    } catch (error) {
      console.error("Error uploading:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" w-270 mx-auto px-4">
      <div className="py-10 px-2 flex gap-8 h-[100%] ">
        {/* Section 1 */}
        <div className="w-1/2 bg-[#FFFFFF]  shadow-md rounded-md px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Sparkle className="text-[#437AF5]" />
            Object Removal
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
            <label
              htmlFor="Image"
              className="block text-md font-medium text-gray-700 mt-4"
            >
              Describe Your Image
            </label>
            <textarea
              rows={5}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              type="text"
              placeholder="e.g., car in background, tree from the image"
              className="w-full border border-gray-300 rounded-md p-2 mt-2"
              required
            />
            <h1 className="mt-3 text-[#6F6F6F] text-sm">
              Be specific about what you want to remove
            </h1>
            <button
              disabled={loading}
              type="submit"
              className="bg-gradient-to-r cursor-pointer flex justify-center gap-2 text-[#FFFFFF] from-[#417DF6] to-[#8E37EB] mt-4 w-full p-2 rounded-md"
            >
              {loading ? <Lodings /> : <Scissors />}
              Remove background
            </button>
          </form>
        </div>
        {/* Section 2 */}
        <div className="w-1/2 bg-[#FFFFFF]  shadow-md rounded-md  px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Scissors className="text-[#437AF5]" /> Generated image
          </h1>
          {!obj ? (
            <div className="flex flex-col h-full  gap-2 justify-center items-center ">
              <Scissors className="text-zinc-300" size={70} />
              <p className="text-[#64748B]">
                Enter a topic and click “Generate article ” to get started
              </p>
            </div>
          ) : (
            <img
              src={obj}
              alt="obj"
              className="w-full h-100 mt-3 object-cover"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Remove_Object;
