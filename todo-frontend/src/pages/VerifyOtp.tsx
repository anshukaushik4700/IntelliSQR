import { useState } from "react";
import API from "../api/client";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Email comes from ForgotPassword page OR localStorage
  const email =
    (location.state?.email as string) || localStorage.getItem("fp-email") || "";

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  if (!email) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl">
        Invalid flow — no email found.  
        <Link className="ml-2 text-blue-600" to="/forgot-password">
          Restart
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post("/auth/reset", { token: otp, password });

      alert("Password reset successful");
      localStorage.removeItem("fp-email");

      navigate("/login");
    } catch (err: any) {
      alert(err.response?.data?.message || "Invalid OTP or expired");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen">
      {/* LEFT SECTION */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#0b1034] to-[#020617] text-white items-center justify-center px-10">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">Enter OTP</h1>
          <p className="text-gray-300 text-lg">
            We sent a 6-digit OTP to your email <br />
            <span className="text-white font-semibold">{email}</span>
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex w-full md:w-1/2 bg-gray-50 items-center justify-center px-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
        >
          <h2 className="text-3xl font-semibold text-center mb-6">
            Verify OTP
          </h2>

          {/* OTP INPUT */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

          {/* NEW PASSWORD INPUT */}
          <div className="mb-4">
            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white p-3 rounded-lg font-medium hover:bg-gray-900 transition-all"
          >
            {loading ? "Verifying..." : "Reset Password →"}
          </button>

          {/* FOOTER */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Wrong email?{" "}
            <Link
              to="/forgot-password"
              className="text-black font-medium hover:opacity-70"
            >
              Go back
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
