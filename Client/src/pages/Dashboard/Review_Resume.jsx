import { useAuth } from "@clerk/clerk-react";
import { FileText, Sparkle } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";

function Review_Resume() {
  const [input, setInput] = useState("");
  const [alldata, setAllData] = useState([]);

  const { getToken } = useAuth();

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("resume", input);

      const { data } = await axios.post(
        "http://localhost:5000/ai/reviewresume",
        formData,
        {
          headers: { Authorization: `Bearer ${await getToken()}` },
        },
      );
      if (data.success) {
        setAllData(data);
      }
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
            <Sparkle className="text-[#00DA83]" />
            Resume Review
          </h1>
          <form onSubmit={handlesubmit}>
            <label
              htmlFor="Image"
              className="block text-md font-medium text-gray-700 mt-4"
            >
              Upload Resume
            </label>
            <input
              onChange={(e) => setInput(e.target.files[0])}
              className="w-full cursor-pointer mt-3 p-2 outline-none text-sm rounded-md border border-gray-300 text-gray-600"
              accept="application/pdf"
              type="file"
              name="Image"
              required
            />
            <h1 className="mt-3 text-[#6F6F6F] text-sm">
              Supports PDF, PNG, JPG formats
            </h1>
            <button
              type="submit"
              className="bg-gradient-to-r cursor-pointer flex justify-center gap-2 text-[#FFFFFF] from-[#00DA83] to-[#009BB3] mt-4 w-full p-2 rounded-md"
            >
              <FileText />
              Review Resume
            </button>
          </form>
        </div>
        {/* Section 2 */}
        <div className="w-1/2 bg-[#FFFFFF] overflow-y-scroll h-[500px]  shadow-md rounded-md  px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <FileText className="text-[#00DA83]" /> Analysis Results
          </h1>
          {!alldata ? (
            <div className="flex flex-col h-full  gap-2 justify-center items-center ">
              <FileText className="text-zinc-300" size={70} />
              <p className="text-[#64748B]">
                Upload your resume and click "Review Resume" to get started
              </p>
            </div>
          ) : (
            <p>
              <Markdown>{alldata.content}</Markdown>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Review_Resume;
