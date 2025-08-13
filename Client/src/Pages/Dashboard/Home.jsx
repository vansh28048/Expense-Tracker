import React, { useEffect, useState } from "react";
import DashboardLayout from "../../Components/layouts/DashboardLayout";
import { useUserAuth } from "../../Hooks/useUserAuth";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import InfoCard from "../../Components/cards/InfoCard";
import {LuHandCoins, LuWalletMinimal} from "react-icons/lu"
import {IoMdCard} from "react-icons/io"
import { addThousandsSeparator } from "../../utils/helper";
import RecentTransactions from "../../Components/Dashboard/RecentTransactions";
import FinanceOverview from "../../Components/Dashboard/FinanceOverview";
import ExpenseTransaction from "../../Components/Dashboard/ExpenseTransaction";
import Last30DaysExpenses from "../../Components/Dashboard/Last30DaysExpenses";
import RecentIncomeWithChart from "../../Components/Dashboard/RecentIncomeWithChart";
import RecentIncome from "../../Components/Dashboard/RecentIncome";

const Home = () => {
  useUserAuth();

  const navigate = useNavigate();

  const [dashboardData, setdashboardData] = useState(null);
  const [loading, setloading] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;

    setloading(true);

    try {
      const response = await axiosInstance.get(
        `${API_PATHS.DASHBOARD.GET_DATA}`
      );
      if (response.data) {
        setdashboardData(response.data);
      }
    } catch (error) {
      console.log("Something went wrong. Please try again later.", error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    return () => {};
  }, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCard
            icon={<IoMdCard />}
            label="Total balance"
            value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
            color="bg-purple-600"
          />
          <InfoCard
            icon={<LuWalletMinimal />}
            label="Total Income"
            value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
            color="bg-orange-600"
          />
          <InfoCard
            icon={<LuHandCoins />}
            label="Total Expense"
            value={addThousandsSeparator(dashboardData?.totalExpenses || 0)}
            color="bg-red-600"
          />
        </div> 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 ">
          <RecentTransactions
          transactions = {dashboardData?.recentTransactions}
          onSeeMore={() => navigate("/expense")}
          />

          <FinanceOverview
          totalBalance = {dashboardData?.totalBalance || 0}
          totalIncome = {dashboardData?.totalIncome || 0}
          totalExpenses = {dashboardData?.totalExpenses || 0}
          />

          <ExpenseTransaction
          transactions={dashboardData?.last30DaysExpenses?.transactions || []}
          onSeeMore={() => navigate("/expense")}
          />

          <Last30DaysExpenses
          data={dashboardData?.last30DaysExpenses?.transactions || []}
          />

          <RecentIncomeWithChart
          data={dashboardData?.last60DaysIncome?.transactions?.slice(0, 4) || []}
          totalIncome={dashboardData?.totalIncome || 0}
          />

          <RecentIncome
          transactions={dashboardData?.last60DaysIncome?.transactions || []}
          onSeeMore={() => navigate("/income")}
          />

        </div>
      </div>
    </DashboardLayout>
  );
};

export default Home;
