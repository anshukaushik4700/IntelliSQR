import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import API, { setAuthToken } from "../api/client";
import { useAuthStore } from "../store/authStore";
import { Link, useNavigate } from "react-router-dom";

const schema = z.object({
  name: z.string().optional(),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters"),
});

type FormType = z.infer<typeof schema>;

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormType>({ resolver: zodResolver(schema) });

  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const onSubmit = async (data: FormType) => {
    const res = await API.post("/auth/signup", data);
    setAuth(res.data.token, res.data.user);
    setAuthToken(res.data.token);
    navigate("/todos");
  };

  return (
    <div className="flex min-h-screen">
    
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#1e2a86] to-[#020617] text-white items-center justify-center px-10">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">
            Join Us <span className="inline-block">✨</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Create your account and start your productivity journey today.
          </p>
        </div>
      </div>

     
      <div className="flex w-full md:w-1/2 bg-gray-50 items-center justify-center px-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
        >
          <h2 className="text-3xl font-semibold text-center mb-6">Sign Up</h2>

 
          <div className="mb-4">
            <input
              {...register("name")}
              placeholder="Full Name"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />
          </div>

     
          <div className="mb-4">
            <input
              {...register("email")}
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

       
          <div className="mb-4">
            <input
              {...register("password")}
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

        
          <button
            type="submit"
            className="w-full bg-black text-white p-3 rounded-lg font-medium hover:bg-gray-900 transition-all"
          >
            Create Account →
          </button>

         
          <p className="text-center text-gray-600 text-sm mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-black font-medium hover:opacity-70"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
