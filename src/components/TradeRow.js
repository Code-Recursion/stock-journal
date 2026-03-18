import { cn } from "@/lib/cn";
import BuyTable from "@/components/BuyTable";
import SellTable from "@/components/SellTable";
import TradeMeta from "@/components/TradeMeta";

export default function TradeRow({ trade, dispatch }) {
  const isLong = trade.direction === "LONG";
  const disabled = trade.status === "CLOSED";

  return (
    <div
      className={cn(
        "grid grid-cols-12 overflow-hidden rounded-xl border border-white/10",
        isLong ? "bg-emerald-500/10" : "bg-rose-500/10",
      )}
    >
      <div className="col-span-5 border-r border-white/10">
        <BuyTable
          legs={trade.buy}
          disabled={disabled}
          onAdd={(leg) =>
            dispatch({
              type: "ADD_LEG",
              payload: { trade_id: trade.trade_id, side: "buy", leg },
            })
          }
        />
      </div>
      <div className="col-span-2 border-r border-white/10">
        <TradeMeta trade={trade} />
      </div>
      <div className="col-span-5">
        <SellTable
          legs={trade.sell}
          disabled={disabled}
          onAdd={(leg) =>
            dispatch({
              type: "ADD_LEG",
              payload: { trade_id: trade.trade_id, side: "sell", leg },
            })
          }
        />
      </div>
    </div>
  );
}

