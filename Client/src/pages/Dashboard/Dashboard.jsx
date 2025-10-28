import React, { useEffect, useState } from "react";
import { dummyCreationData } from "../../assets/assets.js";
import { Gem, Sparkle } from "lucide-react";
import { Protect, useAuth } from "@clerk/clerk-react";
import axios from "axios";
import CreationItem from "../../components/Dashboard/CreationItem.jsx";
import Lodings from "../../components/Dashboard/Loding.jsx";

function Dashboard() {
  const [CreationData, setCreationData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { getToken } = useAuth();

  // console.log("CreationDataCreationData", CreationData);

  const handleCreationData = async () => {
    setLoading(true);
    const { data } = await axios.get("http://localhost:5000/ai/getuser", {
      headers: {
        Authorization: `Bearer ${await getToken()}`,
      },
    });
    if (data.success) {
      setCreationData(data.user);
    }
    setLoading(false);
  };

  useEffect(() => {
    handleCreationData();
  }, []);

  const carddata = [
    {
      title: "Total Creations",
      icon: <Sparkle />,
      bg: { from: "#3588F2", to: "#0BB0D7" },
      data: CreationData.length,
    },
    {
      title: "Plan Status",
      icon: <Gem />,
      bg: { from: "#FF61C5", to: "#9E53EE" },
      data: (
        <Protect plan="premium" fallback="Free">
          Premium
        </Protect>
      ),
    },
  ];

  return (
    <div className=" w-270 mx-auto px-4  ">
      <div className="py-10 px-2 flex gap-20  ">
        {carddata.map((card, index) => (
          <div className="w-70 h-25 rounded-sm p-2 bg-white ">
            <div className="flex justify-between items-start">
              <h1>{card.title}</h1>
              <div
                className="rounded-xl p-2 text-white"
                style={{
                  backgroundImage: `linear-gradient(to right, ${card.bg.from}, ${card.bg.to})`,
                }}
              >
                {card.icon}
              </div>
            </div>
            <p className="font-medium text-2xl">{card.data}</p>
          </div>
        ))}
      </div>
      {loading ? (
        <div class="flex justify-center items-center h-90 ">
          <span class="w-12 h-12 border-4 border-t-transparent border-black rounded-full animate-spin shadow-[0_0_20px_rgba(255,255,255,0.5)]"></span>
        </div>
      ) : (
        <CreationItem CreationData={CreationData} />
      )}
    </div>
  );
}

export default Dashboard;
