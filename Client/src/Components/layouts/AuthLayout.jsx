import React from "react";
import CARD_2 from "../../assets/images/card2.png";
import { LuTrendingUpDown } from "react-icons/lu";

const AuthLayout = ({ children }) => { 
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#e5e1f7] text-[#424874]">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col px-12 py-10 justify-center">
        <h1 className="text-3xl font-bold text-[#424874] mb-8">
          Expense<span className="text-[#A6B1E1]">Tracker</span>
        </h1>
        <div className="w-full max-w-md">{children}</div>
      </div>

      {/* Right Side - Design & Branding */}
      <div className="hidden md:flex w-1/2 relative bg-gradient-to-br from-[#DCD6F7] via-[#A6B1E1] to-[#F4EEFF] items-center justify-center overflow-hidden p-12">
        {/* Decorative Shapes */}
        <div className="absolute w-48 h-48 bg-[#A6B1E1] rounded-3xl opacity-30 top-10 -left-12 blur-xl"></div>
        <div className="absolute w-56 h-64 border-[16px] border-[#424874] rounded-[40px] opacity-20 top-[40%] -right-10"></div>
        <div className="absolute w-44 h-44 bg-[#DCD6F7] rounded-2xl bottom-10 left-6 opacity-20 blur-md"></div>

        {/* Info Card & Image */}
        <div className="relative z-10 space-y-10">
          <StatsInfoCard
            icon={<LuTrendingUpDown />}
            label="Track Income & Expenses"
            value="₹430,000"
            color="bg-[#424874]"
          />
          <img
            src={CARD_2}
            alt="Dashboard Card"
            className="w-72 rounded-2xl shadow-2xl mx-auto border border-[#A6B1E1]"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;

const StatsInfoCard = ({ icon, label, value, color }) => {
  return (
    <div className="flex gap-4 items-center bg-white rounded-2xl shadow-md p-5 border border-[#DCD6F7] w-72">
      <div className={`w-14 h-14 flex items-center justify-center text-white text-xl ${color} rounded-xl shadow-lg`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-[#A6B1E1] font-medium">{label}</p>
        <h4 className="text-2xl font-semibold text-[#424874]">{value}</h4>
      </div>
    </div>
  );
};
