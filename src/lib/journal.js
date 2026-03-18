export function createInitialJournal() {
  return {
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
        buy: [{ leg_id: "leg-1", price: 3, qty: 3, date: "2025-09-09" }],
        sell: [],
        notes: "",
      },
      {
        trade_id: "trade-003",
        symbol: "ALPHA",
        direction: "LONG",
        status: "OPEN",
        setup: null,
        opened_at: "2025-09-10",
        buy: [],
        sell: [],
        notes: "",
      },
    ],
  };
}

export function journalReducer(state, action) {
  switch (action.type) {
    case "ADD_LEG": {
      const { trade_id, side, leg } = action.payload;
      if (side !== "buy" && side !== "sell") return state;

      return {
        ...state,
        trades: state.trades.map((t) => {
          if (t.trade_id !== trade_id) return t;
          if (t.status === "CLOSED") return t;
          return { ...t, [side]: [...t[side], leg] };
        }),
      };
    }
    case "SET_JOURNAL": {
      return action.payload;
    }
    default:
      return state;
  }
}

export function safeParseJSON(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export function newLegId() {
  return `leg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

