// import { X } from "lucide-react";
// import { useState, useEffect } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import AdminSidenav from "../Admin/AdminSidenav";
// import { Slide, ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { BACKEND_API_URL } from "../../api/config";
// import { adminRoutes } from "../../App";

// const DepositReply = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { setAdminDeposit } = location.state || {};
//   const [confirmApprove, setConfirmApprove] = useState(false);
//   const [deposit, setDeposit] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [rejectModel, setRejectModel] = useState({ open: false, reason: "" });

//   // Fetch deposit details
//   useEffect(() => {
//     const fetchDeposit = async () => {
//       try {
//         const { data } = await axios.get(
//           `${BACKEND_API_URL}/deposit/list/${id}`
//         );
//         setDeposit(data);
//       } catch (error) {
//         console.error("Failed to fetch deposit", error);
//         toast.error("Failed to fetch deposit details");
//       }
//     };

//     fetchDeposit();
//   }, [id]);

//   if (!deposit) {
//     return (
//       <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
//         <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl w-full max-w-md mx-4 p-6 text-center">
//           Loading deposit details...
//         </div>
//       </div>
//     );
//   }

//   // Approve deposit handler
//   const handleApprove = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.put(
//         `${BACKEND_API_URL}/deposit/update/${deposit.deposit_id}`,
//         { deposit_status: "completed" }
//       );

//       toast.success(response.data.message || "Deposit completed");
//       setDeposit({ ...deposit, deposit_status: "completed" });

//       if (typeof setAdminDeposit === "function") {
//         setAdminDeposit((prev) =>
//           prev.map((item) =>
//             item.deposit_id === deposit.deposit_id
//               ? { ...item, deposit_status: "completed" }
//               : item
//           )
//         );
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to complete deposit");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Reject deposit handler
//   const handleRejectSubmit = async () => {
//     if (!rejectModel.reason.trim()) {
//       toast.warning("Please enter a reason before rejecting.");
//       return;
//     }

//     try {
//       setLoading(true);
//       await axios.put(
//         `${BACKEND_API_URL}/deposit/update/${deposit.deposit_id}`,
//         {
//           deposit_status: "rejected",
//           deposit_reject_reason: rejectModel.reason,
//         }
//       );

//       toast.success("Deposit rejected successfully!");
//       setDeposit({
//         ...deposit,
//         deposit_status: "rejected",
//         deposit_reject_reason: rejectModel.reason,
//       });

//       if (typeof setAdminDeposit === "function") {
//         setAdminDeposit((prev) =>
//           prev.map((item) =>
//             item.deposit_id === deposit.deposit_id
//               ? { ...item, deposit_status: "rejected" }
//               : item
//           )
//         );
//       }

//       setRejectModel({ open: false, reason: "" });
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to reject deposit");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
//       <ToastContainer
//         position="top-right"
//         autoClose={2000}
//         hideProgressBar={false}
//         newestOnTop
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="dark"
//         transition={Slide}
//       />
//       <AdminSidenav />

//       <div className="flex-1 flex items-center justify-center p-6 relative z-10">
//         <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl w-full max-w-3xl p-6 animate-fadeIn text-white">
//           {/* Header */}
//           <div className="flex justify-between items-center border-b border-white/20 pb-3 mb-4">
//             <h2 className="text-2xl font-semibold text-white/90">
//               Deposit Details
//             </h2>
//             <button
//               onClick={() => navigate(`${adminRoutes}deposit`)}
//               className="text-gray-300 hover:text-white transition"
//             >
//               <X size={22} />
//             </button>
//           </div>

