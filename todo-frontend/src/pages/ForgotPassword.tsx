import { useState } from "react";
import API from "../api/client";
import { useNavigate, Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      await API.post("/auth/forgot", { email, password });

      alert("Password updated successfully!");
      navigate("/login"); 
    } catch (err: any) {
      alert(err.response?.data?.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen">

      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#212b74] to-[#020617] text-white items-center justify-center px-10">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">Forgot Password?</h1>
          <p className="text-gray-300 text-lg">
            Enter your registered email and new password to reset it.
          </p>
        </div>
      </div>

     
      <div className="flex w-full md:w-1/2 bg-gray-50 items-center justify-center px-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
        >
          <h2 className="text-3xl font-semibold text-center mb-6">Reset Password</h2>

       
          <div className="mb-4">
            <input
              type="email"
              placeholder="Registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

     
          <div className="mb-4">
            <input
              type="password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

       
          <div className="mb-4">
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

        
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white p-3 rounded-lg font-medium hover:bg-gray-900 transition-all"
          >
            {loading ? "Updating..." : "Change Password →"}
          </button>

          
          <p className="text-center text-gray-600 text-sm mt-6">
            Back to{" "}
            <Link to="/login" className="text-black font-medium hover:opacity-70">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
