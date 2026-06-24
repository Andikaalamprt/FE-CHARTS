import { useState, useEffect, useMemo, useCallback } from 'react'
import axios from 'axios'

/**
 * Finnhub API — gratis, 60 request/menit, butuh API key
 */
const API_KEY = 'd8qtka9r01quatd9mcogd8qtka9r01quatd9mcp0'
const FH_BASE = 'https://finnhub.io/api/v1'

/**
 * Symbol definitions
 * finnhub: symbol untuk Finnhub API
 * display: tampilan di ticker & dikirim ke chart
 * name: nama lengkap
 * color: warna dot
 * type: grouping
 */
const SYMBOLS = [
  // ===== CRYPTO (BINANCE exchange) =====
  { finnhub: 'BINANCE:BTCUSDT', display: 'BTCUSD',  name: 'Bitcoin',     color: '#f7931a', type: 'crypto' },
  { finnhub: 'BINANCE:ETHUSDT', display: 'ETHUSD',  name: 'Ethereum',    color: '#627eea', type: 'crypto' },
  { finnhub: 'BINANCE:BNBUSDT', display: 'BNBUSDT', name: 'BNB',         color: '#f3ba2f', type: 'crypto' },
  { finnhub: 'BINANCE:SOLUSDT', display: 'SOLUSDT', name: 'Solana',      color: '#14f195', type: 'crypto' },
  { finnhub: 'BINANCE:XRPUSDT', display: 'XRPUSDT', name: 'Ripple',      color: '#cfd9e7', type: 'crypto' },
  { finnhub: 'BINANCE:ADAUSDT', display: 'ADAUSDT', name: 'Cardano',     color: '#0033ad', type: 'crypto' },
  { finnhub: 'BINANCE:DOGEUSDT',display: 'DOGEUSDT',name: 'Dogecoin',    color: '#c2a633', type: 'crypto' },
  { finnhub: 'BINANCE:LINKUSDT',display: 'LINKUSDT',name: 'Chainlink',   color: '#2851A3', type: 'crypto' },
  // ===== FOREX (OANDA) =====
  { finnhub: 'OANDA:EUR_USD',   display: 'EUR/USD', name: 'Euro',        color: '#4caf50', type: 'forex' },
  { finnhub: 'OANDA:GBP_USD',   display: 'GBP/USD', name: 'Pound',       color: '#2196f3', type: 'forex' },
  // ===== ETFs (langsung) =====
  { finnhub: 'SPY',             display: 'SPY',     name: 'S&P 500 ETF', color: '#00bcd4', type: 'index' },
  { finnhub: 'QQQ',             display: 'QQQ',     name: 'NASDAQ ETF',  color: '#7c4dff', type: 'index' },
  { finnhub: 'DIA',             display: 'DIA',     name: 'Dow Jones ETF',color: '#ff6d00', type: 'index' },
  // ===== GOLD (OANDA) =====
  { finnhub: 'OANDA:XAU_USD',   display: 'XAU/USD', name: 'Gold',        color: '#ffd740', type: 'commodity' },
]

const SPARKLINE_POINTS = 24
const FH_STAGGER = 1500 // stagger aman untuk 60/min limit (~40 calls/min)

// ========================
//  Finnhub API Calls
// ========================

/** Get quote: current price + change percentage */
async function fetchQuote(fhSymbol) {
  const { data } = await axios.get(`${FH_BASE}/quote`, {
    params: { symbol: fhSymbol, token: API_KEY },
  })
  // Response: { c: current, d: change, dp: percent_change, h: high, l: low, o: open, pc: previous_close }
  if (data.c === undefined || data.c === null) throw new Error('No data')
  return {
    price: data.c,
    change: data.dp ?? null,
  }
}

/** Get sparkline data (1 day of 5-min candles → ~288 points) */
async function fetchSparkline(fhSymbol) {
  const now = Math.floor(Date.now() / 1000)
  const yesterday = now - 86400 // 24 jam
  const { data } = await axios.get(`${FH_BASE}/stock/candle`, {
    params: {
      symbol: fhSymbol,
      resolution: '5',
      from: yesterday,
      to: now,
      token: API_KEY,
    },
  })
  // Response: { c: [close, ...], h: [...], l: [...], o: [...], t: [timestamp, ...], s: 'ok' }
  if (data.s === 'no_data') throw new Error('No data')
  return (data.c || []).filter(v => v != null)
}

// ========================
//  Mini Bar Chart — naik (hijau) / turun (merah)
// ========================