//           {/* Details Table */}
//           <div className="overflow-x-auto">
//             <table className="w-full text-sm border-collapse text-white/80">
//               <tbody>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     User Name
//                   </td>
//                   <td className="py-2">{deposit.username || "N/A"}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     User ID
//                   </td>
//                   <td className="py-2">{deposit.user_id || "N/A"}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Deposit ID
//                   </td>
//                   <td className="py-2">{deposit.deposit_id}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Payment Type
//                   </td>
//                   <td className="py-2 capitalize">{deposit.payment_method}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Currency Name
//                   </td>
//                   <td className="py-2">{deposit.currency_name}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Transaction ID
//                   </td>
//                   <td className="py-2">{deposit.transaction_id || "N/A"}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Request Amount (
//                     {deposit.payment_method.toLowerCase() === "usdt"
//                       ? "USD"
//                       : "INR"}
//                     )
//                   </td>
//                   <td className="py-2">
//                     {deposit.payment_method.toLowerCase() === "usdt"
//                       ? `$ ${deposit.enter_amount}`
//                       : `₹ ${deposit.enter_amount}`}
//                   </td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Requested Amount (USD)
//                   </td>
//                   <td className="py-2">$ {deposit.requested_amount_usd}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Transfer Amount (USD)
//                   </td>
//                   <td className="py-2">$ {deposit.transfer_amount_usd}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">Fee Percentage</td>
//                   <td className="py-2">{deposit.fee_percentage} %</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">Fee (INR)</td>
//                   <td className="py-2">{deposit.fee}</td>
//                 </tr>
//                 <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">
//                     Deposit Raised On
//                   </td>
//                   <td className="py-2">
//                     {new Date(deposit.deposit_request_at).toLocaleString()}
//                   </td>
//                 </tr>
//                 <tr>
//                   <td className="font-medium py-2 pr-4 text-white/70">Status</td>
//                   <td className="py-2">
//                     <span
//                       className={`px-3 py-1 rounded text-xs font-medium ${
//                         deposit.deposit_status === "completed"
//                           ? "bg-green-500/20 text-green-300"
//                           : deposit.deposit_status === "rejected"
//                           ? "bg-red-500/20 text-red-300"
//                           : "bg-yellow-500/20 text-yellow-300"
//                       }`}
//                     >
//                       {deposit.deposit_status}
//                     </span>
//                   </td>
//                 </tr>
//                   <tr className="border-b border-white/20">
//                   <td className="font-medium py-2 pr-4 text-white/70">Payment Screenshot</td>
//                   <td className="py-2">
//                     {deposit.payment_screenshot ? (
//                       <div className="w-28 h-28 overflow-hidden rounded-lg border border-white/20">
//                         <img
//                           src={deposit.payment_screenshot}
//                           alt="Payment Screenshot"
//                           className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer"
//                           onClick={() => window.open(deposit.payment_screenshot, "_blank")}
//                         />
//                       </div>
//                     ) : (
//                       <span className="text-red-400">Not Uploaded</span>
//                     )}
//                   </td>
//                 </tr>

//                 {/* Bank Transfer Details */}
//                 {deposit.payment_method.toLowerCase() === "bank transfer" && (
//                   <>
//                     <tr className="border-t border-white/20">
//                       <td
//                         colSpan="2"
//                         className="font-semibold text-white pt-4 pb-2"
//                       >
//                         Bank Details
//                       </td>
//                     </tr>
//                     <tr className="border-b border-white/20">
//                       <td className="font-medium py-2 pr-4 text-white/70">
//                         Bank Name
//                       </td>
//                       <td className="py-2">{deposit.bank_name}</td>
//                     </tr>
//                     <tr className="border-b border-white/20">
//                       <td className="font-medium py-2 pr-4 text-white/70">
//                         Account Number
//                       </td>
//                       <td className="py-2">{deposit.bank_account_number}</td>
//                     </tr>
//                     <tr>
//                       <td className="font-medium py-2 pr-4 text-white/70">
//                         Account Holder Name
//                       </td>
//                       <td className="py-2">{deposit.bank_holder_name}</td>
//                     </tr>
//                   </>
//                 )}
//               </tbody>
//             </table>
//           </div>

//           {/* Actions */}
//           {deposit.deposit_status === "pending" && (
//             <div className="flex justify-end gap-3 mt-6">
//               <button
//                 onClick={()=> setConfirmApprove(true)}
//                 disabled={loading}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//               >
//                 {loading ? "Processing..." : "Approve"}
//               </button>
//               <button
//                 onClick={() => setRejectModel({ open: true, reason: "" })}
//                 disabled={loading}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//               >
//                 Reject
//               </button>
//             </div>
//           )}

//           {/* Reject Popup */}
//           {rejectModel.open && (
//             <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start z-50">
//               <div className="bg-white rounded-xl mt-20 p-6 w-96 shadow-2xl animate-slideDown">
//                 <h2 className="text-lg font-bold mb-4 text-gray-800">
//                   Enter Rejection Reason
//                 </h2>
//                 <textarea
//                   className="w-full border border-blue-400 p-2 rounded mb-4 text-black outline-blue-400"
//                   rows={4}
//                   value={rejectModel.reason}
//                   onChange={(e) =>
//                     setRejectModel((prev) => ({
//                       ...prev,
//                       reason: e.target.value,
//                     }))
//                   }
//                   placeholder="Type reason here..."
//                 />
//                 <div className="flex justify-end gap-3">
//                   <button
//                     onClick={() => setRejectModel({ open: false, reason: "" })}
//                     className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleRejectSubmit}
//                     disabled={loading}
//                     className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
//                   >
//                     {loading ? "Processing..." : "Submit"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Floating background glows */}
//         {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}

