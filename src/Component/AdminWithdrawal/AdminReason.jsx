// import React, { useState, useEffect } from "react";
// import AdminSidenav from "../Admin/AdminSidenav";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { BACKEND_API_URL } from "../../api/config";

// const AdminReason = () => {
//   const { id } = useParams();
//   const [withdraw, setWithdraw] = useState(null);
//   const [showRejectModel, setShowRejectModel] = useState(false);
//   const [rejectReason, setRejectReason] = useState("");
//   const [actionTaken, setActionTaken] = useState(false); // Disable buttons after action
//   const [confirmAction, setConfirmAction] = useState(null); // "verify" or "reject"
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchWithdraw = async () => {
//       try {
//         const { data } = await axios.get(`${BACKEND_API_URL}/withdrawal/${id}`);
//         setWithdraw(data);
//       } catch (error) {
//         console.error("Failed to fetch withdraw:", error);
//       }
//     };
//     fetchWithdraw();
//   }, [id]);

//   if (!withdraw)
//     return <p className="text-center mt-10 text-white">Loading withdraw details...</p>;

//   const handleStatusUpdate = async (newStatus, reason) => {
//     try {
//       await axios.put(`${BACKEND_API_URL}/withdrawal/${id}/status`, {
//         withdrawal_status: newStatus,
//         withdrawal_reject_reason: reason,
//       });
//       setWithdraw({ ...withdraw, withdrawal_status: newStatus, withdrawal_reject_reason: reason });
//       setActionTaken(true);
//       setConfirmAction(null);
//       toast.success(`Withdrawal ${newStatus} successfully!`);
//       setShowRejectModel(false);
//       setRejectReason("");
//     } catch (error) {
//       console.error("Failed to update status", error);
//       toast.error("Failed to update withdrawal");
//     }
//   };

//   const handleVerifyClick = () => {
//     if (!actionTaken) {
//       setConfirmAction("verify");
//     }
//   };

//   const handleRejectClick = () => {
//     if (!actionTaken) {
//       setShowRejectModel(true);
//       setConfirmAction("reject");
//     }
//   };

//   const handleConfirmVerify = () => {
//     handleStatusUpdate("completed");
//   };

//   const handleConfirmReject = () => {
//     if (!rejectReason.trim()) {
//       toast.warn("Please enter a reason for rejection");
//       return;
//     }
//     handleStatusUpdate("rejected", rejectReason);
//   };

//   // const currencyLabel =
//   //   withdraw.payment_method.toLowerCase() === "usdt" ? "USD" : "INR";

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden mt-10">
//       <ToastContainer position="top-right" autoClose={2500} />
//       {/* Sidebar */}
//       <div className="md:w-64 hidden md:block">
//         <AdminSidenav />
//       </div>

//       {/* Main content */}
//       <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-10">
//         <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl px-8 py-6 animate-fade-in">
//           <div className="flex justify-center items-center relative mb-6">
//           <h2 className="text-2xl font-bold text-white mb-6 text-center">
//             Withdraw Details
//           </h2>
//            <button className="text-white font-bold text-xl px-3 py-1 transition right-4 absolute"onClick={() => navigate(-1)} >X</button>  
//     </div>

//           {/* General Details */}
//           <div className="space-y-4 text-sm text-white/80">
//             <div className="flex justify-between">
//               <span className="font-medium">Withdraw ID</span>
//               <span>{withdraw.withdrawal_id}</span>
//             </div>
//                 <div className="flex justify-between">
//               <span className="font-medium">User ID</span>
//               <span>{withdraw.user_id}</span>
//             </div>
//                 <div className="flex justify-between">
//               <span className="font-medium">Username</span>
//               <span>{withdraw.username}</span>
//             </div>
//                 <div className="flex justify-between">
//               <span className="font-medium">Email</span>
//               <span>{withdraw.email}</span>
//             </div>        
//             <div className="flex justify-between">
//               <span className="font-medium">Payment Type</span>
//               <span className="capitalize">{withdraw.payment_method}</span>
//             </div>
//             {/* <div className="flex justify-between">
//               <span className="font-medium">Request Amount ({currencyLabel})</span>
//               <span>
//                 {currencyLabel === "USD" ? `$${withdraw.requested_amount_usd}` : `₹${withdraw.requested_amount_usd}`}
//               </span>
//             </div> */}
//              <div className="flex justify-between">
//               <span className="font-medium">Requested Amount (USD)</span>
//               <span className="capitalize">$ {withdraw.requested_amount_usd}</span>
//             </div>
//               <div className="flex justify-between">
//               <span className="font-medium">Transfer Amount (USD)</span>
//               <span className="capitalize">$ {withdraw.transfer_amount_usd}</span>
//             </div>
//             <div className="flex justify-between">
//               <span className="font-medium">Fee</span>
//               <span>{withdraw.fee}</span>
//             </div>
//                   <div className="flex justify-between">
//               <span className="font-medium">Fee Percentage</span>
//               <span>{withdraw.fee_percentage}%</span>
//             </div>
//             <div className="flex justify-between">
//               <span className="font-medium">{withdraw.payment_method === "usdt"? "USDT BEP 20 Address" : withdraw.payment_method === "upi" ? "UPI Transcation Id" : "Transctaion Id" }</span>
//               <span>{withdraw.payment_address_upi_id || "-"}</span>
//             </div>
//             <div className="flex justify-between">
//               <span className="font-medium">Status</span>
//               <span className={`capitalize font-bold ${withdraw.withdrawal_status === "completed" ? "text-green-400" : withdraw.withdrawal_status === "rejected" ? "text-red-500" : "text-yellow-400"}`}>
//                 {withdraw.withdrawal_status}
//               </span>
//             </div>
//             <div className="flex justify-between">
//               <span className="font-medium">Requested At</span>
//               <span>{new Date(withdraw.withdrawal_request_at).toLocaleString()}</span>
//             </div>
//            <div className="flex justify-between items-center">
//                 <span className="font-medium">QR Code</span>

//                {withdraw.qr_payment_screenshot ? (
//                   <img src={withdraw.qr_payment_screenshot} alt="QR Screenshot"
//                   className="w-28 h-28 object-cover rounded-lg border border-white/20 cursor-pointer hover:scale-105 transition"
//                     onClick={() => window.open(withdraw.qr_payment_screenshot, "_blank")}
//                       />
//                      ) : (
//                     <span className="text-red-400">Not Uploaded</span>
//                   )}
//                 </div>

//           </div>

//           {/* Bank Details */}
//           {withdraw.payment_method.toLowerCase() === "bank transfer" && (
//             <div className="mt-8">
//               <h3 className="text-lg font-semibold text-white mb-4">Bank Details</h3>
//               <div className="space-y-3 text-sm text-white/80">
//                 <div className="flex justify-between">
//                   <span className="font-medium">Account Holder Name:</span>
//                   <span>{withdraw.bank_account_holder_name}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="font-medium">Account Number:</span>
//                   <span>{withdraw.bank_account_number}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="font-medium">IFSC Code:</span>
//                   <span>{withdraw.bank_ifsc_code}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="font-medium">Bank Name:</span>
//                   <span>{withdraw.bank_name}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="font-medium">Branch:</span>
//                   <span>{withdraw.bank_branch_name}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="font-medium">Country:</span>
//                   <span>{withdraw.country}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Action Buttons */}
//           {withdraw.withdrawal_status === "pending" && (
//           <div className="flex gap-4 mt-10 justify-center">
//             <button
//               className={`px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition ${actionTaken ? "opacity-50 cursor-not-allowed" : ""}`}
//               onClick={handleVerifyClick}
//               disabled={actionTaken}
//             >
//               Verify
//             </button>
//             <button
//               className={`px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition ${actionTaken ? "opacity-50 cursor-not-allowed" : ""}`}
//               onClick={handleRejectClick}
//               disabled={actionTaken}
//             >
//               Reject
//             </button>
//           </div>
//           )}
//         </div>

//         {/* Confirm Modal */}
//         {(confirmAction === "verify" || showRejectModel) && (
//           <div className="fixed inset-0 flex items-center justify-center z-50 b bg-opacity-30 backdrop-blur-sm">
//             <div className="bg-white/90 rounded-2xl shadow-2xl w-[500px] max-w-full p-6 space-y-5">
//               <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">
//                 {confirmAction === "verify" ? "Confirm Verification" : "Reject Withdrawal"}
//               </h3>

//               {confirmAction === "reject" && (
//                 <textarea
//                   rows={5}
//                   className="w-full text-black border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
//                   placeholder="Enter reason for rejection..."
//                   value={rejectReason}
//                   onChange={(e) => setRejectReason(e.target.value)}
//                 />
//               )}

//               <div className="flex justify-end gap-3">
//                 <button
//                   className="px-4 py-2 bg-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-400 transition"
//                   onClick={() => {
//                     setConfirmAction(null);
//                     setShowRejectModel(false);
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   className={`px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition ${confirmAction === "reject" && !rejectReason.trim() ? "opacity-50 cursor-not-allowed" : ""}`}
//                   onClick={confirmAction === "verify" ? handleConfirmVerify : handleConfirmReject}
//                   disabled={confirmAction === "reject" && !rejectReason.trim()}
//                 >
//                   {confirmAction === "verify" ? "Confirm" : "Submit"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>

//       {/* Background gradient orbs */}
//       {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}
//     </div>
//   );
// };

// export default AdminReason;

import React, { useEffect, useState } from "react";
import AdminSidenav from "../Admin/AdminSidenav";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BACKEND_API_URL } from "../../api/config";
import { adminRoutes } from "../../App";

