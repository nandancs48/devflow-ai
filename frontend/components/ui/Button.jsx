export default function Button({
  children,
  type = "button",
  disabled = false,
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        flex
        w-full
        items-center
        justify-center
        rounded-lg
        bg-cyan-500
        px-4
        py-3
        font-semibold
        text-slate-950
        transition
        hover:bg-cyan-400
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${className}
      `}
    >
      {children}
    </button>
  );
}