const MiniBarChart = ({ data, width = 60, height = 28, id = 'chart' }) => {
  const bars = useMemo(() => {
    if (!data || data.length < 2) return []
    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1
    const barCount = Math.min(data.length, 24)
    const gap = 1
    const barW = (width - gap * (barCount - 1)) / barCount
    const sampled = []
    const step = (data.length - 1) / (barCount - 1)
    for (let i = 0; i < barCount; i++) {
      const idx = Math.round(i * step)
      sampled.push(data[Math.min(idx, data.length - 1)])
    }
    return sampled.map((val, i) => {
      const barH = Math.max(1, ((val - min) / range) * (height - 2))
      const x = i * (barW + gap)
      const y = height - barH - 1
      const prevVal = i > 0 ? sampled[i - 1] : val
      const isUp = val >= prevVal
      return { x, y, w: barW, h: barH, color: isUp ? '#22c55e' : '#ef4444' }
    })
  }, [data, width, height])

  if (!data || data.length < 2) {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="flex-shrink-0">
        <text x={width / 2} y={height / 2 + 1} textAnchor="middle" fontSize="7" fill="#4a3a00">...</text>
      </svg>
    )
  }

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="flex-shrink-0">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="1" fill={b.color} opacity="0.7" />
      ))}
    </svg>
  )
}

// ========================
//  Main Component
// ========================

