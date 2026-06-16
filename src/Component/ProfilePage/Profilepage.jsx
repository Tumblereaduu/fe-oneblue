import { useEffect, useState } from "react";
import "react-phone-input-2/lib/style.css";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Slide, ToastContainer, toast } from "react-toastify";
import { BACKEND_API_URL } from "../../api/config";
import DoinDashboardSidebar from "../DoinDashboardSidebar";
import btn from "../../assets/img/kyc/btnlogo.png";
import copy from "../../assets/img/navbar/copy.svg";
import NavbarForAccount from "../NavbarForAccount";
import MobileBottomNav from "../tradepage/MobileBottomNav";
import { FaSpinner } from "react-icons/fa";
import viewBanner from "../hooks/viewBanner";
import { useTheme } from "../../context/ThemeContext";

/* ─── Dark mode CSS overrides for browser-native elements ─── */
const darkModeCSS = `
  .dark input::placeholder { color: #6B7B88; }
  .dark select option { background: #141D22; color: #E8EDF0; }
  .dark input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.7); }
`;

export default function ProfilePage() {
  const { isDark, toggleTheme } = useTheme();

  /* ─── Dark colour tokens ─── */
  const dk = {
    pageBg: "bg-[#141D22]",
    card: "bg-[#141D22]",
    input: "bg-[#121A20] border-[#2A3640] text-[#E8EDF0]",
    disabled: "bg-[#0E151A] border-[#222E38] text-[#6B7B88]",
    border: "border-[#2A3640]",
    heading: "text-white",
    label: "text-[#8899A6]",
    value: "text-[#E8EDF0]",
    sub: "text-[#6B7B88]",
    muted: "text-[#6B7B88]",
    error: "text-[#FF6B6B]",
    selectHover: "hover:bg-[#1A242B]",
  };

  const [formData, setFormData] = useState({
    email: "",
    date_of_birth: "",
    nationality: "",
    country: "",
    address: "",
    city: "",
    employment_status: "",
    source_of_income: "",
    trading_experience: "",
    income_range: "",
    occupation: "",
    referred_by_id: "",
  });

  const [profile, setProfile] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState({});
  const { token, user } = useAuth();
  const [currentView, setCurrentView] = useState("profile");
  const [loading, setLoading] = useState(false);
  const [isEditable, setIsEditable] = useState(true);
  const { banners, setBanners } = viewBanner();

  useEffect(() => {
    if (user) {
      setFormData({
        email: user.email || "",
        date_of_birth: user.date_of_birth || "",
        nationality: user.nationality || "",
        country: user.country || "",
        address: user.address || "",
        city: user.city || "",
        employment_status: user.employment_status || "",
        source_of_income: user.source_of_income || "",
        trading_experience: user.trading_experience || "",
        income_range: user.income_range || "",
        occupation: user.occupation || "",
        referred_by_id: user.referred_by_id || "",
      });
    }
  }, [user]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_API_URL}/auth/profile/details`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = response.data.data || response.data;

        setFormData((prv) => ({
          ...prv,
          date_of_birth: data.date_of_birth || "",
          nationality: data.nationality || "",
          country: data.country || "",
          address: data.address || "",
          city: data.city || "",
          employment_status: data.employment_status || "",
          source_of_income: data.source_of_income || "",
          trading_experience: data.trading_experience || "",
          income_range: data.income_range || "",
          occupation: data.occupation || "",
          referred_by_id: data.referred_by_id || "",
        }));
        setIsEditable(data.profile_completed !== 1);
        setWhatsapp(data.whatsapp_number || "");
        setProfile(data);
      } catch (error) {
        console.error("Failed to fetch profile details", error);
      }
    };
    if (token) fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.date_of_birth.trim())
      newErrors.date_of_birth = "Date of birth is required";
    if (!formData.nationality.trim())
      newErrors.nationality = "Nationality is required";
    if (!formData.country.trim())
      newErrors.country = "Country is required";
    if (!formData.address.trim())
      newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.employment_status.trim())
      newErrors.employment_status = "Employment Status is required";
    if (!formData.source_of_income.trim())
      newErrors.source_of_income = "Source of Income is required";
    if (!formData.trading_experience.trim())
      newErrors.trading_experience = "Experience is required";
    if (!formData.income_range.trim())
      newErrors.income_range = "Annual Income is required";
    if (!formData.occupation.trim())
      newErrors.occupation = "Occupation is required";

    if (
      formData.referred_by_id &&
      !/^\d+$/.test(formData.referred_by_id)
    ) {
      newErrors.referred_by_id = "Referral must be numbers only";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!isEditable && !isReferralEditable) {
      toast.error("Profile is already completed!");
      return;
    }

    try {
      setLoading(true);

      if (isEditable) {
        const payload = { ...formData };
        await axios.put(
          `${BACKEND_API_URL}/auth/profile/update`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Profile updated successfully!");
      }

      if (isReferralEditable && formData.referred_by_id?.trim() !== "") {
        try {
          await axios.put(
            `${BACKEND_API_URL}/auth/apply-referral`,
            {
              email: formData.email,
              referral_code: formData.referred_by_id.trim(),
            }
          );
          toast.success("Referral applied successfully!");
        } catch (err) {
          toast.error(
            err.response?.data?.message || "Invalid referral code"
          );
          return;
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 3500);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const today = new Date().toISOString().split("T")[0];
  const isReferralEditable = !profile?.referred_by_id;
  const canSubmit =
    isEditable ||
    (isReferralEditable && formData.referred_by_id?.trim() !== "");

  /* ─── Sun / Moon SVG icons ─── */
  const SunIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );

  const MoonIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );

  /* ─── Helper: input className builder ─── */
  const inputClass = (fieldName, extra = "") => {
    const base = `w-full border rounded-md px-3 py-2 outline-none transition-colors duration-200`;
    const theme = isEditable
      ? isDark
        ? dk.input
        : ""
      : isDark
      ? dk.disabled
      : "bg-gray-100 cursor-not-allowed";
    const err = errors[fieldName]
      ? isDark
        ? "border-[#FF6B6B]"
        : "border-red-500"
      : "";
    return `${base} ${theme} ${err} ${extra}`;
  };

  const selectClass = (fieldName) => {
    const base = `w-full border rounded-md px-3 py-2 outline-none transition-colors duration-200 ${dk.selectHover}`;
    const theme = isEditable
      ? isDark
        ? dk.input
        : "bg-white"
      : isDark
      ? `${dk.disabled} cursor-not-allowed`
      : "bg-gray-100 cursor-not-allowed";
    const err = errors[fieldName]
      ? isDark
        ? "border-[#FF6B6B]"
        : "border-red-500"
      : "";
    return `${base} ${theme} ${err}`;
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDark ? dk.pageBg : ""
      }`}
    >
      {/* Dark-mode browser-native overrides */}
      <style>{darkModeCSS}</style>

      <ToastContainer
        autoClose={3000}
        position="top-right"
        transition={Slide}
        theme="dark"
      />

      <NavbarForAccount />

      <div className="flex flex-1">
        <DoinDashboardSidebar />

        <main
          className={`flex-1 p-4 md:p-8 mt-0 md:mt-0 md:ml-60 pb-6 transition-colors duration-300 ${
            isDark ? dk.pageBg : "bg-[#FBFBFB]"
          }`}
        >
                 {/* Banner */}
          {/* STRICT: Only show banners where location='dashboard' AND status='active' - NO fallback to other locations */}
          {(() => {
              const dashboardBanner = banners.find(b => b.location === 'dashboard' && b.status === 'active');
              return dashboardBanner ? (
                  <div className="w-full mt-4 flex justify-center">
                      <img
                        src={dashboardBanner.image}
                        alt="Dashboard Banner"
                        className="w-full max-w-[1665px] h-auto mt-10 md:h-56 lg:h-40 2xl:ml- rounded-xl object-cover"
                      />
                  </div>
              ) : null;
          })()}
          {/* Heading + Toggle */}
          <div className="flex items-center justify-center gap-3 mt-10">
            <h2
              className={`text-2xl md:text-2xl font-extrabold transition-colors duration-300 ${
                isDark ? dk.heading : ""
              }`}
            >
              My Profile
            </h2>

           
          </div>

          {/* ─── Profile Info Card ─── */}
          <div
            className={`flex flex-col border rounded-xl p-4 sm:p-6 mt-5 w-full max-w-[1500px] mx-auto lg:flex-row transition-colors duration-300 ${
              isDark
                ? `${dk.card} ${dk.border}`
                : "border-[#BFBFBF] bg-[#FFFFFF]"
            }`}
          >
            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {/* Account ID */}
              <div className="text-center lg:text-left">
                <h3
                  className={`text-sm font-bold transition-colors duration-300 ${
                    isDark ? dk.sub : ""
                  }`}
                >
                  Account ID
                </h3>
                <div className="flex items-center justify-center lg:justify-start gap-3 mt-1">
                  <h3
                    className={`text-base font-medium transition-colors duration-300 ${
                      isDark ? dk.value : ""
                    }`}
                  >
                    {profile?.id || "N/A"}
                  </h3>
                  <img
                    src={copy}
                    alt="copy"
                    className="cursor-pointer w-5 h-5 "
                    onClick={() => handleCopy(profile?.id || "")}
                  />
                </div>
              </div>

              {/* Name */}
              <div className="text-center lg:text-left">
                <h3
                  className={`text-sm font-bold transition-colors duration-300 ${
                    isDark ? dk.sub : ""
                  }`}
                >
                  Name
                </h3>
                <h3
                  className={`text-base font-medium transition-colors duration-300 ${
                    isDark ? dk.value : ""
                  }`}
                >
                  {profile?.username || "N/A"}
                </h3>
              </div>

              {/* Email */}
              <div className="text-center lg:text-left break-all">
                <h3
                  className={`text-sm font-bold transition-colors duration-300 ${
                    isDark ? dk.sub : ""
                  }`}
                >
                  Email Address
                </h3>
                <h3
                  className={`text-base font-medium transition-colors duration-300 ${
                    isDark ? dk.value : ""
                  }`}
                >
                  {profile?.email || "N/A"}
                </h3>
              </div>

              {/* WhatsApp */}
              <div className="text-center lg:text-left">
                <h3
                  className={`text-sm font-bold transition-colors duration-300 ${
                    isDark ? dk.sub : ""
                  }`}
                >
                  WhatsApp Number
                </h3>
                <h3
                  className={`text-base font-medium transition-colors duration-300 ${
                    isDark ? dk.value : ""
                  }`}
                >
                  {profile?.whatsapp_number || "N/A"}
                </h3>
              </div>
            </div>
          </div>

          {/* ─── Profile Form ─── */}
          <form
            onSubmit={handleSubmit}
            className={`border rounded-xl p-4 mt-10 sm:p-6 lg:p-10 w-full max-w-[1500px] mx-auto transition-colors duration-300 ${
              isDark
                ? `${dk.card} ${dk.border}`
                : "border-[#BFBFBF] bg-[#FFFFFF]"
            }`}
          >
            <div className="grid grid-cols-1 gap-4 w-full p-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 sm:p-6 lg:p-1 max-w-8xl mx-auto">
              {/* Date of Birth */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="date_of_birth"
                  max={today}
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  readOnly={!isEditable}
                  className={inputClass("date_of_birth")}
                />
                {errors.date_of_birth && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.date_of_birth}
                  </p>
                )}
              </div>

              {/* Nationality */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Nationality
                </label>
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  readOnly={!isEditable}
                  className={inputClass("nationality")}
                />
                {errors.nationality && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.nationality}
                  </p>
                )}
              </div>

              {/* Country */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Country Of Residence
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  readOnly={!isEditable}
                  className={inputClass("country")}
                />
                {errors.country && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.country}
                  </p>
                )}
              </div>

              {/* Address */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  readOnly={!isEditable}
                  className={inputClass("address")}
                />
                {errors.address && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.address}
                  </p>
                )}
              </div>

              {/* City */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  readOnly={!isEditable}
                  className={inputClass("city")}
                />
                {errors.city && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.city}
                  </p>
                )}
              </div>

              {/* Employment Status */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Employment Status
                </label>
                <select
                  name="employment_status"
                  value={formData.employment_status}
                  onChange={handleChange}
                  disabled={!isEditable}
                  className={selectClass("employment_status")}
                >
                  <option value="">Select Employment Status</option>
                  <option value="Employed">Employed (Full-Time)</option>
                  <option value="Self-employed">Self-employed</option>
                  <option value="Unemployed">Employed (Part Time)</option>
                  <option value="Student">Unemployed</option>
                  <option value="Retired">Marketing / PR</option>
                  <option value="Retired">Student</option>
                  <option value="Retired">Retired</option>
                </select>
                {errors.employment_status && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.employment_status}
                  </p>
                )}
              </div>

              {/* Source Of Income */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Source Of Income
                </label>
                <select
                  name="source_of_income"
                  value={formData.source_of_income}
                  onChange={handleChange}
                  disabled={!isEditable}
                  className={selectClass("source_of_income")}
                >
                  <option value="">Select Source Of Income</option>
                  <option value="Savings">Savings</option>
                  <option value="Employment / Business Proceeds">
                    Employment / Business Proceeds
                  </option>
                  <option value="Rent">Rent</option>
                  <option value="Borrowed Fund / Loan">
                    Borrowed Fund / Loan
                  </option>
                  <option value="Pension">Pension</option>
                  <option value="Inheritance">Inheritance</option>
                </select>
                {errors.source_of_income && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.source_of_income}
                  </p>
                )}
              </div>

              {/* Experience */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Experience
                </label>
                <select
                  name="trading_experience"
                  value={formData.trading_experience}
                  onChange={handleChange}
                  disabled={!isEditable}
                  className={selectClass("trading_experience")}
                >
                  <option value="">Select Experience</option>
                  <option value="Yes, I have less than 1 year of trading experince">
                    Yes, I have less than 1 year of trading experience
                  </option>
                  <option value="Yes, I have 1+ years of trading experience">
                    Yes, I have 1+ years of trading experience
                  </option>
                  <option value="Yes, I have 2+ years of trading experience">
                    Yes, I have 2+ years of trading experience
                  </option>
                  <option value="Yes, I have 4+ years of trading experience">
                    Yes, I have 4+ years of trading experience
                  </option>
                  <option value="No">
                    No, I have no trading experince
                  </option>
                </select>
                {errors.trading_experience && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.trading_experience}
                  </p>
                )}
              </div>

              {/* Annual Income */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Annual Income
                </label>
                <select
                  name="income_range"
                  value={formData.income_range}
                  onChange={handleChange}
                  disabled={!isEditable}
                  className={selectClass("income_range")}
                >
                  <option value="">Select Annual Income</option>
                  <option value="$0 - $20,000">$0 - $20,000</option>
                  <option value="$20,000 - $50,000">
                    $20,000 - $50,000
                  </option>
                  <option value="$50,000 - $100,000 ">
                    $50,000 - $100,000
                  </option>
                  <option value="$100,000 - $200,000">
                    $100,000 - $200,000
                  </option>
                  <option value="More than $200,000">
                    More than $200,000
                  </option>
                </select>
                {errors.income_range && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.income_range}
                  </p>
                )}
              </div>

              {/* Occupation */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Occupation
                </label>
                <select
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  disabled={!isEditable}
                  className={selectClass("occupation")}
                >
                  <option value="">Select Occupation</option>
                  <option value="Accountancy">Accountancy</option>
                  <option value="Admin / Secretarial">
                    Admin / Secretarial
                  </option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Catering / Hospitality">
                    Catering / Hospitality
                  </option>
                  <option value="Marketing / PR">Marketing / PR</option>
                  <option value="Education">Education</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="HR">HR</option>
                  <option value="IT">IT</option>
                  <option value="Others">Others</option>
                </select>
                {errors.occupation && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.occupation}
                  </p>
                )}
              </div>

              {/* Referral Code */}
              <div className="w-full">
                <label
                  className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                    isDark ? dk.label : ""
                  }`}
                >
                  Referral Code (Optional)
                </label>
                <input
                  type="text"
                  name="referred_by_id"
                  value={formData.referred_by_id}
                  readOnly={!isReferralEditable}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setFormData({ ...formData, referred_by_id: value });
                  }}
                  className={inputClass(
                    "referred_by_id",
                    !isReferralEditable
                      ? isDark
                        ? dk.disabled + " cursor-not-allowed"
                        : "bg-gray-100 cursor-not-allowed"
                      : ""
                  )}
                />
                {errors.referred_by_id && (
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      isDark ? dk.error : "text-red-500"
                    }`}
                  >
                    {errors.referred_by_id}
                  </p>
                )}
              </div>
            </div>
          </form>

          {/* ─── Submit Button ─── */}
          <div className="col-span-1 mb-20 md:mb-0 md:col-span-2 mt-4 flex flex-col items-center md:items-end 2xl:mr-14">
            <button
              type="submit"
              disabled={!canSubmit || loading}
              className="bg-[#F7931A] text-white px-10 py-3 rounded-md text-base md:text-lg md:w-60 font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed hover:bg-[#E8860F] transition-colors duration-200"
              onClick={handleSubmit}
            >
              {loading && (
                <FaSpinner className="animate-spin text-white text-lg" />
              )}
              <span>{loading ? "Loading..." : "Save Change"}</span>
            </button>

            <div className="flex flex-col items-center mt-2">
              <div className="flex items-center justify-center gap-2">
                <img src={btn} alt="" className="w-5 h-5" />
                <p
                  className={`text-xs transition-colors duration-300 ${
                    isDark ? dk.muted : "text-gray-500"
                  }`}
                >
                  All data is encrypted for security purpose
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <MobileBottomNav
          currentView={currentView}
          setCurrentView={setCurrentView}
        />
      </div>
  </div >
);
}
