import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

const PasswordField = ({
  label,
  name,
  placeholder,
  register,
  validation = {},
  errors,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label className="mb-3 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <div className="relative">
        <Lock
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          {...register(name, validation)}
          className={`h-10 w-full rounded-2xl border bg-[#111827] pl-12 pr-14 text-white placeholder:text-slate-500 outline-none transition-all duration-300
            ${
              errors?.[name]
                ? "border-red-500 focus:ring-red-500/20"
                : "border-slate-700 focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
            }`}
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {errors?.[name] && (
        <p className="mt-2 text-sm text-red-400">{errors[name].message}</p>
      )}
    </div>
  );
};

export default PasswordField;
