import React, { useEffect, useState } from "react";
import AdminSidenav from "../Admin/AdminSidenav";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";
import { toast, Slide, ToastContainer } from "react-toastify";
import { BACKEND_API_URL } from "../../api/config";

const EditBuyOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    lot_size: "",
    entry_price: "",
    stop_loss: "",
    sl_pnl: "",
    entry_time: "",
    exit_time: "",
    exit_price: "",
    order_status: "",
    take_profit: "",
    tp_pnl: "",
    pnl: "",
  });

  // Helper to format ISO string to local date/time
const formatUTC = (isoString)=>{
   if(!isoString) return "";
    return isoString.replace("T", " ").replace("Z", " ")  
}


  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`${BACKEND_API_URL}/order/${id}`);
        const data = response.data.data;
        setOrder(data);

        setFormData({
          lot_size: data.lot_size || "",
          entry_price: data.entry_price || "",
          stop_loss: data.stop_loss || "",
          take_profit: data.take_profit || "",
          sl_pnl: data.sl_pnl || "",
          tp_pnl: data.tp_pnl || "",
          entry_time: formatUTC(data.entry_time),
          exit_time: formatUTC(data.exit_time),
          order_status: data.order_status || "",
          exit_price: data.exit_price || "",
          pnl: data.pnl || "",
        });
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${BACKEND_API_URL}/order/order/update/${id}`, formData);
      toast.success("Order updated successfully!");
    } catch (error) {
      console.error("Error updating order:", error);
      toast.error("Failed to update order!");
    }
  };

  if (loading) return <div className="text-white text-center mt-20">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <AdminSidenav />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        pauseOnFocusLoss
        draggable
        transition={Slide}
      />

      {/* Background gradient orbs */}
      {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}

      <div className="flex-1 p-10 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-8 mt-20 text-white/90">
          Update Order - {order.trade_id}
        </h2>

        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl shadow-lg rounded-2xl p-8 border border-white/20">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {[
              { label: "Lot Size", name: "lot_size" },
              { label: "Entry Price", name: "entry_price" },
              { label: "Stop Loss", name: "stop_loss" },
              { label: "Take Profit", name: "take_profit" },
              { label: "Stop Loss PnL", name: "sl_pnl" },
              { label: "Take Profit PnL", name: "tp_pnl" },
              { label: "Entry Time", name: "entry_time" },
              { label: "Exit Time", name: "exit_time" },
              {label:"Order Status", name:"order_status"},
              { label: "Exit Price", name: "exit_price" },
              { label: "Profit (PnL)", name: "pnl" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-white/80 font-medium mb-2">{field.label}</label>
                <input
                  type="text"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full border border-white/20 bg-white/10 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-cyan-400 outline-none placeholder-white/50"
                />
              </div>
            ))}

            <div className="text-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:opacity-90 hover:scale-105 transition-all duration-200"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBuyOrder;
