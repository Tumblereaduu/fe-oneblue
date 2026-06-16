// import React, { useState, useRef, useEffect } from "react";
// import { LogOut } from "lucide-react";
// import logo from "../../assets/img/logo/Doin FX.svg";
// import { NavLink, useNavigate } from "react-router-dom";
// import { BACKEND_API_URL } from "../../api/config";
// import { adminRoutes } from "../../App";
// import Cookies from "js-cookie";

// const AdminNavbar = () => {
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const [stats, setStats] = useState({});
//   const [adminName, setAdminName] = useState("")
//   const dropdownRef = useRef(null);
//   const navigate = useNavigate();

//   const [utcTime, setUtcTime] = useState("");

//   // Get permissions from adminInfo
// const adminInfoRaw = Cookies.get("adminInfo");

// const permissions = adminInfoRaw
//   ? JSON.parse(adminInfoRaw)?.permission?.map(p => p.toLowerCase().trim())
//   : [];

//   // live utc time
//   useEffect(() =>{
//     const updateTime = () => {
//       const now = new Date();
//       const utc = now.toUTCString();
//       setUtcTime(utc.replace("GMT", ""));
//     };
//     updateTime();
//     const intervalId = setInterval(updateTime, 1000);
//     return () => clearInterval(intervalId);
// }, []);


// useEffect(() => {
//   const adminInfo = Cookies.get("adminInfo")
//     ? JSON.parse(Cookies.get("adminInfo"))
//     : null;

//   if (adminInfo?.admin_name) {
//     setAdminName(adminInfo.admin_name);
//   }
// }, []);



//   // Close dropdown if clicked outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Fetch stats
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch(`${BACKEND_API_URL}/admindash`);
//         const data = await res.json();
//         if (data.success) setStats(data.stats);
//       } catch (err) {
//         console.error("Error fetching dashboard stats:", err);
//       }
//     };
//     fetchData();
//   }, []);


//   // Badge style helper
//   const badgeStyle = (color) =>
//     `ml-2 px-2 py-0.5 rounded-full text-white font-semibold text-xs transition-transform duration-300 transform hover:scale-110 ${color}`;

//   return (
//     <div className="w-full bg-gray-900 border-b border-black shadow-sm flex items-center justify-between px-6 py-3 fixed top-0 left-0 right-0 z-50">
//       {/* Left side — Logo */}
//       <div className="flex items-center space-x-2" onClick={() => navigate(`${adminRoutes}dashboard`)}>
//         <img src={logo} alt="Doin FX" className="w-30 object-contain" />
//       </div>

//       {/* Right side — Links */}
//       <div className="flex items-center space-x-6 text-sm">
//         {/* Deposit */}
//         {
//           permissions.includes("deposits") && (
//        <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}deposit`}>
//           Deposit
//           {stats.deposits > 0 && (
//             <span className={badgeStyle("bg-yellow-500 animate-pulse")}>{stats.deposits}</span>
//           )}
//         </NavLink>
//           )
//         }
//    {/* Withdrawal */}
// {
//   permissions.includes("withdrawals") && (
     
//         <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}withdraw`}>
//           Withdrawal
//           {stats.withdrawals > 0 && (
//             <span className={badgeStyle("bg-orange-500 animate-pulse")}>{stats.withdrawals}</span>
//           )}
//         </NavLink>
//   )
// } 

//         {/* Support */}
//         {
//           permissions.includes("tickets") && (
//         <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}support`}>
//           Support
//           {stats.support > 0 && (
//             <span className={badgeStyle("bg-pink-500 animate-pulse")}>{stats.support}</span>
//           )}
//         </NavLink>
//           )
//         }


//         {/* KYC */}
//         {
//           permissions.includes("kyc") && (
//             <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}kyc`}>
//                 KYC Verification
//           {stats.pendingKYC > 0 && (
//             <span className={badgeStyle("bg-indigo-500 animate-pulse")}>{stats.pendingKYC}</span>
//           )}
//             </NavLink>
//           )
//         }

//           {/* IB */}
//         {
//           permissions.includes("ib") && (
//             <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}admin/ib/deposit`}>
//                 IB Deposit
//           {stats.ibPending > 0 && (
//             <span className={badgeStyle("bg-[#10B981] animate-pulse")}>{stats.ibPending}</span>
//           )}
//             </NavLink>
//           )
//         }

//            {/* IB KYC*/}
//         {
//           permissions.includes("ib") && (
//             <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}admin/ib/kyc`}>
//                 IB KYC
//           {stats.ibKYCPending > 0 && (
//             <span className={badgeStyle("bg-[#FE01E7] animate-pulse")}>{stats.ibKYCPending}</span>
//           )}
//             </NavLink>
//           )
//         }

//       </div>

//       {/* User dropdown */}
//       {/* live utc time display */}
//       <div className="text-white text-sm">
//         <div className="text-white">
//           <span className="font-semibold text-orange-400">UTC Time:</span> {utcTime}
//         </div>
//       </div>

//       <div className="relative" ref={dropdownRef}>
//         <button
//           onClick={() => setDropdownOpen(!dropdownOpen)}
//           className="flex items-center space-x-1 text-white cursor-pointer focus:outline-none"
//         >
//           <span className="font-medium">{adminName || "Admin"}</span>
//         </button>

