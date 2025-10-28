import { useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { Hash, Sparkle } from "lucide-react";
import React, { useState } from "react";
import Lodings from "../../components/Dashboard/Loding";
import Markdown from "react-markdown";

function Blog_Titles() {
  const CategoryLength = [
    "General",
    "Technology",
    "Business",
    "Health",
    "Lifestyle",
    "Education",
    "Travel",
    "Food",
  ];

  const { getToken } = useAuth();
  const [content, setContent] = useState("");

  const [Category, setCategory] = useState("General");
  const [Keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Write an Blog about ${Keyword} of this ${Category}`;
      const { data } = await axios.post(
        "http://localhost:5000/ai/generateblog",
        { prompt },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (data.success) {
        setContent(data.data.content);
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
        <div className="w-1/2 bg-[#FFFFFF] shadow-md rounded-md h-[320px] px-5 py-3">
          <h1 className="text-xl flex items-center gap-1  text-black">
            <Sparkle className="text-[#C341F6]" />
            AI Title Generator
          </h1>
          <form onSubmit={handlesubmit}>
            <label
              htmlFor="Keyword"
              className="block text-md font-medium text-gray-700 mt-4"
            >
              Keyword
            </label>
            <input
              value={Keyword}
              onChange={(e) => setKeyword(e.target.value)}
              type="text"
              placeholder="The future of artificial intelligence"
              className="w-full border border-gray-300 rounded-md p-2 mt-2"
              required
            />
            <h1 className="mt-3">Category</h1>
            <div className="flex flex-wrap gap-3 mt-2">
              {CategoryLength.map((length) => (
                <span
                  onClick={() => setCategory(length)}
                  className={`px-2 py-1 cursor-pointer border-1 border-zinc-400 rounded-2xl 
                  ${
                    Category === length
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-500 bg-gray-100"
                  }
                    `}
                >
                  {length}
                </span>
              ))}
            </div>
            {/* <h1>sss</h1> */}
            <button
              disabled={loading}
              type="submit"
              className="bg-gradient-to-r cursor-pointer flex justify-center gap-2 text-[#FFFFFF] from-[#C341F6] to-[#8E37EB] mt-4 w-full p-2 rounded-md"
            >
              {loading ? <Lodings /> : <Hash />}
              Generate Title
            </button>
          </form>
        </div>
        {/* Section 2 */}
        <div className="w-1/2 bg-[#FFFFFF] overflow-y-scroll h-124  shadow-md rounded-md min-h-[420px] px-5 py-3">
          {!content ? (
            <>
              <h1 className="text-xl flex items-center gap-1  text-black">
                <Hash className="text-[#8E37EB]" /> Generated titles
              </h1>
              <div className="flex flex-col gap-2 justify-center items-center h-90">
                <Hash className="text-zinc-300" size={70} />
                <p className="text-[#64748B]">
                  Enter a topic and click “Generate article ” to get started
                </p>
              </div>
            </>
          ) : (
            <div>
              <h1 className="text-xl flex items-center gap-1  text-black">
                <Hash className="text-[#8E37EB]" /> Generated titles
              </h1>
              <p className="text-[#64748B]">
                <Markdown>{content}</Markdown>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Blog_Titles;
