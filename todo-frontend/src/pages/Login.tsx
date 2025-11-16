import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import API, { setAuthToken } from "../api/client";
import { useAuthStore } from "../store/authStore";
import { Link, useNavigate } from "react-router-dom";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const navigate = useNavigate();
  const setToken = useAuthStore((s) => s.setToken);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const mutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      const res = await API.post("/auth/login", data);
      return res.data;
    },
    onSuccess: (data) => {
      setToken(data.token);
      setAuthToken(data.token);
      navigate("/todos");
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || "Login failed");
    },
  });

  const onSubmit = (data: LoginForm) => mutation.mutate(data);

  return (
    <div className="flex min-h-screen">
     
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#232f8e] to-[#020617] text-white items-center justify-center px-10">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">
            Welcome Back <span className="inline-block">👋</span>!
          </h1>
          <p className="text-gray-300 text-lg">
            Log in to continue your journey and access your dashboard.
          </p>
        </div>
      </div>

   
      <div className="flex w-full md:w-1/2 bg-gray-50 items-center justify-center px-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
        >
          <h2 className="text-3xl font-semibold text-center mb-6">Sign In</h2>

         
          <div className="mb-4">
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Email address"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

      
          <div className="mb-2">
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Password"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

         
          <div className="text-right mb-4">
            <Link
              to="/forgot"
              className="text-sm text-black hover:opacity-70 font-medium"
            >
              Forgot Password?
            </Link>
          </div>

       
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-black text-white p-3 rounded-lg font-medium hover:bg-gray-900 transition-all"
          >
            {mutation.isPending ? "Logging in..." : "Sign in →"}
          </button>

         
          <p className="text-center text-gray-600 text-sm mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-black font-medium hover:opacity-70"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
