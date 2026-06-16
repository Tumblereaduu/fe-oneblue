import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { BACKEND_API_URL } from "../api/config";
import tradingicon from "../assets/img/doinTradingSidebarIcons/Bar graph.svg";
import myaccounticon from "../assets/img/doinTradingSidebarIcons/Layout.svg";
import dashboardicon from "../assets/img/doinTradingSidebarIcons/Wallet.svg";
import withdrawalicon from "../assets/img/doinTradingSidebarIcons/Withdraw.svg";
import positiomicon from "../assets/img/doinTradingSidebarIcons/Check mark.svg";
import { useAccountType } from "./hooks/accountTypeContext";
import { button } from "framer-motion/client";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../context/ThemeContext";

export default function DoinSidebar() {
  const navigate = useNavigate();
  const [kycVerified, setKycVerified] = useState(false);
  const { token, user } = useAuth();
  const { accountType, setAccountType } = useAccountType();
  const { isDark } = useTheme();

  // ─── Dark colour tokens ───
  const dk = {
    bg: "bg-[#141D22]",
    border: "border-[#2A3640]",
    text: "text-[#E8EDF0]",
    muted: "text-[#6B7B88]",
    activeText: "text-orange-400",
    divider: "border-[#2A3640]",
  };

  // FETCH KYC STATUS
  useEffect(() => {
    if (!user?.user_id) return;

    const fetchKYCStatus = async () => {
      try {
        const { data } = await axios.get(
          `${BACKEND_API_URL}/kyc/status/${user.user_id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const kyc = Array.isArray(data) ? data[0] : data;

        if (!kyc) {
          setKycVerified(false);
          return;
        }

        const photo1 = kyc.photo_id_1_status?.toLowerCase() || "";
        const photo2 = kyc.photo_id_2_status?.toLowerCase() || "";
        const photo3 = kyc.photo_id_3_status?.toLowerCase() || "";

        setKycVerified(
          photo1 === "approved" &&
            photo2 === "approved" &&
            photo3 === "approved"
        );
      } catch (error) {
        console.error("Failed to fetch KYC status", error);
        setKycVerified(false);
      }
    };

    fetchKYCStatus();
  }, [user, token]);

  // MENU WITH CUSTOM ONCLICK LOGIC FOR WITHDRAWAL
  const menu = [
    { name: "My Account", icon: myaccounticon, path: "/dashboard" },
    { name: "Trading", icon: tradingicon, path: "/trading" },
    {
      name: "Deposit",
      icon: dashboardicon,
      type: "button",
      onClick: () => {
        if (accountType === "DEMO") {
          toast.warning("Switch Into Real Account");
          return;
        }
        navigate("/deposit");
      },
    },
    {
      name: "Withdrawal",
      icon: withdrawalicon,
      type: button,
      onClick: () => {
        if (accountType === "DEMO") {
          toast.warning("Switch Into Real Account");
          return;
        }
        if (kycVerified) {
          navigate("/withdraw");
        } else {
          toast.warning("Please complete your KYC verification before withdrawal.");
        }
      },
    },
    { name: "Positions", icon: positiomicon, path: "/position" },
  ];

  return (
    <div className="flex h-screen">
      
      {/* Sidebar */}
      <div className={`w-18 flex flex-col items-center py-5 gap-5 border-r-2 transition-colors duration-300 ${
        isDark ? `${dk.bg} ${dk.border}` : "bg-white border-gray-300"
      }`}>
        {menu.map((item, index) => {
          const isCustomClick = item.onClick !== undefined;

          return (         
            <div
              key={index}
              onClick={isCustomClick ? item.onClick : undefined}
              className="w-full flex flex-col items-center"
            >
              <NavLink
                to={isCustomClick ? '' : item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center text-md p-1.5 cursor-pointer transition-colors duration-300 
                  ${item.path && isActive
                    ? `font-bold ${isDark ? dk.activeText : "text-orange-400"}`
                    : isDark ? dk.text : "text-gray-700"
                  }`
                }
              >         
                <div className={`${isDark && !(item.path && false) ? "brightness-0 invert" : ""}`}>
                  <img src={item.icon} className="w-6" />
                </div>
                <span className={`mt-1 text-[9px] font-bold transition-colors duration-300 ${
                  isDark ? dk.muted : ""
                }`}>{item.name}</span>
              </NavLink>
            </div>
          );
        })}

        {/* Theme Toggle at BOTTOM */}
        <div className={`mt-auto pt-4 border-t-2 w-full flex justify-center transition-colors duration-300 ${
          isDark ? dk.divider : "border-gray-200"
        }`}>
          <ThemeToggle />
        </div>
      </div>
    </div>
    
  );
}
