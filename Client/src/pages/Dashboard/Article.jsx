import { useAuth } from "@clerk/clerk-react";
import { Sparkle, SquarePen } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import Lodings from "../../components/Dashboard/Loding";

function Article() {
  const aeticlelength = [
    { length: 800, text: "Short (500-800 word)" },
    { length: 1200, text: "Medium (800-1200 word)" },
    { length: 1600, text: "Long (1200+ word)" },
  ];

  const { getToken } = useAuth();

  const [selectedLength, setSelectedLength] = useState(aeticlelength[0]);
  const [text, setText] = useState("");
  const [contents, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Write an article about ${text} in ${selectedLength.text}`;
      const { data } = await axios.post(
        "http://localhost:5000/ai/generatetext",
        { prompt, length: selectedLength.length },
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
            <Sparkle className="text-[#226BFF]" /> AI Article Writer
          </h1>
          <form onSubmit={handlesubmit}>
            <label
              htmlFor="Article"
              className="block text-md font-medium text-gray-700 mt-4"
            >
              Article Topic
            </label>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              type="text"
              placeholder="The future of artificial intelligence"
              className="w-full border border-gray-300 rounded-md p-2 mt-2"
              required
            />
            <h1 className="mt-3">Article Length</h1>
            <div className="flex flex-wrap gap-3 mt-2">
              {aeticlelength.map((length) => (
                <span
                  onClick={() => setSelectedLength(length)}
                  className={`px-2 py-1 cursor-pointer border-1 border-zinc-400 rounded-2xl 
                  ${
                    selectedLength.text === length.text
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-500 bg-gray-100"
                  }
                    `}
                >
                  {length.text}
                </span>
              ))}
            </div>
            {/* <h1>sss</h1> */}
            <button
              disabled={loading}
              type="submit"
              className="bg-gradient-to-r cursor-pointer flex items-center justify-center gap-2 text-[#FFFFFF] from-[#226BFF] to-[#65ADFF] mt-4 w-full p-2 rounded-md"
            >
              {loading ? <Lodings /> : <SquarePen />}
              Generate Article
            </button>
          </form>
        </div>
        {/* Section 2 */}
        <div className="w-1/2 bg-[#FFFFFF] overflow-y-scroll h-124  shadow-md rounded-md min-h-[420px] px-5 py-3">
          {!contents ? (
            <>
              <h1 className="text-xl flex items-center gap-1  text-black">
                <SquarePen className="text-[#226BFF]" /> Generated article
              </h1>
              <div className="flex flex-col gap-2 justify-center items-center h-90">
                <SquarePen className="text-zinc-300" size={70} />
                <p className="text-[#64748B]">
                  Enter a topic and click “Generate article ” to get started
                </p>
              </div>
            </>
          ) : (
            <div>
              <h1 className="text-xl flex items-center gap-1  text-black">
                <SquarePen className="text-[#226BFF]" /> Generated article
              </h1>
              <p className="text-[#64748B]">
                <Markdown>{contents}</Markdown>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Article;
