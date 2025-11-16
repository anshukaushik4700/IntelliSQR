import { useForm } from "react-hook-form";
import API from "../api/client";

interface ResetForm {
  email: string;
  otp: string;
  newPassword: string;
}

export default function ResetPassword() {
  const { register, handleSubmit, formState:{ errors } } = useForm<ResetForm>();

  const onSubmit = async (data: ResetForm) => {
    try {
      await API.post("/auth/verify-otp", data);
      alert("Password reset successfully! You can now login.");
    } catch (err: any) {
      alert(err.response?.data?.message || "Invalid OTP or error occurred");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 justify-center items-center px-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg p-8 rounded-2xl w-full max-w-md"
      >
        <h2 className="text-3xl font-semibold text-center mb-6">
          Reset Password
        </h2>

  
        <div className="mb-4">
          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="Enter your email"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        
        <div className="mb-4">
          <input
            {...register("newPassword", {
              required: "New password is required",
              minLength: { value: 6, message: "Minimum 6 characters" },
            })}
            type="password"
            placeholder="New Password"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
          />
          {errors.newPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-900 transition-all"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
}
