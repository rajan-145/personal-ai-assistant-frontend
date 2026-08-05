import React from "react";

const InputField = ({
  label,
  type = "text",
  name,
  placeholder,
  register,
  errors,
  icon: Icon,
}) => {
  return (
    <div>
      <label className="mb-3 block text-sm font-medium text-slate-300">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />
        )}

        <input
          type={type}
          placeholder={placeholder}
          {...register(name)}
          className={`h-10 w-full rounded-2xl border bg-[#111827] pl-12 pr-4 text-white placeholder:text-slate-500 outline-none transition-all duration-300
            ${
              errors?.[name]
                ? "border-red-500 focus:ring-red-500/20"
                : "border-slate-700 focus:border-teal-400 focus:ring-4 focus:ring-teal-500/10"
            }`}
        />
      </div>

      {errors?.[name] && (
        <p className="mt-2 text-sm text-red-400">{errors[name].message}</p>
      )}
    </div>
  );
};

export default InputField;
