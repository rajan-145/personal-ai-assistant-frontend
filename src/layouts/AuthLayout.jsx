function AuthLayout({ left, right }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#071018]">
      {/* Background Glow */}

      <div className="absolute left-[-250px] top-[-250px] h-[700px] w-[700px] rounded-full bg-teal-500/10 blur-[180px]" />

      <div className="absolute bottom-[-300px] right-[-300px] h-[700px] w-[700px] rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* LEFT */}

        <div className="hidden lg:col-span-7 lg:flex items-center justify-start pl-24 pr-10">
          {left}
        </div>

        {/* RIGHT */}

        <div className="col-span-12 lg:col-span-5 flex items-center justify-center px-8 py-8">
          {right}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