const CustomTickerTape = ({ onSymbolSelect }) => {
  const [items, setItems] = useState(() =>
    SYMBOLS.map(s => ({
      ...s,
      currentPrice: null,
      change: null,
      history: [],
      loading: true,
    }))
  )

  /**
   * Initial Load — semua data muncul dalam hitungan detik
   * Rate limit 60/min = 14 symbol × 2 calls = 28 total, aman!
   */
  const loadAllData = useCallback(async () => {
    // Quotes dulu — update state per symbol biar cepat muncul
    for (let i = 0; i < SYMBOLS.length; i++) {
      const sym = SYMBOLS[i]
      let price = null, change = null
      try {
        const q = await fetchQuote(sym.finnhub)
        price = q.price
        change = q.change
      } catch (err) {
        console.warn(`Quote gagal: ${sym.finnhub}`)
      }
      setItems(prev => {
        const next = [...prev]
        next[i] = { ...next[i], currentPrice: price, change, loading: false }
        return next
      })
      if (i < SYMBOLS.length - 1) await new Promise(r => setTimeout(r, FH_STAGGER))
    }

    // Sparklines — grafik muncul bertahap
    for (let i = 0; i < SYMBOLS.length; i++) {
      const sym = SYMBOLS[i]
      let history = []
      try {
        const raw = await fetchSparkline(sym.finnhub)
        history = sampleData(raw, SPARKLINE_POINTS)
      } catch (err) {
        console.warn(`Sparkline gagal: ${sym.finnhub}`)
      }
      setItems(prev => {
        const next = [...prev]
        next[i] = { ...next[i], history }
        return next
      })
      if (i < SYMBOLS.length - 1) await new Promise(r => setTimeout(r, FH_STAGGER))
    }
  }, [])

  /** Refresh harga (setiap 2 menit) */
  const refreshPrices = useCallback(async () => {
    for (let i = 0; i < SYMBOLS.length; i++) {
      const sym = SYMBOLS[i]
      try {
        const q = await fetchQuote(sym.finnhub)
        setItems(prev => {
          const next = [...prev]
          next[i] = { ...next[i], currentPrice: q.price, change: q.change }
          return next
        })
      } catch (err) {
        console.warn(`Quote refresh gagal: ${sym.finnhub}`)
      }
      if (i < SYMBOLS.length - 1) await new Promise(r => setTimeout(r, FH_STAGGER))
    }
  }, [])

  /** Refresh sparkline (setiap 30 menit) */
  const refreshSparklines = useCallback(async () => {
    for (let i = 0; i < SYMBOLS.length; i++) {
      const sym = SYMBOLS[i]
      try {
        const raw = await fetchSparkline(sym.finnhub)
        const history = sampleData(raw, SPARKLINE_POINTS)
        setItems(prev => {
          const next = [...prev]
          next[i] = { ...next[i], history }
          return next
        })
      } catch (err) {
        console.warn(`Sparkline refresh gagal: ${sym.finnhub}`)
      }
      if (i < SYMBOLS.length - 1) await new Promise(r => setTimeout(r, FH_STAGGER))
    }
  }, [])

  useEffect(() => {
    loadAllData()

    // 60 calls/min limit → 14 symbol × 2 = 28 calls per siklus ✓
    const priceTimer = setInterval(refreshPrices, 120_000)      // 2 menit
    const sparkTimer = setInterval(refreshSparklines, 1_800_000) // 30 menit

    return () => {
      clearInterval(priceTimer)
      clearInterval(sparkTimer)
    }
  }, [loadAllData, refreshPrices, refreshSparklines])

  const handleClick = (symbol) => {
    if (onSymbolSelect) onSymbolSelect(symbol)
  }

  const displayItems = [...items, ...items]

  return (
    <>
      <style>{`
        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track { animation: tickerScroll 56s linear infinite; }
        .ticker-track:hover { animation-play-state: paused; }
        .ticker-item {
          transition: all 0.2s ease;
          cursor: pointer;
          user-select: none;
          flex-shrink: 0;
        }
        .ticker-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(245, 158, 11, 0.15);
        }
        .ticker-item:active { transform: scale(0.97); }
        .ticker-type-badge {
          font-size: 7px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 1px 5px;
          border-radius: 4px;
        }
      `}</style>

      <div
        className="relative overflow-hidden rounded-xl"
        style={{ background: '#0d0b00', border: '1px solid #1e1600' }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0d0b00, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0d0b00, transparent)' }} />

        <div className="flex overflow-hidden py-2.5">
          <div className="flex ticker-track gap-0">
            {displayItems.map((item, index) => {
              const isUp = item.change != null && item.change >= 0
              const changeColor = item.change == null ? '#4a3a00' : isUp ? '#22c55e' : '#ef4444'

              const typeColors = {
                crypto: '#f59e0b20', forex: '#4caf5020',
                index: '#00bcd420', commodity: '#ffd74020',
              }
              const typeTextColors = {
                crypto: '#f59e0b', forex: '#4caf50',
                index: '#00bcd4', commodity: '#ffd740',
              }

              const typeIcon = item.type === 'crypto' ? '\u20BF' :
                item.type === 'forex' ? '\u20A3' :
                item.type === 'index' ? '\uD83D\uDCCA' : '\uD83E\uDD47'

              return (
                <button
                  key={`${item.finnhub}-${index}`}
                  onClick={() => handleClick(item.display)}
                  className="ticker-item flex items-center gap-2.5 px-4 py-2 mx-1.5 rounded-xl border"
                  style={{
                    background: '#0d0b00',
                    borderColor: '#1e1600',
                    minWidth: '300px',
                    opacity: item.loading ? 0.6 : 1,
                  }}
                >
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />

                  <div className="text-left min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-bold text-white leading-tight whitespace-nowrap">{item.display}</p>
                      <span className="ticker-type-badge"
                        style={{ background: typeColors[item.type] || '#ffffff10', color: typeTextColors[item.type] || '#78650a' }}>
                        {typeIcon}
                      </span>
                    </div>
                    <p className="text-[9px] leading-tight mt-0.5 whitespace-nowrap" style={{ color: '#4a3a00' }}>
                      {item.name}
                    </p>
                  </div>

                  <div className="flex-shrink-0 flex items-center">
                    <MiniBarChart data={item.history} width={60} height={28} id={`${item.finnhub}-${index}`} />
                  </div>

                  <div className="w-px h-9 flex-shrink-0" style={{ background: '#1e1600' }} />

                  <div className="text-right flex-shrink-0 min-w-[75px]">
                    <p className="text-sm font-bold tabular-nums text-white leading-tight">
                      {item.currentPrice != null ? (
                        item.type === 'forex' || item.type === 'commodity'
                          ? item.currentPrice.toFixed(4)
                          : item.currentPrice >= 1000
                            ? item.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            : item.currentPrice.toFixed(2)
                      ) : (
                        <span style={{ color: '#4a3a00' }}>\u2014</span>
                      )}
                    </p>
                    <p className="text-[10px] font-semibold tabular-nums leading-tight mt-0.5" style={{ color: changeColor }}>
                      {item.change != null ? `${isUp ? '+' : ''}${item.change.toFixed(2)}%` : (
                        <span style={{ color: '#4a3a00' }}>\u2014</span>
                      )}
                    </p>
                  </div>


                </button>
              )
            })}
          </div>
        </div>
      </div>


    </>
  )
}

function sampleData(data, points) {
  if (!data || data.length <= points) return data || []
  const step = (data.length - 1) / (points - 1)
  const result = []
  for (let i = 0; i < points; i++) {
    const idx = Math.round(i * step)
    result.push(data[Math.min(idx, data.length - 1)])
  }
  return result
}

export default CustomTickerTape
