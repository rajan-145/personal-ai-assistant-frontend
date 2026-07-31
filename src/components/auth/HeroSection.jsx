function HeroSection() {
  const features = [
    "Human-like replies trained on your data",
    "Conversation history & context awareness",
    "Production-ready architecture",
  ];

  return (
    <div className="w-full max-w-3xl">
      {/* Logo */}

      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-500/30 bg-teal-500/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 text-teal-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 3v2m6-2v2M7 8h10M6 6h12a1 1 0 011 1v11a2 2 0 01-2 2H7a2 2 0 01-2-2V7a1 1 0 011-1z"
            />
          </svg>
        </div>

        <h2 className="text-3xl font-bold text-white">
          <span className="text-white">AI Client Agent</span>
        </h2>
      </div>

      {/* Badge */}

      <div className="mt-16 inline-flex items-center rounded-full border border-slate-700 bg-slate-900/70 px-5 py-2">
        <span className="text-sm text-slate-300">
          Trusted by modern businesses
        </span>
      </div>

      {/* Heading */}

      <h1 className="mt-10 text-[88px] font-extrabold leading-[0.95] tracking-tight">
        <span className="text-white">Build smarter</span>

        <br />

        <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
          conversations
        </span>

        <span className="text-white"> with AI.</span>
      </h1>

      {/* Description */}

      <p className="mt-10 max-w-xl text-xl leading-10 text-slate-400">
        Deploy an AI assistant that talks to your clients, remembers every
        conversation and automates repetitive communication.
      </p>

      {/* Features */}

      <div className="mt-14 space-y-6">
        {features.map((item) => (
          <div key={item} className="flex items-center gap-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/10">
              <span className="text-lg font-bold text-teal-400">✓</span>
            </div>

            <p className="text-lg text-slate-300">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroSection;
