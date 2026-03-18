import { cn } from "@/lib/cn";

export default function TradeStatusBadge({ type, value }) {
  const v = String(value || "").toUpperCase();

  if (type === "direction") {
    const isLong = v === "LONG";
    return (
      <span
        className={cn(
          "inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide",
          isLong
            ? "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/25"
            : "bg-rose-500/15 text-rose-200 ring-1 ring-rose-500/25",
        )}
      >
        {v}
      </span>
    );
  }

  const isOpen = v === "OPEN";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold tracking-wide",
        isOpen
          ? "bg-sky-500/15 text-sky-200 ring-1 ring-sky-500/25"
          : "bg-zinc-500/15 text-zinc-200 ring-1 ring-zinc-500/25",
      )}
    >
      {v}
    </span>
  );
}

