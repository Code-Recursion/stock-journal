import TradeStatusBadge from "@/components/TradeStatusBadge";

export default function TradeMeta({ trade }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-3 py-6 text-center">
      <div className="text-xs font-semibold tracking-wider text-zinc-300/80">
        TRADE
      </div>
      <div className="text-lg font-semibold tracking-tight text-zinc-50">
        {trade.symbol}
      </div>
      <div className="flex items-center gap-2">
        <TradeStatusBadge type="direction" value={trade.direction} />
        <TradeStatusBadge type="status" value={trade.status} />
      </div>
      <div className="text-xs text-zinc-300/70">Opened {trade.opened_at}</div>
    </div>
  );
}

