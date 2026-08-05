const Button = ({
  children,
  type = "button",
  loading = false,
  disabled = false,
  className = "",
  onClick,
}) => {
  return (
    <button
      type={type}
      disabled={loading || disabled}
      onClick={onClick}
      className={`
        mt-3
        h-14
        w-full
        rounded-2xl
        bg-gradient-to-r
        from-teal-500
        to-cyan-400
        text-lg
        font-semibold
        text-slate-900
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-[0_15px_35px_rgba(20,184,166,.35)]
        disabled:cursor-not-allowed
        disabled:opacity-70
        ${className}
      `}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
};

export default Button;
