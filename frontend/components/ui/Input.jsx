export default function Input({
  label,
  type = "text",
  placeholder,
  registration,
  error,
}) {
  return (
    <div className="space-y-2">

      <label className="block text-sm font-medium text-slate-300">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...registration}
        className="
          w-full
          rounded-lg
          border
          border-slate-700
          bg-slate-900
          px-4
          py-3
          text-white
          outline-none
          transition
          placeholder:text-slate-500
          focus:border-cyan-500
          focus:ring-2
          focus:ring-cyan-500/20
        "
      />

      {error && (
        <p className="text-sm text-red-400">
          {error}
        </p>
      )}

    </div>
  );
}