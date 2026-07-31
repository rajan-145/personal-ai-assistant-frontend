import { useState } from "react";
import { User, Lock, Eye, EyeOff } from "lucide-react";

function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <form className="space-y-6">
      {/* Username */}

      <div>
        <label className="mb-3 block text-sm font-medium text-slate-300">
          Username
        </label>

        <div className="relative">
          <User
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            placeholder="Enter your username"
            className="h-14 w-full rounded-2xl border border-slate-700 bg-[#111827] pl-12 pr-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
          />
        </div>
      </div>

      {/* Password */}

      <div>
        <label className="mb-3 block text-sm font-medium text-slate-300">
          Password
        </label>

        <div className="relative">
          <Lock
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="h-14 w-full rounded-2xl border border-slate-700 bg-[#111827] pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}

      <div>
        <label className="mb-3 block text-sm font-medium text-slate-300">
          Confirm Password
        </label>

        <div className="relative">
          <Lock
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            className="h-14 w-full rounded-2xl border border-slate-700 bg-[#111827] pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      {/* Button */}

      <button
        type="submit"
        className="mt-3 h-14 w-full rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-400 text-lg font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(20,184,166,.35)]"
      >
        Create Account
      </button>

      {/* Login */}

      <div className="pt-2 text-center">
        <span className="text-slate-400">Already have an account?</span>

        <button
          type="button"
          className="ml-2 font-semibold text-teal-400 transition hover:text-teal-300"
        >
          Sign In
        </button>
      </div>
    </form>
  );
}

export default SignupForm;