//         {dropdownOpen && (
//           <div className="absolute right-0 mt-2 w-40 bg-gray-800 text-white rounded-lg shadow-lg border border-gray-700 z-50">
//             <ul className="py-2 text-sm">
//               <li className="px-4 py-2 hover:bg-gray-700 flex items-center space-x-2 text-red-400 cursor-pointer" onClick={()=>{
//                  Cookies.remove("adminInfo");
//                  Cookies.remove("admin_menu");
//                  Cookies.remove("adminToken");
//                  Cookies.remove("isAdminLoggedIn");
//                  Cookies.remove("token_exp");
//                     // ✅ NEW: Also clear localStorage (for getAdminInfo helper)
//    localStorage.removeItem("token");
//    localStorage.removeItem("admin");
//                 navigate(`${adminRoutes}login`)
//               }}>
//                 <LogOut size={16} />
//                 <span>Logout</span>
//               </li>
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminNavbar;


import React, { useState, useRef, useEffect } from "react";
import { LogOut } from "lucide-react";
import logo from "../../assets/img/logo/Doin FX.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { BACKEND_API_URL } from "../../api/config";
import { adminRoutes } from "../../App";
import Cookies from "js-cookie";

const AdminNavbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [stats, setStats] = useState({});
  const [adminName, setAdminName] = useState("")
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const [utcTime, setUtcTime] = useState("");

  // Get permissions from adminInfo
  const adminInfoRaw = Cookies.get("adminInfo");

  const permissions = adminInfoRaw
    ? JSON.parse(adminInfoRaw)?.permission?.map(p => p.toLowerCase().trim())
    : [];

  // live utc time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.toUTCString();
      setUtcTime(utc.replace("GMT", ""));
    };
    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  // ✅ FIXED: "Cookie" → "Cookies"
  useEffect(() => {
    const adminInfo = Cookies.get("adminInfo")
      ? JSON.parse(Cookies.get("adminInfo"))  // ← FIXED HERE!
      : null;

    if (adminInfo?.admin_name) {
      setAdminName(adminInfo.admin_name);
    }
  }, []);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch stats
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${BACKEND_API_URL}/admindash`);
        const data = await res.json();
        if (data.success) setStats(data.stats);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      }
    };
    fetchData();
  }, []);

  // Badge style helper
  const badgeStyle = (color) =>
    `ml-2 px-1.5 py-0.5 rounded-full text-white font-semibold text-[10px] transition-transform duration-300 transform hover:scale-110 ${color}`;

  return (
    <div className="w-full bg-gray-900 border-b border-black shadow-sm flex items-center justify-between px-6 py-3 fixed top-0 left-0 right-0 z-50">
      {/* Left side — Logo */}
      <div className="flex items-center space-x-2" onClick={() => navigate(`${adminRoutes}dashboard`)}>
        <img src={logo} alt="Doin FX" className="w-30 object-contain" />
      </div>

      {/* Right side — Links */}
      <div className="flex items-center space-x-6 text-[13px]">
        {/* Deposit */}
        {
          permissions.includes("deposits") && (
            <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}deposit`}>
              Deposit
              {stats.deposits > 0 && (
                <span className={badgeStyle("bg-yellow-500 animate-pulse")}>{stats.deposits}</span>
              )}
            </NavLink>
          )
        }
        {/* Withdrawal */}
        {
          permissions.includes("withdrawals") && (
            <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}withdraw`}>
              Withdrawal
              {stats.withdrawals > 0 && (
                <span className={badgeStyle("bg-orange-500 animate-pulse")}>{stats.withdrawals}</span>
              )}
            </NavLink>
          )
        }

        {/* Support */}
        {
          permissions.includes("tickets") && (
            <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}support`}>
              Support
              {stats.support > 0 && (
                <span className={badgeStyle("bg-pink-500 animate-pulse")}>{stats.support}</span>
              )}
            </NavLink>
          )
        }

        {/* KYC */}
        {
          permissions.includes("kyc") && (
            <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}kyc`}>
              KYC Verification
              {stats.pendingKYC > 0 && (
                <span className={badgeStyle("bg-indigo-500 animate-pulse")}>{stats.pendingKYC}</span>
              )}
            </NavLink>
          )
        }

        {/* IB */}
        {
          permissions.includes("ib") && (
            <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}admin/ib/deposit`}>
              IB Deposit
              {stats.ibPending > 0 && (
                <span className={badgeStyle("bg-[#10B981] animate-pulse")}>{stats.ibPending}</span>
              )}
            </NavLink>
          )
        }

        {/* IB KYC */}
        {
          permissions.includes("ib") && (
            <NavLink className="text-white hover:text-gray-400 flex items-center" to={`${adminRoutes}admin/ib/kyc`}>
              IB KYC
              {stats.ibKYCPending > 0 && (
                <span className={badgeStyle("bg-[#FE01E7] animate-pulse")}>{stats.ibKYCPending}</span>
              )}
            </NavLink>
          )
        }
      </div>

      {/* User dropdown */}
      {/* live utc time display */}
      <div className="text-white text-[13px]">
        <div className="text-white">
          <span className="font-semibold text-orange-400">UTC Time:</span> {utcTime}
        </div>
      </div>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center space-x-1 text-white cursor-pointer focus:outline-none"
        >
          <span className="font-medium">{adminName || "Admin"}</span>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-gray-800 text-white rounded-lg shadow-lg border border-gray-700 z-50">
            <ul className="py-2 text-sm">
              <li className="px-4 py-2 hover:bg-gray-700 flex items-center space-x-2 text-red-400 cursor-pointer" onClick={() => {
                // ✅ EXISTING: Clear Cookies
                Cookies.remove("adminInfo");
                Cookies.remove("admin_menu");
                Cookies.remove("adminToken");
                Cookies.remove("isAdminLoggedIn");
                Cookies.remove("token_exp");

                // ✅ NEW: Also clear localStorage (for getAdminInfo helper)
                localStorage.removeItem("token");
                localStorage.removeItem("admin");

                navigate(`${adminRoutes}login`)
              }}>
                <LogOut size={16} />
                <span>Logout</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminNavbar;