// Helper to get current admin info from token
// Standardized Frontend Helper
const getAdminInfo = () => {
  try {
    // 1. Check 'admin' object (usually in AdminDeposit.jsx)
    const adminData = localStorage.getItem('admin');
    if (adminData) {
      const parsed = JSON.parse(adminData);
      return { 
        admin_id: parsed.id || null, 
        admin_name: parsed.admin_name || parsed.name || null 
      };
    }
    
    // 2. Check Token (for other pages)
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      const payload = JSON.parse(atob(storedToken.split(".")[1]));
      return {
        admin_id: payload.id || null,
        admin_name: payload.name || payload.admin_name || payload.username || null
      };
    }
  } catch (e) {
    console.log("Could not parse admin info", e);
  }
  return { admin_id: null, admin_name: null };
};

// Helper component for Action Details section
const WithdrawActionDetailsBlock = ({ status, adminName, actionTime, rejectReason }) => {
  const isPending = !status || status === "pending";
  const isApproved = status === "completed";
  const isRejected = status === "rejected";

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
      <h3 className="text-sm font-bold text-white/70 uppercase tracking-wider border-b border-white/10 pb-2">
        Action Details
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Status */}
        {/* <div>
          <span className="text-white/50 text-xs block mb-1">Status</span>
          {isPending ? (
            <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
              ⏳ Pending
            </span>
          ) : isApproved ? (
            <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase bg-green-500/20 text-green-400 border border-green-500/30">
              ✅ Approved
            </span>
          ) : isRejected ? (
            <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase bg-red-500/20 text-red-400 border border-red-500/30">
              ❌ Rejected
            </span>
          ) : (
            <span className="text-gray-400 text-xs">{status}</span>
          )}
        </div> */}

        {/* Action By */}
        <div>
          <span className="text-white/50 text-xs block mb-1">Action By</span>
          {adminName ? (
            <span className="text-cyan-300 text-sm font-semibold">{adminName}</span>
          ) : (
            <span className="text-gray-500 text-sm">—</span>
          )}
        </div>

        {/* Action Time */}
        <div>
          <span className="text-white/50 text-xs block mb-1">Action Time</span>
          {actionTime ? (
            <span className="text-white/80 text-sm">{new Date(actionTime).toLocaleString()}</span>
          ) : (
            <span className="text-gray-500 text-sm">—</span>
          )}
        </div>

        {/* Rejection Reason (only if rejected) */}
        {isRejected && rejectReason && (
          <div className="sm:col-span-2">
            <span className="text-white/50 text-xs block mb-1">Rejection Reason</span>
            <span className="text-red-400 text-sm">{rejectReason}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const AdminReason = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { setAdminWithdraw } = location.state || {};
  const [confirmApprove, setConfirmApprove] = useState(false);
  const [withdraw, setWithdraw] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rejectModel, setRejectModel] = useState({ open: false, reason: "" });

  // Fetch withdrawal details
  useEffect(() => {
    const fetchWithdraw = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_API_URL}/withdrawal/${id}`);
        setWithdraw(data);
      } catch (error) {
        console.error("Failed to fetch withdraw:", error);
        toast.error("Failed to fetch withdrawal details");
      }
    };
    fetchWithdraw();
  }, [id]);

  if (!withdraw)
    return <p className="text-center mt-10 text-white">Loading withdraw details...</p>;

  // Approve withdrawal handler
  const handleApprove = async () => {
    try {
      setLoading(true);
      const adminInfo = getAdminInfo();
      const response = await axios.put(
        `${BACKEND_API_URL}/withdrawal/${id}/status`,
        {
          withdrawal_status: "completed",
          verified_by_admin_id: adminInfo.admin_id,
          verified_by_admin_name: adminInfo.admin_name
        }
      );

      toast.success(response.data.message || "Withdrawal completed");
      setWithdraw({
        ...withdraw,
        withdrawal_status: "completed",
        verified_by_admin_name: adminInfo.admin_name,
        withdrawal_verified_at: new Date().toISOString()
      });

      // Update parent list state (same pattern as deposit reference)
      if (typeof setAdminWithdraw === "function") {
        setAdminWithdraw((prev) =>
          prev.map((item) =>
            item.withdrawal_id === withdraw.withdrawal_id
              ? { ...item, withdrawal_status: "completed", verified_by_admin_name: adminInfo.admin_name, withdrawal_verified_at: new Date().toISOString() }
              : item
          )
        );
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to complete withdrawal");
    } finally {
      setLoading(false);
    }
  };

  // Reject withdrawal handler
  const handleRejectSubmit = async () => {
    if (!rejectModel.reason.trim()) {
      toast.warning("Please enter a reason before rejecting.");
      return;
    }

    try {
      setLoading(true);
      const adminInfo = getAdminInfo();
      await axios.put(
        `${BACKEND_API_URL}/withdrawal/${id}/status`,
        {
          withdrawal_status: "rejected",
          withdrawal_reject_reason: rejectModel.reason,
          verified_by_admin_id: adminInfo.admin_id,
          verified_by_admin_name: adminInfo.admin_name
        }
      );

      toast.success("Withdrawal rejected successfully!");
      setWithdraw({
        ...withdraw,
        withdrawal_status: "rejected",
        withdrawal_reject_reason: rejectModel.reason,
        verified_by_admin_name: adminInfo.admin_name,
        withdrawal_verified_at: new Date().toISOString()
      });

      // Update parent list state (same pattern as deposit reference)
      if (typeof setAdminWithdraw === "function") {
        setAdminWithdraw((prev) =>
          prev.map((item) =>
            item.withdrawal_id === withdraw.withdrawal_id
              ? { ...item, withdrawal_status: "rejected", verified_by_admin_name: adminInfo.admin_name, withdrawal_verified_at: new Date().toISOString() }
              : item
          )
        );
      }

      setRejectModel({ open: false, reason: "" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to reject withdrawal");
    } finally {
      setLoading(false);
    }
  };

  // const currencyLabel =
  //   withdraw.payment_method.toLowerCase() === "usdt" ? "USD" : "INR";

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <ToastContainer position="top-right" autoClose={2500} transition={Slide} />
      {/* Sidebar */}
      <div className="md:w-50 hidden md:block">
        <AdminSidenav />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center items-center p-4 mt-10 relative z-10">
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl px-5 py-5 animate-fade-in text-white">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/20 pb-3 mb-4">
            <h2 className="text-2xl font-bold text-white text-center flex-1">
              Withdraw Details
            </h2>
            <button
              className="text-gray-300 hover:text-white transition ml-4 text-xl"
              onClick={() => navigate(`${adminRoutes}withdraw`)}
            >
              X
            </button>
          </div>

          {/* Details Table - same layout as DepositReply reference */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse text-white/80">
              <tbody>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">User Name</td>
                  <td className="py-2">{withdraw.username || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">User ID</td>
                  <td className="py-2">{withdraw.user_id || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Email</td>
                  <td className="py-2">{withdraw.email || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Withdraw ID</td>
                  <td className="py-2">{withdraw.withdrawal_id}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Payment Type</td>
                  <td className="py-2 capitalize">{withdraw.payment_method}</td>
                </tr>
                {/* <div className="flex justify-between">
                  <span className="font-medium">Request Amount ({currencyLabel})</span>
                  <span>
                    {currencyLabel === "USD" ? `$${withdraw.requested_amount_usd}` : `₹${withdraw.requested_amount_usd}`}
                  </span>
                </div> */}
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Requested Amount (USD)</td>
                  <td className="py-2">$ {withdraw.requested_amount_usd}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Transfer Amount (USD)</td>
                  <td className="py-2">$ {withdraw.transfer_amount_usd}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Fee</td>
                  <td className="py-2">{withdraw.fee}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Fee Percentage</td>
                  <td className="py-2">{withdraw.fee_percentage}%</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    {withdraw.payment_method === "usdt" ? "USDT BEP 20 Address" : withdraw.payment_method === "upi" ? "UPI Transaction Id" : "Transaction Id"}
                  </td>
                  <td className="py-2">{withdraw.payment_address_upi_id || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Requested At</td>
                  <td className="py-2">{new Date(withdraw.withdrawal_request_at).toLocaleString()}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Status</td>
                  <td className="py-2">
                    <span
                      className={`px-3 py-1 rounded text-xs font-medium ${
                        withdraw.withdrawal_status === "completed"
                          ? "bg-green-500/20 text-green-300"
                          : withdraw.withdrawal_status === "rejected"
                          ? "bg-red-500/20 text-red-300"
                          : "bg-yellow-500/20 text-yellow-300"
                      }`}
                    >
                      {withdraw.withdrawal_status}
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">QR / Payment Screenshot</td>
                  <td className="py-2">
                    {withdraw.qr_payment_screenshot ? (
                      <div className="w-28 h-28 overflow-hidden rounded-lg border border-white/20">
                        <img
                          src={withdraw.qr_payment_screenshot}
                          alt="QR Screenshot"
                          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer"
                          onClick={() => window.open(withdraw.qr_payment_screenshot, "_blank")}
                        />
                      </div>
                    ) : (
                      <span className="text-red-400">Not Uploaded</span>
                    )}
                  </td>
                </tr>
              {/* UPDATED: Action Details - replaced simple row with full block */}
                <tr className="border-b border-white/20">
                  <td colSpan="2" className="py-2">
                    <WithdrawActionDetailsBlock
                      status={withdraw.withdrawal_status}
                      adminName={withdraw.verified_by_admin_name}
                      actionTime={withdraw.withdrawal_verified_at}
                      rejectReason={withdraw.withdrawal_reject_reason}
                    />
                  </td>
                </tr>

                {/* Bank Details - same pattern as deposit reference */}
                {withdraw.payment_method.toLowerCase() === "bank_transfer" && (
                  <>
                    <tr className="border-t border-white/20">
                      <td colSpan="2" className="font-semibold text-white pt-4 pb-2">Bank Details</td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">Account Holder Name</td>
                      <td className="py-2">{withdraw.bank_account_holder_name}</td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">Account Number</td>
                      <td className="py-2">{withdraw.bank_account_number}</td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">IFSC Code</td>
                      <td className="py-2">{withdraw.bank_ifsc_code}</td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">Bank Name</td>
                      <td className="py-2">{withdraw.bank_name}</td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">Branch</td>
                      <td className="py-2">{withdraw.bank_branch_name}</td>
                    </tr>
                    <tr>
                      <td className="font-medium py-2 pr-4 text-white/70">Country</td>
                      <td className="py-2">{withdraw.country}</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Actions - same pattern as deposit reference */}
          {withdraw.withdrawal_status === "pending" && (
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setConfirmApprove(true)}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {loading ? "Processing..." : "Approve"}
              </button>
              <button
                onClick={() => setRejectModel({ open: true, reason: "" })}
                disabled={loading}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Reject
              </button>
            </div>
          )}
        </div>

        {/* Reject Popup - same pattern as deposit reference */}
        {rejectModel.open && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start z-50">
            <div className="bg-white rounded-xl mt-20 p-6 w-96 shadow-2xl animate-slideDown">
              <h2 className="text-lg font-bold mb-4 text-gray-800">
                Enter Rejection Reason
              </h2>
              <textarea
                className="w-full border border-blue-400 p-2 rounded mb-4 text-black outline-blue-400"
                rows={4}
                value={rejectModel.reason}
                onChange={(e) =>
                  setRejectModel((prev) => ({
                    ...prev,
                    reason: e.target.value,
                  }))
                }
                placeholder="Type reason here..."
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setRejectModel({ open: false, reason: "" })}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectSubmit}
                  disabled={loading}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  {loading ? "Processing..." : "Submit"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirm Approve Modal - same pattern as deposit reference */}
        {confirmApprove && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
              <h2 className="text-lg font-bold mb-4 text-gray-800">
                Confirm Approval
              </h2>
              <p className="text-gray-700 mb-6">
                Are you sure you want to approve this withdrawal of ${withdraw.transfer_amount_usd}?
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setConfirmApprove(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    handleApprove();
                    setConfirmApprove(false);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Background gradient orbs */}
      {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}
    </div>
  );
};

export default AdminReason;
