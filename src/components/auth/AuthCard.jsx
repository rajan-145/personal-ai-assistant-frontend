import AuthHeader from "./AuthHeader";
import SignupForm from "./SignupForm";

function AuthCard() {
  return (
    <div className="relative w-full max-w-[560px] overflow-hidden rounded-[32px] border border-slate-700/40 bg-[#0F172A]/80 p-10 backdrop-blur-2xl">
      {/* Glow */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10">
        <AuthHeader />

        <div className="mt-5">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}

export default AuthCard;
