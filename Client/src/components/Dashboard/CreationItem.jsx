import React from "react";
import Markdown from "react-markdown";

function CreationItem({ CreationData }) {
  const [openIndex, setOpenIndex] = React.useState(null);

  return (
    <>
      <div className="flex flex-col   overflow-y-scroll h-[410px]  text-slate-800 px-3">
        <p className="text-base font-medium  text-slate-600">CreationItem</p>
        <div className="w-full mt-2 flex flex-col gap-4  items-start text-left">
          {CreationData.map((faq, index) => (
            <div key={index} className="flex flex-col items-start w-full">
              <div
                className="flex bg-white items-center justify-between w-full cursor-pointer border border-indigo-100 p-4 rounded"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div>
                  <h2 className="text-sm">{faq.prompt}</h2>
                  <p>
                    {faq.type}- {new Date(faq.created_at).toDateString()}
                  </p>
                </div>
                <p className="bg-[#BFDBFE] px-2 py-1 text-[#1E40AF] rounded-full">
                  {faq.type}
                </p>
              </div>
              <div
                className={`text-sm text-slate-500  overflow-hidden scroll-x-auto px-4 transition-all duration-500 ease-in-out ${
                  openIndex === index
                    ? "opacity-100 max-h-[300px] translate-y-0 pt-4"
                    : "opacity-0 max-h-0 -translate-y-2"
                }`}
              >
                {openIndex && faq.type === "img" ? (
                  <img className="w-30 h-30" src={faq.content} alt="" />
                ) : (
                  <Markdown>{faq.content}</Markdown>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CreationItem;
