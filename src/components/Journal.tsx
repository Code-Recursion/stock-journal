"use client";

import { useState } from "react";

type Leg = {
  price: number;
  qty: number;
  date: string;
};

type Trade = {
  trade_id: string;
  symbol: string;
  direction: "LONG" | "SHORT";
  status: "OPEN" | "CLOSED";
  setup: string | null;
  opened_at: string;
  buy: Leg[];
  sell: Leg[];
  notes: string;
};

type Journal = {
  journal_id: string;
  trades: Trade[];
};

const initialData: Journal = {
  journal_id: "journal-2025-05",
  trades: [
    {
      trade_id: "trade-001",
      symbol: "AAA",
      direction: "LONG",
      status: "OPEN",
      setup: null,
      opened_at: "2025-05-25",
      buy: [],
      sell: [],
      notes: "",
    },
    {
      trade_id: "trade-002",
      symbol: "MSFT",
      direction: "SHORT",
      status: "OPEN",
      setup: null,
      opened_at: "2025-09-09",
      buy: [{ price: 3, qty: 3, date: "2025-09-09" }],
      sell: [],
      notes: "",
    },
  ],
};

export default function Journal() {
  const [journal, setJournal] = useState<Journal>(initialData);

  const addLeg = (
    tradeId: string,
    type: "buy" | "sell"
  ) => {
    const price = Number(prompt("Price?") || 0);
    const qty = Number(prompt("Qty?") || 0);
    const date = prompt("Date (YYYY-MM-DD)?") || "";

    setJournal((prev) => ({
      ...prev,
      trades: prev.trades.map((t) => {
        if (t.trade_id !== tradeId || t.status === "CLOSED") return t;

        const newLeg = { price, qty, date };

        return {
          ...t,
          [type]: [...t[type], newLeg],
        };
      }),
    }));
  };

  return (
    <div className="p-6 bg-gray-950 min-h-screen text-white">
      <div className="grid grid-cols-3 border border-gray-700">
        {/* HEADERS */}
        <div className="p-2 border-b border-gray-700">BUY</div>
        <div className="p-2 border-b border-gray-700 text-center">TRADE</div>
        <div className="p-2 border-b border-gray-700 text-right">SELL</div>

        {journal.trades.map((trade) => {
          const isLong = trade.direction === "LONG";
          const bg = isLong ? "bg-green-900/30" : "bg-red-900/30";

          return (
            <>
              {/* BUY COLUMN */}
              <div className={`p-2 border-t border-gray-800 ${bg}`}>
                {trade.buy.length === 0 && (
                  <div className="text-gray-400 text-sm">No buys</div>
                )}

                {trade.buy.map((b, i) => (
                  <div key={i} className="text-sm flex gap-2">
                    <span>{trade.symbol}</span>
                    <span>{b.price}</span>
                    <span>{b.qty}</span>
                    <span>{b.date}</span>
                  </div>
                ))}

                <button
                  disabled={trade.status === "CLOSED"}
                  onClick={() => addLeg(trade.trade_id, "buy")}
                  className="mt-2 px-2 py-1 bg-gray-800 hover:bg-gray-700 text-xs disabled:opacity-50"
                >
                  + Buy
                </button>
              </div>

              {/* TRADE META */}
              <div
                className={`p-2 border-t border-gray-800 flex flex-col items-center justify-center ${bg}`}
              >
                <div className="font-bold">{trade.symbol}</div>
                <div className="text-xs">
                  {trade.direction} | {trade.status}
                </div>
                <div className="text-xs text-gray-400">
                  {trade.opened_at}
                </div>
              </div>

              {/* SELL COLUMN */}
              <div
                className={`p-2 border-t border-gray-800 text-right ${bg}`}
              >
                {trade.sell.length === 0 && (
                  <div className="text-gray-400 text-sm">
                    No sells
                  </div>
                )}

                {trade.sell.map((s, i) => (
                  <div key={i} className="text-sm flex gap-2 justify-end">
                    <span>{s.date}</span>
                    <span>{s.qty}</span>
                    <span>{s.price}</span>
                    <span>{trade.symbol}</span>
                  </div>
                ))}

                <button
                  disabled={trade.status === "CLOSED"}
                  onClick={() => addLeg(trade.trade_id, "sell")}
                  className="mt-2 px-2 py-1 bg-gray-800 hover:bg-gray-700 text-xs disabled:opacity-50"
                >
                  + Sell
                </button>
              </div>
            </>
          );
        })}
      </div>
    </div>
  );
}