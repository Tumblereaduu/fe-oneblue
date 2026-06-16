import React, { useEffect, useState } from 'react';
import AdminSidenav from '../Admin/AdminSidenav';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BACKEND_API_URL } from '../../api/config';
import { adminRoutes } from '../../App';
import { formatUTC } from '../../api/trade/date';

const OpenOrder = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate()

    // search & pagnation
    
    const [searchTerm,setSearchTerm] = useState('');
    const [currentPage,setCurrentPage] = useState(1);
    const [itemsPerPage,setItemsPerPage] = useState(10);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await axios.get(`${BACKEND_API_URL}/adminorder/active`);
                setOrders(response.data.trades || []);
            } catch (error) {
                console.error("Error while Fetching orders", error);
            }
            finally {
                setLoading(false);
            }
        }
        fetchOrders();
    }, [])

    // Search 

    const filteredOrders = orders.filter((order)=> order.trade_id.toString().includes(searchTerm));

    // Pagination

    const totalPagination = itemsPerPage === "all" ? 1 : Math.ceil(filteredOrders.length / itemsPerPage);
    const startIndex  = itemsPerPage === "all" ? 0 : (currentPage - 1) * itemsPerPage;
    const endIndex = itemsPerPage === "all" ? filteredOrders.length : startIndex + itemsPerPage;
    const PaginationOrders = itemsPerPage === "all" ? filteredOrders : filteredOrders.slice(startIndex, endIndex);
 
    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-auto ">
            {/* Sidebar */}
            <AdminSidenav />

            {/* Background glowing orbs */}
            {/* <div className="absolute top-20 right-40 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div> */}

            {/* Main Content */}
            <div className="flex-1 p-5 relative z-10">
                <h1 className="text-center text-3xl font-bold mb-5 mt-12 text-white/90">
                    Open Orders
                </h1>
                
                {/* search */}
                <div className='ml-50 mb-4 flex justify-between items-center bg-white/10 p-2 rounded-xl border border-white/20'>
                    <input type="text" placeholder='Search by tradeId' value={searchTerm} onChange={(e)=> {setSearchTerm(e.target.value); setCurrentPage(1); }} 
                    className='px-3 py-2 rounded bg-black/30 border border-white/30 text-white' />
                    
                     {/* Pagination */}

                <select value={itemsPerPage} onChange={(e)=> {setItemsPerPage(e.target.value === 'all' ? 'all' : Number(e.target.value)); setCurrentPage(1);}} 
                    className='px-3 py-2 rounded bg-black/30 border border-white/30 text-white'>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={30}>30</option>
                        <option value="all">All</option>
                    </select>
                </div>           

                {/* Table */}
                <div className="overflow-x-auto ml-50 ">
                    <table className="min-w-full border border-white/20 rounded-lg backdrop-blur-xl bg-white/10 shadow-lg">
                        <thead className="bg-white/10 border-b border-white/20">
                            <tr className="text-left text-xs font-semibold text-white/80">
                                <th className="py-3 px-4 border-b border-white/20 text-center">S.No</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Trade ID</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">User ID</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Email</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Symbol</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Type</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Order Type</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Lot Size</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Entry Price</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Entry Time</th>
                                <th className="py-3 px-4 border-b border-white/20 text-center">Order Status</th>
                                {/* <th className="py-3 px-4 border-b border-white/20 text-center" >Created At</th> */}
                                <th className="py-3 px-4 border-b border-white/20 text-center">View</th>
                            </tr>
                        </thead>

                        <tbody className="text-xs text-white/70">
                            {
                            loading ? (
                                <tr>
                                    <td colSpan="12" className="text-center py-6 text-white/50">
                                        Loading orders...
                                    </td>
                                </tr>
                            ) : PaginationOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="12" className="text-center py-6 text-white/50">
                                        No open orders found.
                                    </td>
                                </tr>
                            ) : (
                                PaginationOrders.map((order, index) => (
                                    <tr key={order.trade_id} className="hover:bg-white/10 transition">
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{index + 1}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{order.trade_id}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center text-blue-400 cursor-pointer" onClick={() => navigate(`${adminRoutes}userdetails/${order.user_id}`)}>
                                            {order.user_id}
                                        </td>
                                        <td className={`py-3 px-4 border-b border-white/10 text-center ${order.is_lp_added === 0 ? 'text-red-500' : 'text-white'}` }>{order.email}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{order.symbol}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{order.type}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{order.order_type}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{order.lot_size}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">{order.entry_price}</td>
                                        <td className="py-3 px-4 border-b border-white/10 text-center">
                                            {formatUTC(order.entry_time)}
                                        </td>
                                        <td className="py-3 px-4 border-b border-white/10 text-green-400 font-medium text-center">
                                            {order.order_status}
                                        </td>
                                        {/* <td className="py-3 px-4 border-b border-white/10 text-center">
                                            {new Date(order.created_at).toLocaleString()}
                                        </td> */}
                                        <td className="py-3 px-4 border-b border-white/10 text-center">
                                            <button
                                                className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-3 py-1 rounded-md font-medium hover:opacity-90 hover:scale-105 transition-all duration-200"
                                                onClick={() => window.open(`${adminRoutes}edit/${order.trade_id}`,'_blank')}
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

              {/* Advanced Pagination */}
            {itemsPerPage !== "all" && totalPagination > 1 && (
                <div className="ml-60 mt-6 flex flex-wrap justify-center items-center gap-2">

                {/* First */}
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)} className="px-3 py-1 border rounded disabled:opacity-40"> « First </button>
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="px-3 py-1 border rounded disabled:opacity-40"> ‹ Prev </button>

                {/* Page Numbers with dots */}
                {Array.from({ length: totalPagination }, (_, i) => i + 1).filter( (page) => page === 1 || page === totalPagination || (page >= currentPage - 2 && page <= currentPage + 2))
                    .map((page, index, array) => { const prev = array[index - 1]; const showDots = prev && page - prev > 1;
                        return (
                        <React.Fragment key={page}> {showDots && <span className="px-2">...</span>}
                            <button onClick={() => setCurrentPage(page)} className={`px-3 py-1 border rounded ${currentPage === page ? "bg-cyan-500 text-white" : "hover:bg-white/20"}`}> {page} </button>
                        </React.Fragment>
                                );
                })}
                <button disabled={currentPage === totalPagination} onClick={() => setCurrentPage(currentPage + 1)} className="px-3 py-1 border rounded disabled:opacity-40" > Next ›</button>
                <button disabled={currentPage === totalPagination} onClick={() => setCurrentPage(totalPagination)} className="px-3 py-1 border rounded disabled:opacity-40"> Last » </button>

                {/* Jump to page */}
                <div className="flex items-center gap-2 ml-4 mt-2">
                    <input  type="number" min="1" max={totalPagination} placeholder="Go to..." onKeyDown={(e) => { if (e.key === "Enter") {const page = Number(e.target.value);
                        if (page >= 1 && page <= totalPagination) { setCurrentPage(page); e.target.value = ""; } else { alert(`Enter valid page (1 - ${totalPagination})`);}}}}
                        className="w-20 border rounded px-2 py-1 text-center bg-black/30 text-white" />
                    <span className="text-white/60 text-sm">/ {totalPagination}</span>
                    </div>
                </div>
                )}
            </div>
        </div>
    );
};

export default OpenOrder;
