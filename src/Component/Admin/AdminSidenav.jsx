import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { LayoutDashboard, Edit3, Users, Wallet, DollarSign, ArrowDownCircle, Megaphone, Landmark, Notebook, TicketCheck ,Share2 } from "lucide-react";
import { LuFileSpreadsheet } from "react-icons/lu";
import { RiAdminLine } from "react-icons/ri";
import AdminNavbar from "./AdminNavebar";
import { adminRoutes } from "../../App";
import Cookies from "js-cookie";



const AdminSidenav = () => {


  const navigate = useNavigate()
  const [depositOpen, setDepositOpen] = useState(true)
  const [orderOpen, setOrderOpen] = useState(true)
  const [openMenu, setOpenMenu] = useState(() => { return Cookies.get("admin_menu") || null });

  // const stored = localStorage.getItem("admin_permission");
  // const permissions = stored ? JSON.parse(stored) : [];

  //  const permissions = ["Deposits", "Withdrawals", "balances", "ticket", "users", "payment", "announcement", "spread", "orders", "history"];
  //   localStorage.setItem("admin_permission", JSON.stringify(permissions));

  // Get permissions from localStorage (stored as JSON array)
  let permissions = [];

  try {
    const stored = Cookies.get("adminInfo");
    const parsed = stored ? JSON.parse(stored) : null;
    permissions = parsed?.permission || [];
  } catch {
    permissions = [];
  }

  // Normalize to lowercase
  permissions = permissions.map(p => p.trim().toLowerCase());

  const handleMenuClick = (menu) => {
    const newMenu = openMenu === menu ? null : menu;
    setOpenMenu(newMenu);
    Cookies.set("admin_menu", newMenu,{expires:7});
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-3 flex items-center text-[13px] font-medium rounded-lg transition-colors duration-200
     ${isActive
      ? "bg-blue-600 text-white shadow-md"
      : "text-gray-300 hover:bg-blue-500 hover:text-white"
    }`;

  return (
    <div>
      <AdminNavbar />
      <aside
        className="mt-12 pb-10 scroll-area fixed top-0 left-0 h-screen w-50 bg-gray-900  z-40 transform md:translate-x-0 transition-transform duration-300 ease-in-out"
      >

        {/* Logo / Header */}
        {/* <div className="px-6 py-4 border-b border-gray-700 ">
          <h1 className="text-lg font-bold text-white tracking-wide">
            Admin Panel
          </h1>
        </div> */}

        <ul className="py-5 space-y-0.5 text-[13px]">

          {/* Dashboard */}

          <li>
            <NavLink to={`${adminRoutes}dashboard`} className={linkClass}>
              <LayoutDashboard className="mr-3 w-5 h-5" /> Dashboard
            </NavLink>
          </li>

        {/* Orders */}
          {
            permissions.includes("orderedit") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("orders")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Edit3 className="mr-3 w-5 h-5" /> Orders
                  </span>
                </button>

                {openMenu === "orders" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}order/open`} className={linkClass}>Open Orders</NavLink></li>
                    <li><NavLink to={`${adminRoutes}order/pending`} className={linkClass}>Pending Orders</NavLink></li>
                    <li><NavLink to={`${adminRoutes}squareoff`} className={linkClass}>Auto Squareoff</NavLink></li>

                  </ul>
                )}
              </>
            )

          }

          {/* Order History */}
          {
             (permissions.includes("orderhistory") || permissions.includes("orderhistroy")) && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("history")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Landmark className="mr-3 w-5 h-5" />Order History
                  </span>
                </button>

                {openMenu === "history" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}order/buy`} className={linkClass}>Buy Orders</NavLink></li>
                    <li><NavLink to={`${adminRoutes}order/sell`} className={linkClass}>Sell Orders</NavLink></li>
                    {/* <li><NavLink to={`${adminRoutes}order/demo/buy`} className={linkClass}>Demo Buy Orders</NavLink></li>
                    <li><NavLink to={`${adminRoutes}order/demo/sell`} className={linkClass}>Demo Sell Orders</NavLink></li> */}
                  </ul>
                )}

              </>
            )
          }

        {/* USERS */}
          {
            permissions.includes("balance") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("users")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Users className="mr-3 w-5 h-5" /> Users
                  </span>
                </button>

                {openMenu === "users" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}user/all`} className={linkClass}>All Users</NavLink></li>
                    <li><NavLink to={`${adminRoutes}user/inactive`} className={linkClass}>Inactive Users</NavLink></li>
                    <li><NavLink to={`${adminRoutes}user/monitor`} className={linkClass}>Monitor Users</NavLink></li>
                    <li><NavLink to={`${adminRoutes}user/add`} className={linkClass}>Add User</NavLink></li>
                    <li><NavLink to={`${adminRoutes}addKyc`} className={linkClass}>Add User KYC</NavLink></li>
                    <li><NavLink to={`${adminRoutes}LP`} className={linkClass}>LP PNL</NavLink></li>
                  </ul>
                )}

              </>
            )
          }

          {/* DEPOSITS */}
          {permissions.includes("deposits") && (
            <>
              <button
                type="button"
                onClick={() => handleMenuClick("deposits")}
                className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
              >
                <span className="flex items-center">
                  <DollarSign className="mr-3 w-5 h-5" /> Deposits
                </span>
              </button>
              {openMenu === "deposits" && (
                <ul className="ml-5 mt-1 space-y-1">
                  <li><NavLink to={`${adminRoutes}deposit`} className={linkClass}>Deposit List</NavLink></li>
                  <li><NavLink to={`${adminRoutes}add_fund`} className={linkClass}>Add Fund</NavLink></li>
                </ul>
              )}
            </>
          )
          }

          {/* Users Withdraw */}
          {
            permissions.includes("withdrawals") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("withdrawals")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <ArrowDownCircle className="mr-3 w-5 h-5" /> Users Withdraw
                  </span>
                </button>

                {openMenu === "withdrawals" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}withdraw`} className={linkClass}>Withdrawal list</NavLink></li>
                  </ul>
                )}
              </>
            )
          }


          {/* Account Balances */}
          {
            permissions.includes("users") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("balances")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Wallet className="mr-3 w-5 h-5" /> Account Balances
                  </span>
                </button>

                {openMenu === "balances" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}update_wallet`} className={linkClass}>User Balances</NavLink></li>
                    {/* <li><NavLink to="/adduser" className={linkClass}>Adjust Balance</NavLink></li> */}
                  </ul>
                )}
              </>
            )
          }


          {/* Support Ticket */}
          {
            permissions.includes("tickets") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("tickets")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <TicketCheck className="mr-3 w-5 h-5" /> Support Ticket
                  </span>
                </button>

                {openMenu === "tickets" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}support`} className={linkClass}>Support Ticket</NavLink></li>
                    {/* <li><NavLink to="/adduser" className={linkClass}>Adjust Balance</NavLink></li> */}
                  </ul>
                )}
              </>
            )
          }
    
          {
            permissions.includes("admin") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("addadmin")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <RiAdminLine className="h-5 w-5 mr-3" /> Admin
                  </span>
                </button>

                {openMenu === "addadmin" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}payment_configuration`} className={linkClass}>Payment Configuration</NavLink></li>
                    <li><NavLink to={`${adminRoutes}add`} className={linkClass}>Add Admin</NavLink></li>
                    <li><NavLink to={`${adminRoutes}view`} className={linkClass}>View Admin</NavLink></li>
                  </ul>
                )}
              </>
            )
          }

          {/* Payment Mode */}
          {
            permissions.includes("paymentmode") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("payment")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Users className="mr-3 w-5 h-5" /> Payment Mode
                  </span>
                </button>

                {openMenu === "payment" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}usdt`} className={linkClass}>USDT</NavLink></li>
                    <li><NavLink to={`${adminRoutes}upi`} className={linkClass}>UPI</NavLink></li>
                    <li><NavLink to={`${adminRoutes}crypto`} className={linkClass}>CRYPTO</NavLink></li>
                    <li><NavLink to={`${adminRoutes}addbank`} className={linkClass}>Add Bank</NavLink></li>
                    <li><NavLink to={`${adminRoutes}banktransfer`} className={linkClass}>Bank Transfer</NavLink></li>
                  </ul>
                )}
              </>
            )
          }


          {/* Announcement */}
          {
            permissions.includes("announcement") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("announcement")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Megaphone className="mr-3 w-5 h-5" />Announcement
                  </span>
                </button>

                {openMenu === "announcement" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}user/contact`} className={linkClass}>Edit Contact</NavLink></li>
                    <li><NavLink to={`${adminRoutes}banner/create`} className={linkClass}>Create New</NavLink></li>
                    <li><NavLink to={`${adminRoutes}banner/viewall`} className={linkClass}>View All</NavLink></li>
                  </ul>
                )}
              </>
            )
          }


          {/* Spread */}
          {
            permissions.includes("addspread") && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("spread")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <LuFileSpreadsheet className="w-5 h-5 mr-3.5" />Pairs Management
                  </span>
                </button>

                {openMenu === "spread" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    <li><NavLink to={`${adminRoutes}add_spread`} className={linkClass}>Add Spread</NavLink></li>
                    <li><NavLink to={`${adminRoutes}view_spread`} className={linkClass}>View Spread</NavLink></li>
                  </ul>
                )}
              </>
            )
          }

          {/* IB */}
              {
                permissions.includes("ib") && (
                  <>
                  <button
                          type="button"
                           onClick={() => handleMenuClick("ibValues")}
                          className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                        >
                          <span className="flex items-center">
                            <Share2 className="mr-3 w-5 h-5" />IB
                          </span>
                        </button>

                {openMenu === "ibValues" && (
                          <ul className="ml-5 mt-1 space-y-1">
                            <li><NavLink to={`${adminRoutes}commission`} className={linkClass}>IB Per Lot</NavLink></li>
                            <li><NavLink to={`${adminRoutes}admin/ib/deposit`} className={linkClass}>IB Deposit</NavLink></li>
                            <li><NavLink to={`${adminRoutes}admin/ib/kyc`} className={linkClass}>IB KYC</NavLink></li>
                            <li><NavLink to={`${adminRoutes}admin/ib/all/commission`} className={linkClass}>IB Commission History</NavLink></li>
                          </ul>
                  )}          
                  </>
                )
              }

          {/* Demo Order History */}
          {
             (permissions.includes("demoorderhistory") || permissions.includes("demoorderhistory")) && (
              <>
                <button
                  type="button"
                  onClick={() => handleMenuClick("demohistory")}
                  className="w-full text-left px-3 py-3 flex justify-between items-center text-[13px] font-medium rounded-lg text-gray-300 hover:bg-blue-500 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center">
                    <Notebook className="mr-3 w-5 h-5" />Demo Order History
                  </span>
                </button>

                {openMenu === "demohistory" && (
                  <ul className="ml-5 mt-1 space-y-1">
                    {/* <li><NavLink to={`${adminRoutes}order/buy`} className={linkClass}>Buy Orders</NavLink></li>
                    <li><NavLink to={`${adminRoutes}order/sell`} className={linkClass}>Sell Orders</NavLink></li> */}
                    <li><NavLink to={`${adminRoutes}order/demo/buy`} className={linkClass}>Demo Buy Orders</NavLink></li>
                    <li><NavLink to={`${adminRoutes}order/demo/sell`} className={linkClass}>Demo Sell Orders</NavLink></li>
                  </ul>
                )}

              </>
            )
          }
                


          {/* <li className="pt-6 border-t border-gray-700">
            <button className="w-full text-left px-6 py-3 flex items-center text-[13px] font-medium text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors duration-200 cursor-pointer" onClick={()=> navigate(`${adminRoutes}login`)}>
              <FaSignOutAlt className="mr-3 text-lg" /> Logout
            </button>
          </li> */}

        </ul>
      </aside>
    </div>
  );
};

export default AdminSidenav;
