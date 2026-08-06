import { Bot, CheckCircle } from "lucide-react";

const features = [
  "Human-like replies trained on your data",
  "Conversation history & context awareness",
  "Production-ready architecture",
];

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#071018]">
      <div className="mx-auto flex min-h-screen max-w-[1700px]">
        {/* Left Section */}

        <div className="flex w-[58%] flex-col justify-center px-24">
          {/* Logo */}

          <div className="mb-20 flex items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-500/30 bg-teal-500/10">
              <Bot className="text-teal-400" size={28} />
            </div>

            <h2 className="text-4xl font-bold text-white">AI Client Agent</h2>
          </div>

          {/* Badge */}

          <div className="mb-10 inline-flex w-fit rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm text-slate-300">
            Trusted by modern businesses
          </div>

          {/* Heading */}

          <h1>
            <span className="max-w-xl text-7xl font-bold leading-tight text-white">
              Build smarter
            </span>
            <br />
            <span className="text-teal-400">conversations</span>
            <br />
            <span className="max-w-xl text-7xl font-bold leading-tight text-white">
              with AI.
            </span>
          </h1>

          {/* Description */}

          <p className="mt-10 max-w-2xl text-2xl leading-10 text-slate-400">
            Deploy an AI assistant that talks to your clients, remembers every
            conversation and automates repetitive communication.
          </p>

          {/* Features */}

          <div className="mt-16 space-y-8">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-5 text-xl text-slate-200"
              >
                <div className="rounded-full bg-teal-500/15 p-2">
                  <CheckCircle size={20} className="text-teal-400" />
                </div>

                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}

        <div className="flex w-[42%] items-center justify-center bg-[#0b1628]">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
