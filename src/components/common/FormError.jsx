const FormError = ({ message }) => {
  if (!message) return null;

  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3">
      <p className="text-sm font-medium text-red-400">{message}</p>
    </div>
  );
};

export default FormError;
