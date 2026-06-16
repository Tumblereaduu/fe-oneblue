import React, { useEffect, useState } from "react";
import AdminSidenav from "../Admin/AdminSidenav";
import { useParams } from "react-router-dom";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css"
import { Slide, ToastContainer,toast } from "react-toastify";
import { BACKEND_API_URL } from "../../api/config";

const Singleuser = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [lpStatus, setLpStatus] = useState("");
    const [ibStatus, setIbStatus] = useState("");
    const [monitorStatus, setMonitorStatus] = useState("");

    const normalizeStatus = (value) => {
        if (value === null || value === undefined) return "";

        const v = String(value).toLowerCase();

        if (v === "1" || v === "active" || v === "approved") return "active";
        if (v === "0" || v === "inactive" || v === "blocked" || v === "rejected") return "inactive";

        return "";
    };


    // Fetch data for single user

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get(`${BACKEND_API_URL}/auth/user/${id}`);
                if (response.data.status === "success") {
                    const userData = response.data.data;

                    console.log("Single User API Response:", userData);

                    setUser(userData);

                    setStatus(userData.user_status || "");

                    setLpStatus(
                        Number(userData.is_lp_added) === 1 ? "active" : "inactive"
                    );

                    setIbStatus(userData.ib_status || "");

                    setMonitorStatus(
                        Number(userData.monitor_status) === 1 ? "active" : "inactive"
                    );
                } else {
                    setError(response.data.message || "User not found");
                }
            } catch (err) {
                console.error("Error fetching user:", err);
                setError("Failed to fetch user details");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);


    // change active and update in db

    const handleUpdate = async () => {
        try {
            const payload = {};

            if (status) {
                payload.user_status = status;
            }

            if (lpStatus) {
                payload.is_lp_added = lpStatus === "active" ? 1 : 0;
            }

            if (ibStatus) {
                payload.ib_status = ibStatus;
            }

            if (monitorStatus) {
                payload.monitor_status = monitorStatus === "active" ? 1 : 0;
            }

            const response = await axios.put(
                `${BACKEND_API_URL}/auth/user/status/${id}`,
                payload
            );

            if (response.data.status === "success") {
                toast.success("User status updated successfully!");

                setUser((prev) => ({
                    ...prev,
                    ...payload,
                }));
            } else {
                toast.error(response.data.message || "Failed to update");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while updating status";

            toast.error(msg);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen text-lg text-gray-400">
                Loading user details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen text-red-500 font-semibold">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
            {/* Sidebar */}
            <AdminSidenav />
            <ToastContainer position="top-right" autoClose={3000} transition={Slide} />

            {/* Main Content */}
            <div className="flex-1 ml-64 px-10 py-10 mt-10">
                <h3 className="text-3xl font-bold mb-8 text-center">
                    User Details
                </h3>

                <div className="bg-white/10 backdrop-blur-xl text-white rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto border border-white/20">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">Username</h4>
                            <p className="bg-gray-700  px-4 py-2 rounded-lg shadow-sm border border-white/20">
                                {user.username}
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">Email</h4>
                            <p className="bg-gray-700  px-4 py-2 rounded-lg shadow-sm border border-white/20">
                                {user.email}
                            </p>
                        </div>

                        {/* <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">Mobile Number</h4>
                            <p className="bg-gray-700 px-4 py-2 rounded-lg shadow-sm border border-white/20">
                                {user.mobile_number}
                            </p>
                        </div> */}

                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">WhatsApp Number</h4>
                            <p className="bg-gray-700  px-4 py-2 rounded-lg shadow-sm border border-white/20">
                                {user.whatsapp_number}
                            </p>
                        </div>

                        {/* Status Dropdown */}
                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">User Status</h4>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="bg-gray-700 px-4 py-2 rounded-lg shadow-sm border border-white/20 w-full"
                            >
                                <option value="">Select User Status</option> 
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        {/* LP Active */}
                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">LP Status</h4>
                            <select
                                value={lpStatus}
                                onChange={(e) => setLpStatus(e.target.value)}
                                className="bg-gray-700 px-4 py-2 rounded-lg shadow-sm border border-white/20 w-full"
                            >
                                <option value="">Select LP Status</option> 
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                         {/* IB Active */}
                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">IB Status</h4>
                            <select
                                value={ibStatus}
                                onChange={(e) => setIbStatus(e.target.value)}
                                className="bg-gray-700 px-4 py-2 rounded-lg shadow-sm border border-white/20 w-full"
                            >
                                <option value="">Select IB Status</option> 
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        {/* monitor status */}
                        <div>
                            <h4 className="text-sm text-white/70 mb-1 font-semibold">Monitor Status</h4>
                            <select
                                value={monitorStatus}
                                onChange={(e) => setMonitorStatus(e.target.value)}
                                className="bg-gray-700 px-4 py-2 rounded-lg shadow-sm border border-white/20 w-full"
                            >
                                <option value="">Select Monitor Status</option> 
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        <div className="text-center pt-6">
                            <button onClick={handleUpdate} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all duration-200">
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>

               {/* Background glowing effects */}
        {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}
        </div>
    );
};

export default Singleuser;
