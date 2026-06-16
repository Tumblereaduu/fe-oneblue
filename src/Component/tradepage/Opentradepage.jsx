import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { User } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import TradingViewChart from "./TradingViewChart";
import InstrumentSidebar from "./InstrumentSidebar";
import PopupTab from "./Popuptab";
import Modifyorder from "../../Component/tradepage/Modifyorder";
import OrderTables from "./Ordertables";
import MobileBottomNav from "./MobileBottomNav";
import { useTheme } from "../../context/ThemeContext";
import LogoBlack from "../../assets/img/logo/Doin FX (2).svg";
import LogoYellow from "../../assets/img/logo/Doin FX.svg";
import forexIcon from "../../assets/img/pairicon/forex.svg";
import axios from "axios";
import { symbol } from "framer-motion/client";
import { useAuth } from '../context/AuthContext'
import { BACKEND_API_URL } from "../../api/config";
import DoinSidebar from "../DoinSidebar";
import { useMarginStore } from "./marginStore";
import TechnicalAnalysis from "./TechnicalAnalysis";
import { useLivePrice } from "../hooks/tradePage/useLivePriceContext";

// Import currency pair icons
const icons = import.meta.glob("../../assets/img/currencypairicon/*.svg", {
  eager: true,
});

const PairIcons = Object.fromEntries(
  Object.entries(icons).map(([path, mod]) => {
    const fileName = path.split("/").pop().replace(".svg", "").toUpperCase();
    return [fileName, mod.default];
  })
);

