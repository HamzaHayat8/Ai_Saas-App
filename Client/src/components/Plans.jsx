import { PricingTable } from "@clerk/clerk-react";

function PLans() {
  return (
    <div className=" mt-16 max-w-2xl mx-auto z-20 my-30 px-7 md:px-0 ">
      <div className="text-center mb-11">
        <h1 className="font-semibold text-3xl">Choose Your Plan</h1>
        <p className="text-[#858585]">
          Start for free and scale up as you grow. Find the perfect plan for
          <br /> your content creation needs.
        </p>
      </div>
      <div>
        <PricingTable />
      </div>
    </div>
  );
}

export default PLans;
