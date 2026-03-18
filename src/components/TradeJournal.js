import { useEffect, useMemo, useReducer } from "react";
import {
  createInitialJournal,
  journalReducer,
  safeParseJSON,
} from "@/lib/journal";
import TradeRow from "@/components/TradeRow";

const STORAGE_KEY = "trade-journal::journal";

export default function TradeJournal() {
  const initial = useMemo(() => createInitialJournal(), []);
  const [state, dispatch] = useReducer(journalReducer, initial);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? safeParseJSON(raw) : null;
    if (parsed && parsed.journal_id && Array.isArray(parsed.trades)) {
      dispatch({ type: "SET_JOURNAL", payload: parsed });
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-zinc-300/80">
            Trade Journal
          </div>
          <div className="text-xl font-semibold tracking-tight text-zinc-50">
            {state.journal_id}
          </div>
        </div>
        <button
          type="button"
          className="rounded border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-zinc-100 hover:bg-white/10"
          onClick={() => {
            window.localStorage.removeItem(STORAGE_KEY);
            dispatch({ type: "SET_JOURNAL", payload: createInitialJournal() });
          }}
        >
          Reset demo data
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {state.trades.map((t) => (
          <TradeRow key={t.trade_id} trade={t} dispatch={dispatch} />
        ))}
      </div>
    </div>
  );
}