// {confirmApprove && (
//   <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
//     <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
//       <h2 className="text-lg font-bold mb-4 text-gray-800">
//         Confirm Approval
//       </h2>
//       <p className="text-gray-700 mb-6">
//         Are you sure you want to approve this deposit?
//       </p>

//       <div className="flex justify-end gap-3">
//         <button
//           onClick={() => setConfirmApprove(false)}
//           className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={() => {
//             handleApprove();
//             setConfirmApprove(false);
//           }}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//         >
//           Confirm
//         </button>
//       </div>
//     </div>
//   </div>
// )}


//       </div>
//     </div>
//   );
// };

// export default DepositReply;

import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import AdminSidenav from "../Admin/AdminSidenav";
import { Slide, ToastContainer, toast } from "react-toastify";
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
const ActionDetailsBlock = ({ status, adminName, actionTime, rejectReason }) => {
  const isPending = !status || status === "pending";
  const isApproved = status === "completed";
  const isRejected = status === "rejected";

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-2 space-y-3">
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

const DepositReply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { setAdminDeposit } = location.state || {};
  const [confirmApprove, setConfirmApprove] = useState(false);
  const [deposit, setDeposit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rejectModel, setRejectModel] = useState({ open: false, reason: "" });

  // Fetch deposit details
  useEffect(() => {
    const fetchDeposit = async () => {
      try {
        const { data } = await axios.get(
          `${BACKEND_API_URL}/deposit/list/${id}`
        );
        setDeposit(data);
      } catch (error) {
        console.error("Failed to fetch deposit", error);
        toast.error("Failed to fetch deposit details");
      }
    };

    fetchDeposit();
  }, [id]);

  if (!deposit) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl w-full max-w-md mx-4 p-6 text-center">
          Loading deposit details...
        </div>
      </div>
    );
  }

  // Approve deposit handler
  const handleApprove = async () => {
    try {
      setLoading(true);
      const adminInfo = getAdminInfo();
      const response = await axios.put(
        `${BACKEND_API_URL}/deposit/update/${deposit.deposit_id}`,
        { 
          deposit_status: "completed",
          verified_by_admin_id: adminInfo.admin_id,
          verified_by_admin_name: adminInfo.admin_name
        }
      );

      toast.success(response.data.message || "Deposit completed");
      setDeposit({ 
        ...deposit, 
        deposit_status: "completed",
        verified_by_admin_name: adminInfo.admin_name,
        deposit_verified_at: new Date().toISOString()
      });

      if (typeof setAdminDeposit === "function") {
        setAdminDeposit((prev) =>
          prev.map((item) =>
            item.deposit_id === deposit.deposit_id
              ? { ...item, deposit_status: "completed", verified_by_admin_name: adminInfo.admin_name, deposit_verified_at: new Date().toISOString() }
              : item
          )
        );
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to complete deposit");
    } finally {
      setLoading(false);
    }
  };

  // Reject deposit handler
  const handleRejectSubmit = async () => {
    if (!rejectModel.reason.trim()) {
      toast.warning("Please enter a reason before rejecting.");
      return;
    }

    try {
      setLoading(true);
      const adminInfo = getAdminInfo();
      await axios.put(
        `${BACKEND_API_URL}/deposit/update/${deposit.deposit_id}`,
        {
          deposit_status: "rejected",
          deposit_reject_reason: rejectModel.reason,
          verified_by_admin_id: adminInfo.admin_id,
          verified_by_admin_name: adminInfo.admin_name
        }
      );

      toast.success("Deposit rejected successfully!");
      setDeposit({
        ...deposit,
        deposit_status: "rejected",
        deposit_reject_reason: rejectModel.reason,
        verified_by_admin_name: adminInfo.admin_name,
        deposit_verified_at: new Date().toISOString()
      });

      if (typeof setAdminDeposit === "function") {
        setAdminDeposit((prev) =>
          prev.map((item) =>
            item.deposit_id === deposit.deposit_id
              ? { ...item, deposit_status: "rejected", verified_by_admin_name: adminInfo.admin_name, deposit_verified_at: new Date().toISOString() }
              : item
          )
        );
      }

      setRejectModel({ open: false, reason: "" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to reject deposit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Slide}
      />
      <AdminSidenav />

      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl w-full max-w-3xl p-5 mt-10 animate-fadeIn text-white">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-white/20 pb-3 mb-4">
            <h2 className="text-2xl font-semibold text-white/90">
              Deposit Details
            </h2>
            <button
              onClick={() => navigate(`${adminRoutes}deposit`)}
              className="text-gray-300 hover:text-white transition"
            >
              <X size={22} />
            </button>
          </div>

          {/* Details Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse text-white/80">
              <tbody>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    User Name
                  </td>
                  <td className="py-2">{deposit.username || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    User ID
                  </td>
                  <td className="py-2">{deposit.user_id || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Deposit ID
                  </td>
                  <td className="py-2">{deposit.deposit_id}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Payment Type
                  </td>
                  <td className="py-2 capitalize">{deposit.payment_method}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Currency Name
                  </td>
                  <td className="py-2">{deposit.currency_name}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Transaction ID
                  </td>
                  <td className="py-2">{deposit.transaction_id || "N/A"}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Request Amount (
                    {deposit.payment_method.toLowerCase() === "usdt"
                      ? "USD"
                      : "INR"}
                    )
                  </td>
                  <td className="py-2">
                    {deposit.payment_method.toLowerCase() === "usdt"
                      ? `$ ${deposit.enter_amount}`
                      : `₹ ${deposit.enter_amount}`}
                  </td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Requested Amount (USD)
                  </td>
                  <td className="py-2">$ {deposit.requested_amount_usd}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Transfer Amount (USD)
                  </td>
                  <td className="py-2">$ {deposit.transfer_amount_usd}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Fee Percentage</td>
                  <td className="py-2">{deposit.fee_percentage} %</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Fee (INR)</td>
                  <td className="py-2">{deposit.fee}</td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">
                    Deposit Raised On
                  </td>
                  <td className="py-2">
                    {new Date(deposit.deposit_request_at).toLocaleString()}
                  </td>
                </tr>
                <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Status</td>
                  <td className="py-2">
                    <span
                      className={`px-3 py-1 rounded text-xs font-medium ${
                        deposit.deposit_status === "completed"
                          ? "bg-green-500/20 text-green-300"
                          : deposit.deposit_status === "rejected"
                          ? "bg-red-500/20 text-red-300"
                          : "bg-yellow-500/20 text-yellow-300"
                      }`}
                    >
                      {deposit.deposit_status}
                    </span>
                  </td>
                </tr>
                  <tr className="border-b border-white/20">
                  <td className="font-medium py-2 pr-4 text-white/70">Payment Screenshot</td>
                  <td className="py-2">
                    {deposit.payment_screenshot ? (
                      <div className="w-28 h-28 overflow-hidden rounded-lg border border-white/20">
                        <img
                          src={deposit.payment_screenshot}
                          alt="Payment Screenshot"
                          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer"
                          onClick={() => window.open(deposit.payment_screenshot, "_blank")}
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
                    <ActionDetailsBlock
                      status={deposit.deposit_status}
                      adminName={deposit.verified_by_admin_name}
                      actionTime={deposit.deposit_verified_at}
                      rejectReason={deposit.deposit_reject_reason}
                    />
                  </td>
                </tr>

                {/* Bank Transfer Details */}
                {deposit.payment_method.toLowerCase() === "bank transfer" && (
                  <>
                    <tr className="border-t border-white/20">
                      <td
                        colSpan="2"
                        className="font-semibold text-white pt-4 pb-2"
                      >
                        Bank Details
                      </td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">
                        Bank Name
                      </td>
                      <td className="py-2">{deposit.bank_name}</td>
                    </tr>
                    <tr className="border-b border-white/20">
                      <td className="font-medium py-2 pr-4 text-white/70">
                        Account Number
                      </td>
                      <td className="py-2">{deposit.bank_account_number}</td>
                    </tr>
                    <tr>
                      <td className="font-medium py-2 pr-4 text-white/70">
                        Account Holder Name
                      </td>
                      <td className="py-2">{deposit.bank_holder_name}</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Actions */}
          {deposit.deposit_status === "pending" && (
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={()=> setConfirmApprove(true)}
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
      </div>
                  {/* Reject Popup */}
          {rejectModel.open && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-lg flex justify-center items-center z-50">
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

        {/* Floating background glows */}
        {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}

{confirmApprove && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
    <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
      <h2 className="text-lg font-bold mb-4 text-gray-800">
        Confirm Approval
      </h2>
      <p className="text-gray-700 mb-6">
        Are you sure you want to approve this deposit?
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
  );
};

export default DepositReply;
