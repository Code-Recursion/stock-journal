import { cn } from "@/lib/cn";

export default function AddLegButton({ side, disabled, onClick }) {
  const label = side === "buy" ? "Buy" : "Sell";
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "w-full rounded border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-100 hover:bg-white/10",
        disabled && "cursor-not-allowed opacity-40 hover:bg-white/5",
      )}
      onClick={onClick}
    >
      + {label}
    </button>
  );
}

