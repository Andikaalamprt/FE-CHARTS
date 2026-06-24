import {
    ROW_1,
    ROW_2,
} from "../../constants/ticker"

function TickerTrack({ items, reverse = false }) {
  const all = [...items, ...items]
  return (
    <div className="flex overflow-hidden">
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1}
          className="flex shrink-0 whitespace-nowrap"
          style={{
            animation: reverse
              ? "tickerRight 32s linear infinite"
              : "tickerLeft 32s linear infinite",
          }}
        >
          {items.map((name, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-7 text-sm font-bold text-slate-600 hover:text-yellow-400 transition-colors cursor-default"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {name}
              <span className="w-1 h-1 rounded-full bg-yellow-900/60" />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export function BrokerTicker() {
  return (
    <>
      <style>{`
        @keyframes tickerLeft  { from { transform: translateX(0); }    to { transform: translateX(-100%); } }
        @keyframes tickerRight { from { transform: translateX(-100%); } to { transform: translateX(0); } }
      `}</style>

      <section className="bg-[#0a0800] border-y border-yellow-900/20 py-5 overflow-hidden relative">
        <p
          className="text-center text-[10px] uppercase tracking-[.25em] text-slate-700 mb-4"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Supported Futures Brokers
        </p>
        <div className="flex flex-col gap-3">
          <TickerTrack items={ROW_1} />
          <TickerTrack items={ROW_2} reverse />
        </div>
      </section>
    </>
  )
}