export default function OpenTradePage() {
  //  FIX: use isDark, NOT theme
  const { isDark } = useTheme();

  // ─── Dark colour tokens ───
  const dk = {
    pageBg: "bg-[#141D22]",
    headerBg: "bg-[#141D22]",
    headerBorder: "border-[#2A3640]",
    card: "bg-[#1A242B]",
    border: "border-[#2A3640]",
    heading: "text-white",
    label: "text-[#8899A6]",
    value: "text-[#E8EDF0]",
    muted: "text-[#6B7B88]",
    dragHandle: "bg-[#2A3640]",
    depositBtn: "bg-[#1A3A2A] text-green-400 hover:bg-[#1F4532]",
    addFundBtn: "bg-[#1A2A3A] text-blue-400 hover:bg-[#1F3248]",
    userCircle: "bg-[#2A2A1A]",
    badgeReal: "bg-[#1A3A2A] text-green-400",
    badgeDemo: "bg-[#1A2A3A] text-blue-400",
    accountBadgeReal: "bg-green-900/40 text-green-400",
    accountBadgeDemo: "bg-blue-900/40 text-blue-400",
    modalBg: "bg-[#1A242B]",
    modalOverlay: "bg-black/60",
    sliderTrack: "from-red-700 via-yellow-500 to-green-600",
    sliderDot: "bg-white border-[#2A3640]",
  };

  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [currentView, setCurrentView] = useState("chart");

  // Height State
  //  UPDATE: Default to a taller chart height (Image 2 style) by using viewport height calculation.
  // Ensures the chart occupies more screen space by default, while keeping a minimum safe height.
  const [chartHeight, setChartHeight] = useState(() => Math.max(410, window.innerHeight - 480));
  
  //  DRAG STATE: Used to show/hide the protective overlay
  const [isDragging, setIsDragging] = useState(false);

  const [selectedSymbol, setSelectedSymbol] = useState("ONA:XAUUSD");
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [analysisSymbol, setAnalysisSymbol] = useState("OANDA:XAUUSD");
  const [activeTab, setActiveTab] = useState("favourites");
  const [tradeTab, setTradeTab] = useState("open");
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [modalSymbol, setModalSymbol] = useState(selectedSymbol);
  const [modalCurrentPrice, setModalCurrentPrice] = useState(0);
  const [modalInitialSide, setModalInitialSide] = useState("BUY");
  const [showModify, setShowModify] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [openCategory, setOpenCategory] = useState(null);
  const [openMobileItem, setOpenMobileItem] = useState(null);
  const [showSidebarMobile, setShowSidebarMobile] = useState(isMobileView);
  const [spreadPairs, setSpreadPairs] = useState([]);
  const [marketClosedPopup, setMarketClosedPopup] = useState(false);
  const { livePrices, allPairs } = useLivePrice();

  const [favorites, setFavorites] = useState([]);
  const [accountType, setAccountType] = useState(() => { return localStorage.getItem("accountType") || "LIVE"; });

  const { user, token } = useAuth();
  const user_id = user?.user_id;

  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!user?.user_id || !token) return;

    const fetchFavorites = async () => {
      try {
        const res = await fetch(
          `${BACKEND_API_URL}/favourites/user/${user.user_id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await res.json();
        setFavorites(data.favorites || []);
      } catch (err) {
        console.error("Failed to fetch favorites:", err);
      }
    };

    fetchFavorites();
  }, [user, token]);

  const [openTrades, setOpenTrades] = useState([]);

  useEffect(() => {
    if (!user?.user_id) return;
    const fetchOpenTrades = async () => {
      try {
        const baseUrl =
          accountType === "LIVE"
            ? `${BACKEND_API_URL}/order`
            : `${BACKEND_API_URL}/demo/order`;

        const res = await axios.get(`${baseUrl}`, {
          params: { user_id: user.user_id, status: "active" },
          headers: { Authorization: `Bearer ${token}` },
        });
        if (Array.isArray(res.data.data)) {
          setOpenTrades(res.data.data);
        } else if (Array.isArray(res.data)) {
          setOpenTrades(res.data);
        } else {
          setOpenTrades([]);
        }
      } catch (err) {
        console.error(" Failed to load open trades:", err);
      }
    };
    fetchOpenTrades();
    const interval = setInterval(fetchOpenTrades, 900);
    return () => clearInterval(interval);
  }, [user]);

  const [pendingTrades, setPendingTrades] = useState([]);

  useEffect(() => {
    if (!user?.user_id) return;
    const fetchPendingTrades = async () => {
      try {
        const baseUrl =
          accountType === "LIVE"
            ? `${BACKEND_API_URL}/order?user_id=${user.user_id}&status=pending`
            : `${BACKEND_API_URL}/demo/order?user_id=${user.user_id}&status=pending`;

        const res = await axios.get(`${baseUrl}`);
        if (Array.isArray(res.data.data)) {
          setPendingTrades(res.data.data);
        } else if (Array.isArray(res.data)) {
          setPendingTrades(res.data);
        } else {
          setPendingTrades([]);
        }
      } catch (err) {
        console.error(" Failed to load pending trades:", err);
      }
    };
    fetchPendingTrades();
    const interval = setInterval(fetchPendingTrades, 2000);
    return () => clearInterval(interval);
  }, [user]);

  const [closedTrades, setClosedTrades] = useState([]);

  useEffect(() => {
    const fetchClosedTrades = async () => {
      if (!user?.user_id) return;
      try {
        const baseUrl =
          accountType === "LIVE"
            ? `${BACKEND_API_URL}/order?user_id=${user.user_id}&status=completed_cancelled_24_hr`
            : `${BACKEND_API_URL}/demo/order?user_id=${user.user_id}&status=completed_cancelled_24_hr`;

        const res = await axios.get(`${baseUrl}`);
        if (Array.isArray(res.data.data)) {
          setClosedTrades(res.data.data);
        } else if (Array.isArray(res.data)) {
          setClosedTrades(res.data);
        } else {
          setClosedTrades([]);
        }
      } catch (err) {
        console.error("Failed to load closed trades:", err);
      }
    };
    fetchClosedTrades();
    const interval = setInterval(fetchClosedTrades, 3000);
    return () => clearInterval(interval);
  }, [user]);

  const calculatePnL = (trade, livePrices) => {
    if (!trade || !livePrices) return 0;

    const cleanSymbol = trade.symbol?.replace("OANDA:", "").replace("/", "").trim().toUpperCase();
    if (!cleanSymbol) return 0;

    const livePrice = livePrices?.[cleanSymbol];
    if (livePrice === undefined) return 0;

    const entryPrice = parseFloat(trade.entry_price);
    const lot = parseFloat(trade.lot_size);
    const type = trade.type?.toUpperCase();

    const B_PAIR = ["BTCUSDT", "BTCUSD", "ETHUSD", "US30USD"];

    let contractSize = 100000;
    if (cleanSymbol === 'XAUUSD' || cleanSymbol === 'XPDUSD') contractSize = 100;
    if (cleanSymbol === 'XCUUSD') contractSize = 2300;
    if (cleanSymbol === 'XAGUSD') contractSize = 5000;
    if (B_PAIR.includes(cleanSymbol)) contractSize = 1;

    const rawPnL =
      type === "BUY"
        ? (livePrice - entryPrice) * lot * contractSize
        : (entryPrice - livePrice) * lot * contractSize;

    const quote = cleanSymbol.slice(3);

    if (quote === "USD") return rawPnL;
    const direct = livePrices?.[`${quote}USD`];
    const inverse = livePrices?.[`USD${quote}`];

    if (direct) {
      return rawPnL * direct;
    }
    if (inverse) {
      return rawPnL / inverse;
    }
    return rawPnL;
  };

  const [balance, setBalance] = useState(0);
  const [totalPL, setTotalPL] = useState(0);
  const [equity, setEquity] = useState(0);
  const [usedMargin, setUsedMargin] = useState(0);
  const [freeMargin, setFreeMargin] = useState(0);
  const [marginLevel, setMarginLevel] = useState(0);
  const setStoreFreeMargin = useMarginStore((s) => s.setFreeMargin);
  const [accountLevel, setAccountLevel] = useState(0);

  useEffect(() => {
    if (!user || !token) return;

    const fetchWallet = async () => {
      try {
        const accountType = localStorage.getItem("accountType");
        const baseUrl =
          accountType === "LIVE"
            ? `${BACKEND_API_URL}/wallet/${user.user_id}`
            : `${BACKEND_API_URL}/demoaccount/demo-account/${user.user_id}`;

        const res = await axios.get(baseUrl, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.status === "success") {
          setBalance(parseFloat(res.data.wallet) || 0);
        }
      } catch (error) {
        console.error("Wallet fetch error:", error);
      }
    };

    fetchWallet();
    const interval = setInterval(fetchWallet, 3000);
    return () => clearInterval(interval);
  }, [user, token]);

  useEffect(() => {
    if (!openTrades) return;

    let runningPL = 0;
    let marginUsed = 0;

    openTrades.forEach((trade) => {
      const pnlValue = Number(calculatePnL(trade, livePrices) >= 0
        ? `+${calculatePnL(trade, livePrices).toFixed(2)}`
        : calculatePnL(trade, livePrices).toFixed(2)) || 0;
      runningPL += pnlValue;

      marginUsed += Number(
        (trade.used_margin || "0").toString().replace(/[^0-9.-]/g, "")
      ) || 0;
    });

    const equityCalc = (balance ?? 0) + runningPL;
    const freeMarginCalc = equityCalc - marginUsed;
    const marginLevelCalc =
      marginUsed > 0 ? (equityCalc / marginUsed) * 100 : 0;

    const accountLevelCalc = balance > 0 ? (equityCalc / balance) * 100 : 0;

    setTotalPL(Number(runningPL.toFixed(2)));
    setEquity(Number(equityCalc.toFixed(2)));
    setUsedMargin(Number(marginUsed.toFixed(2)));
    setFreeMargin(Number(freeMarginCalc.toFixed(2)));
    setMarginLevel(Number(marginLevelCalc.toFixed(2)));

    setAccountLevel(
      Number(Math.min(100, Math.max(0, accountLevelCalc)).toFixed(2))
    );

    setStoreFreeMargin(freeMarginCalc);
  }, [openTrades, balance, livePrices]);

  const [allCategories, setAllCategories] = useState([]);
  const categoryIcons = {
    Populars: "",
    Majors: "",
    Minors: "",
    Forex: "FX",
    Metals: "🥇",
    Crypto: "₿",
    Indices: "📈",
    Energy: "🛢️",
    Stocks: "📊",
    All: "",
  };

  useEffect(() => {
    fetchCategoriesFromDB();
  }, []);

  const fetchCategoriesFromDB = async () => {
    try {
      const res = await axios.get(`${BACKEND_API_URL}/spread/getspread`);
      const spreads = res.data.data.flat().filter(
        (item) => item.status === "active"
      );

      const grouped = {};

      spreads.forEach((item) => {
        let categories = [];
        if (Array.isArray(item.category)) {
          categories = item.category;
        } else {
          try {
            categories = JSON.parse(item.category);
          } catch {
            categories = [item.category];
          }
        }

        categories.forEach((cat) => {
          if (!grouped[cat]) grouped[cat] = [];
          grouped[cat].push({
            name: item.symbol.replace("/", ""),
          });
        });
      });

      const formatted = Object.entries(grouped).map(
        ([category, pairs]) => ({
          name: category,
          icon: categoryIcons[category] || "📌",
          pairs,
        })
      );

      setAllCategories(formatted);
    } catch (error) {
      console.error("Error loading pairs:", error);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setIsMobileView(isMobile);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleCategory = (category) => {
    setOpenCategory((prev) => (prev === category ? null : category));
  };

  const handleCloseTrade = async (id, user_id) => {
    try {
      const payload = {
        tradeId: id,
        user_id: user_id
      };

      const baseUrl =
        accountType === "LIVE"
          ? `${BACKEND_API_URL}/order/${id}/close`
          : `${BACKEND_API_URL}/demo/order/${id}/close`;

      const response = await fetch(`${baseUrl}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to close position");
      }

      setOpenTrades((prev) => prev.filter((trade) => trade.id !== id));
      toast.success("Your position has been closed");
    } catch (error) {
      toast.error(error.message || "Failed to close the position");
    }
  };

  const handleClosePendingOrder = async (id, user_id) => {
    try {
      const payload = {
        tradeId: id,
        user_id: user_id
      };

      const baseUrl =
        accountType === "LIVE"
          ? `${BACKEND_API_URL}/order/close/pending/${id}`
          : `${BACKEND_API_URL}/demo/order/close/pending/${id}`;

      const response = await fetch(`${baseUrl}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to close position");
      }

      setPendingTrades((prev) => prev.filter((trade) => trade.id !== id));
      toast.success(data.message || "Pending position closed ");
    } catch (error) {
      toast.error(error.message || "Failed to close the position ");
    }
  };

  const addToFavorites = (pair) => {
    if (!favorites.find((f) => f.name === pair.name)) {
      setFavorites((p) => [...p, pair]);
      toast.success(`${pair.name} added to favourites`);
    } else {
      toast.error(`${pair.name} already in favourites`);
    }
  };

  const removeFromFavorites = (pairName) => {
    setFavorites((p) => p.filter((f) => f.name !== pairName));
    toast(`${pairName} removed from favourites`, { icon: "🗑️" });
  };

  function isForexMarketOpen(symbol) {
    if (!symbol) return false;
    const now = new Date();
    const day = now.getUTCDay();
    const hour = now.getUTCHours();
    if (day === 6) return false;
    if (day === 5 && hour >= 22) return false;
    if (day === 0 && hour < 22) return false;
    return true;
  }

  const handleOpenOrder = (symbol, livePrices, side = "BUY") => {
    if (isForexMarketOpen()) {
      setMarketClosedPopup(true);
      return;
    }

    setModalSymbol(symbol);
    setModalCurrentPrice(livePrices);
    setModalInitialSide(side);
    setShowOrderModal(true);
  };

  const handlePlaceOrder = async () => {
    if (!lot || Number(lot) <= 0) {
      toast.error("Enter a valid lot size");
      return;
    }
    if (availableMargin < 0) {
      toast.error("Insufficient margin");
      return;
    }

    if (!token) {
      toast.error("You must be logged in");
      return;
    }

    const user_id = user?.user_id;
    if (!user_id) {
      toast.error("User not found");
      return;
    }

    const payload = {
      user_id,
      symbol: symbol
        .replace("OANDA:", "")
        .replace(/([A-Z]{3,4})([A-Z]{3,4})/, "$1/$2"),
      type: side,
      lot_size: Number(lot),
      trigger_price: Number(trigger),
      take_profit: tp === "" ? null : Number(tp),
      stop_loss: sl === "" ? null : Number(sl),
      order_type: tab,
    };

    try {
      const toastId = toast.loading("Placing order...");

      //  Include token in request
      const token = localStorage.getItem("token");
      const result = await submitOrderToServer(payload, token);

      toast.dismiss(toastId);
      toast.success("Position placed Successfully");

      onPlaceOrder?.(result.status);
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to position order: " + err.message);
    }
  };

  const handleSaveModify = (updatedTrade) => {
    if (openTrades.some((t) => t.id === updatedTrade.id)) {
      setOpenTrades((prev) =>
        prev.map((t) => (t.id === updatedTrade.id ? updatedTrade : t))
      );
    }
    setShowModify(false);
  };

  const handleSelectInstrument = (symbolCode) => {
    setSelectedSymbol(symbolCode);
    if (isMobileView) {
      setCurrentView("chart");
    }
  };

  // Add this function to get the current price for the selected symbol
  const getCurrentPrice = () => {
    // Extract symbol name from selectedSymbol (remove "OANDA:" prefix)
    const symbolName = selectedSymbol.replace("OANDA:", "");

    // Find the current price from favorites or allPairs
    const favoriteItem = favorites.find((item) => item.name === symbolName);
    if (favoriteItem) return favoriteItem.price;

    const allPairItem = allPairs[symbolName];
    if (allPairItem) return allPairItem.price;

    return 1.16222;
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    isDraggingRef.current = true;
    setIsDragging(true);

    const startY = e.clientY;
    const startHeight = chartHeight;

    const onMouseMove = (moveEvent) => {
      if (!isDraggingRef.current) return;
      const deltaY = moveEvent.clientY - startY;
      const newHeight = startHeight + deltaY;
      const minHeight = 150;
      const maxHeight = window.innerHeight - 200;

      if (newHeight >= minHeight && newHeight <= maxHeight) {
        setChartHeight(newHeight);
      }
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      document.body.style.userSelect = "";
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    document.body.style.userSelect = "none";
  };

  // ─── Account Details Component ───
  const AccountDetails = () => {
    const { user, token } = useAuth();

    return (
      <div className={`grid grid-cols-7 items-center space-x-6 text-sm font-medium transition-colors duration-300 ${isDark ? dk.value : "text-gray-700"}`}>
<div className="flex justify-end">
        <span
          className={`px-3 py-1 text-xs mt-4 font-semibold rounded-sm transition-colors duration-300
            ${accountType === "LIVE"
              ? (isDark ? dk.accountBadgeReal : "bg-green-200 text-black")
              : (isDark ? dk.accountBadgeDemo : "bg-blue-100 text-blue-700")}`}
        >
          {displayAccountType}
        </span>
        </div>

        <div className="flex flex-col min-w-[100px]">
          <span className={`text-md tracking-wide transition-colors duration-300 ${isDark ? dk.label : "text-gray-500"}`}>Used Margin</span>
          <span className="font-semibold">{(usedMargin || 0.0).toFixed(2)} USD</span>
        </div>

        <div className="flex flex-col min-w-[100px]">
          <span className={`text-md tracking-wide transition-colors duration-300 ${isDark ? dk.label : "text-gray-500"}`}>Free Margin</span>
          <span className="font-semibold">{(freeMargin).toFixed(2)} USD</span>
        </div>

        <div className="flex flex-col min-w-[100px]">
          <span className={`text-md tracking-wide transition-colors duration-300 ${isDark ? dk.label : "text-gray-500"}`}>Balance</span>
          <span className="font-semibold">{Number(Math.max(0, balance)).toFixed(2)} USD</span>
        </div>

        <div className="flex flex-col min-w-[100px]">
          <span className={`text-md transition-colors duration-300 ${isDark ? dk.label : "text-gray-500"}`}>Margin Level</span>
          <span className="font-semibold">{(marginLevel).toFixed(2)}%</span>
        </div>
        <div className="flex flex-col min-w-[100px]">
          <span className={`text-md transition-colors duration-300 ${isDark ? dk.label : "text-gray-500"}`}>Account level</span>
          <div className={`relative mt-2 h-2.5 rounded-full bg-gradient-to-r transition-colors duration-300 ${isDark ? dk.sliderTrack : "from-red-600 via-yellow-400 to-green-600"}`}>
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-5.5 rounded-full shadow-md transition-colors duration-300 ${isDark ? `${dk.sliderDot} border-2 border-gray-400` : "bg-black border-2 border-gray-100"}`}
              style={{
                left: `${accountLevel}%`,
                transform: "translate(-40%, -1%)"
              }}
            />
          </div>
        </div>

        <div className={`flex flex-col border-r-2 pl-5 min-w-[120px] transition-colors duration-300 ${isDark ? `border-[#2A3640]` : "border-gray-300"}`}>
          <span className={`text-md tracking-wide pr-12 transition-colors duration-300 ${isDark ? dk.label : "text-gray-500"}`}>Equity</span>
          <span className="font-semibold tracking-tighter">{Number(Math.max(0, equity)).toFixed(2)} USD</span>
        </div>

      </div>
    );
  };

  const containerRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  const startDrag = (e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startHeight = topRef.current.getBoundingClientRect().height;

    const onMouseMove = (e) => {
      const newHeight = startHeight + (e.clientY - startY);
      const maxHeight = window.innerHeight - 200;
      if (newHeight > 150 && newHeight < maxHeight) {
        topRef.current.style.height = `${newHeight}px`;
        bottomRef.current.style.height = `calc(100% - ${newHeight + 12}px)`;
      }
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const renderCurrentView = () => {
    if (!isMobileView) {
      return (
        <div className="flex flex-1 h-full">
          <DoinSidebar />
          <InstrumentSidebar
            isMobileView={isMobileView}
            showSidebarMobile={showSidebarMobile}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            favorites={favorites}
            setFavorites={setFavorites}
            allPairs={allPairs}
            allCategories={allCategories}
            openCategory={openCategory}
            toggleCategory={toggleCategory}
            openMobileItem={openMobileItem}
            setOpenMobileItem={setOpenMobileItem}
            PairIcons={PairIcons}
            handleOpenOrder={handleOpenOrder}
            setSelectedSymbol={setSelectedSymbol}
            setAnalysisSymbol={setAnalysisSymbol}
            setShowAnalysis={setShowAnalysis}
            removeFromFavorites={removeFromFavorites}
            addToFavorites={addToFavorites}
            handleSelectInstrument={handleSelectInstrument}
            forexIcon={forexIcon}
            currentView={currentView}
            setCurrentView={setCurrentView}
          />

          <div className="flex-1 flex flex-col overflow-hidden h-full">

            {/* Chart Area */}
            <div
              className={`flex-shrink-0 relative transition-colors duration-300 ${isDark ? dk.pageBg : "bg-white"}`}
              style={{ height: chartHeight }}
            >
              <TradingViewChart symbol={selectedSymbol} />
              {isDragging && (
                <div className="absolute inset-0 z-50 bg-transparent cursor-ns-resize" />
              )}
            </div>

            {/* Drag Handle */}
            <div
              onMouseDown={handleMouseDown}
              className={`h-1.5 cursor-row-resize z-10 flex-shrink-0 transition-colors duration-300 ${isDark ? dk.dragHandle : "bg-gray-200"}`}
            />

            {/* Bottom Tables */}
            <div className={`flex-1 overflow-auto transition-colors duration-300 ${isDark ? dk.pageBg : "bg-white"}`}>
              <OrderTables
                trade={selectedTrade}
                onClose={() => setShowModify(false)}
                onSave={handleSaveModify}
                tradeTab={tradeTab}
                setTradeTab={setTradeTab}
                allPairs={allPairs}
                openTrades={openTrades}
                pendingTrades={pendingTrades}
                closedTrades={closedTrades}
                setSelectedTrade={setSelectedTrade}
                setShowModify={setShowModify}
                handleCloseTrade={handleCloseTrade}
                handleClosePendingOrder={handleClosePendingOrder}
                prices={favorites}
              />
            </div>
          </div>
        </div>);
    }

    switch (currentView) {
      case "instruments":
        return (
          <div className={isDark ? dk.pageBg : ""}>
            <InstrumentSidebar
              isMobileView={isMobileView}
              showSidebarMobile={showSidebarMobile}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              favorites={favorites}
              setFavorites={setFavorites}
              allPairs={allPairs}
              allCategories={allCategories}
              openCategory={openCategory}
              toggleCategory={toggleCategory}
              openMobileItem={openMobileItem}
              setOpenMobileItem={setOpenMobileItem}
              PairIcons={PairIcons}
              handleOpenOrder={handleOpenOrder}
              setSelectedSymbol={setSelectedSymbol}
              setAnalysisSymbol={setAnalysisSymbol}
              setShowAnalysis={setShowAnalysis}
              removeFromFavorites={removeFromFavorites}
              addToFavorites={addToFavorites}
              handleSelectInstrument={handleSelectInstrument}
              forexIcon={forexIcon}
              currentView={currentView}
              setCurrentView={setCurrentView}
            />
            {isMobileView && (
              <div className="fixed bottom-0 left-0 right-0 z-50">
                <MobileBottomNav currentView={currentView} setCurrentView={setCurrentView} />
              </div>
            )}
          </div>
        );

      case "orders":
        return (
          <div className={`flex-1 flex flex-col transition-colors duration-300 ${isDark ? dk.pageBg : "bg-white"}`}>
            <div className="flex-1 overflow-auto">
              <OrderTables
                trade={selectedTrade}
                onClose={() => setShowModify(true)}
                onSave={handleSaveModify}
                tradeTab={tradeTab}
                setTradeTab={setTradeTab}
                symbol={modalSymbol}
                allPairs={allPairs}
                openTrades={openTrades}
                pendingTrades={pendingTrades}
                closedTrades={closedTrades}
                setSelectedTrade={setSelectedTrade}
                setShowModify={setShowModify}
                handleCloseTrade={handleCloseTrade}
                handleClosePendingOrder={handleClosePendingOrder}
                price={favorites}
                balance={balance}
                openMobileItem={openMobileItem}
                setOpenMobileItem={setOpenMobileItem}
                isMobileView={isMobileView}
                handleSelectInstrument={handleSelectInstrument}
                setSelectedSymbol={setSelectedSymbol}
                setCurrentView={setCurrentView}
              />
            </div>
            {isMobileView && (
              <div className="fixed bottom-0 left-0 right-0 z-50">
                <MobileBottomNav currentView={currentView} setCurrentView={setCurrentView} />
              </div>
            )}
          </div>
        );

      case "chart":
      default:
        return (
          <div className={`flex-1 flex flex-col transition-colors duration-300 ${isDark ? dk.pageBg : "bg-white"}`}>
            <div className={isDark ? dk.pageBg : "bg-white"} style={{ height: "calc(100vh - 140px)" }}>
              <div className="h-full flex flex-col">
                <div className="flex-1 overflow-y-auto">
                  <div className={isDark ? dk.pageBg : "bg-white"} style={{ height: "100%" }}>
                    <TradingViewChart symbol={selectedSymbol} />
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <div className="flex items-center gap-3 p-3">
                    <button
                      onClick={() => handleOpenOrder(selectedSymbol, getCurrentPrice(), "SELL")}
                      className="flex-1 bg-[#EA493F] text-white py-2.5 rounded font-bold text-md"
                    >
                      SELL
                    </button>
                    <button
                      onClick={() => handleOpenOrder(selectedSymbol, getCurrentPrice(), "BUY")}
                      className="flex-1 bg-[#158BF7] text-white py-2.5 rounded font-bold text-md"
                    >
                      BUY
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {isMobileView && (
              <div className="fixed bottom-0 left-0 right-0 z-50">
                <MobileBottomNav currentView={currentView} setCurrentView={setCurrentView} />
              </div>
            )}
          </div>
        );
    }
  };

  const displayAccountType = accountType === "LIVE" ? "REAL" : accountType;

  return (
    <div className={`h-screen flex flex-col transition-colors duration-300 ${isDark ? dk.pageBg : "bg-white"}`}>
      <Toaster position="top-right" />

      {/* ─── Navbar ─── */}
      <header className={`px-6 py-3 border-b-4 transition-colors duration-300 ${isDark ? `${dk.headerBg} ${dk.headerBorder}` : "bg-white border-gray-200"}`}>
        <div className="flex justify-between items-center">

          {/* LEFT: Logo + Account Type */}
          <div className="flex items-center space-x-3">
            <Link to="/dashboard">
              {/* ✅ FIX: isDark instead of theme === "dark" */}
              <img
                src={isDark ? LogoYellow : LogoBlack}
                alt="DOIN FX"
                className="h-9 cursor-pointer"
              />
            </Link>
          </div>

          <div className="mr-auto mt-2 md:hidden">
            <span
              className={`px-3 py-1 text-sm mt-2 font-semibold rounded-sm transition-colors duration-300
                ${accountType === "LIVE"
                  ? (isDark ? dk.badgeReal : "bg-[#C5FFC9] text-black")
                  : (isDark ? dk.badgeDemo : "bg-blue-100 text-blue-700")}`}
            >
              {displayAccountType}
            </span>
          </div>

          {/* MOBILE VIEW */}
          {isMobileView ? (
            <div className="flex items-center space-x-4">
              <Link
                to="/dashboard"
                className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors duration-300 ${isDark ? dk.userCircle : "bg-orange-100"}`}
              >
                <User className={`h-5 w-5 transition-colors duration-300 ${isDark ? "text-[#F7931A]" : "text-orange-400"}`} />
              </Link>
            </div>
          ) : (
            /* DESKTOP VIEW */
            <nav className={`flex items-center space-x-10 font-medium transition-colors duration-300 ${isDark ? dk.value : "text-gray-700"}`}>

              <AccountDetails />

              <div className="pr-3">
                {accountType === "LIVE" ? (
                  <Link to="/deposit">
                    <button className={`font-bold px-5 py-1.5 rounded-md transition-colors duration-200 ${isDark ? dk.depositBtn : "bg-green-50 text-green-700 hover:bg-green-200"}`}>
                      Deposit
                    </button>
                  </Link>
                ) : (
                  <Link to="/dashboard">
                    <button className={`font-bold px-5 py-1.5 rounded-md transition-colors duration-200 ${isDark ? dk.addFundBtn : "bg-blue-50 text-blue-700 hover:bg-blue-200"}`}>
                      Add Fund
                    </button>
                  </Link>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">{renderCurrentView()}</div>

      {/* ─── Modals ─── */}
      {showModify && (
        <Modifyorder
          trade={selectedTrade}
          user_id={user_id}
          onClose={() => setShowModify(false)}
          onSave={handleSaveModify}
          allPairs={allPairs}
        />
      )}

      <PopupTab
        open={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        symbol={modalSymbol}
        currentPrice={modalCurrentPrice}
        allPairs={allPairs}
        livePrices={livePrices}
        onPlaceOrder={handlePlaceOrder}
        initialSide={modalInitialSide}
      />

      {/* Market Closed Popup */}
      {marketClosedPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className={`absolute inset-0 transition-colors duration-300 ${isDark ? dk.modalOverlay : "bg-black/40"}`}
            onClick={() => setMarketClosedPopup(false)}
          />
          <div className={`relative w-full max-w-md mx-4 rounded-lg shadow-lg p-6 transition-colors duration-300 ${isDark ? dk.modalBg : "bg-white"}`}>
            <div className="flex items-start justify-between">
              <h3 className={`text-lg font-bold transition-colors duration-300 ${isDark ? dk.heading : ""}`}>Market Closed!</h3>
              <button
                onClick={() => setMarketClosedPopup(false)}
                className={`hover:opacity-70 transition-colors duration-300 ${isDark ? dk.muted : "text-gray-500 hover:text-gray-700"}`}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className={`mt-3 text-sm transition-colors duration-300 ${isDark ? dk.label : "text-gray-700"}`}>
              The Forex market is currently closed.
            </p>
            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setMarketClosedPopup(false)}
                className="px-4 py-2 bg-orange-400 text-white rounded-md hover:bg-orange-500"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Technical Analysis Popup */}
      {showAnalysis && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-300 ${isDark ? dk.modalOverlay : "bg-black/50"}`}>
          <div className={`rounded-lg shadow-lg w-[350px] md:w-[460px] relative transition-colors duration-300 ${isDark ? dk.modalBg : "bg-white"}`}>

            <div className={`flex justify-between items-center px-4 py-2 border-b-3 transition-colors duration-300 ${isDark ? `border-[#F7931A]` : "border-orange-400"}`}>
              <h3 className={`text-lg mt-1 p-2 font-semibold transition-colors duration-300 ${isDark ? dk.heading : "text-black"}`}>
                Technical Analysis
              </h3>
              <button
                onClick={() => setShowAnalysis(false)}
                className={`pb-2 hover:opacity-70 text-3xl transition-colors duration-300 ${isDark ? dk.muted : "text-gray-400 hover:text-gray-800"}`}
              >
                ×
              </button>
            </div>

            <div className="p-4">
              <TechnicalAnalysis symbol={analysisSymbol} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
