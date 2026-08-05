function AuthHeader() {
  return (
    <div className="mb-5">
      {/* Heading */}

      <h2 className="text-5xl font-bold leading-tight tracking-tight text-white">
        <span className="bg-gradient-to-r from-white via-slate-200 to-teal-300 bg-clip-text text-transparent">
          Create your account
        </span>
      </h2>

      {/* Description */}

      <p className="mt-5 max-w-md text-lg leading-8 text-slate-400">
        Build intelligent AI-powered conversations and manage your clients from
        one modern workspace.
      </p>
    </div>
  );
}

export default AuthHeader;
