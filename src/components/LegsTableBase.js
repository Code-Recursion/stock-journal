import { useState } from "react";
import { cn } from "@/lib/cn";
import { newLegId } from "@/lib/journal";
import AddLegButton from "@/components/AddLegButton";

function SmallTh({ children, align = "left" }) {
  return (
    <th
      className={cn(
        "px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-300/80",
        align === "right" && "text-right",
      )}
    >
      {children}
    </th>
  );
}

function SmallTd({ children, align = "left", muted = false, colSpan }) {
  return (
    <td
      colSpan={colSpan}
      className={cn(
        "px-3 py-2 text-sm text-zinc-100",
        muted && "text-zinc-300/80",
        align === "right" && "text-right tabular-nums",
      )}
    >
      {children}
    </td>
  );
}

export default function LegsTableBase({ side, legs, disabled, onAdd }) {
  const [showForm, setShowForm] = useState(false);
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
  const [date, setDate] = useState(new Date());

  function reset() {
    setPrice("");
    setQty("");
    setDate("");
  }

  function submit(e) {
    e.preventDefault();
    if (disabled) return;

    const leg = {
      leg_id: newLegId(),
      price: price === "" ? 0 : Number(price),
      qty: qty === "" ? 0 : Number(qty),
      date: date || null,
    };
    onAdd(leg);
    reset();
    setShowForm(false);
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        <div className="text-xs font-semibold tracking-wider text-zinc-200">
          {side.toUpperCase()}
        </div>
      </div>

      <div className="min-h-[84px] flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <SmallTh>Symbol</SmallTh>
              <SmallTh align="right">Price</SmallTh>
              <SmallTh align="right">Qty</SmallTh>
              <SmallTh>Setup</SmallTh>
              <SmallTh>Date</SmallTh>
              <SmallTh>Action</SmallTh>
            </tr>
          </thead>
          <tbody>
            {legs.length === 0 ? (
              <tr className="border-b border-white/5">
                <SmallTd muted colSpan={6}>
                  No {side.toUpperCase()} legs yet
                </SmallTd>
              </tr>
            ) : (
              legs.map((l) => (
                <tr key={l.leg_id} className="border-b border-white/5">
                  <SmallTd muted>—</SmallTd>
                  <SmallTd align="right">{l.price}</SmallTd>
                  <SmallTd align="right">{l.qty}</SmallTd>
                  <SmallTd muted>—</SmallTd>
                  <SmallTd muted>{l.date || "—"}</SmallTd>
                  <SmallTd muted>—</SmallTd>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-white/10 p-3">
        {!showForm ? (
          <AddLegButton
            side={side}
            disabled={disabled}
            onClick={() => setShowForm(true)}
          />
        ) : (
          <form onSubmit={submit} className="grid grid-cols-12 gap-2">
            <input
              className="col-span-4 rounded border border-white/10 bg-black/30 px-2 py-2 text-sm text-zinc-100 outline-none focus:border-white/25"
              placeholder="Price"
              inputMode="decimal"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <input
              className="col-span-3 rounded border border-white/10 bg-black/30 px-2 py-2 text-sm text-zinc-100 outline-none focus:border-white/25"
              placeholder="Qty"
              inputMode="numeric"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
            <input
              className="col-span-5 rounded border border-white/10 bg-black/30 px-2 py-2 text-sm text-zinc-100 outline-none focus:border-white/25"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <div className="col-span-12 flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded bg-white/10 px-3 py-2 text-sm font-semibold text-zinc-100 hover:bg-white/15"
              >
                Add
              </button>
              <button
                type="button"
                className="rounded border border-white/10 bg-transparent px-3 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/5"
                onClick={() => {
                  reset();
                  setShowForm(false);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
