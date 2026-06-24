import { useState, useCallback, useEffect, useRef } from 'react'
import TradingViewChart from '../../../components/viewPage/tradingViewChart'
import CustomTickerTape from '../../../components/viewPage/customTickerTape'

const Icon = ({ d, size = 20, className = '', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <path d={d} />
  </svg>
)

const icons = {
  search: 'M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z',
  chart: 'M18 20V10M12 20V4M6 20v-6',
  clock: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  trendUp: 'M23 6l-9.5 9.5-5-5L1 18',
  heart: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
  x: 'M18 6L6 18M6 6l12 12',
}

const POPULAR_SYMBOLS = [
  // Crypto
  { symbol: 'BTCUSD', label: 'Bitcoin', color: '#f7931a' },
  { symbol: 'ETHUSD', label: 'Ethereum', color: '#627eea' },
  { symbol: 'SOLUSDT', label: 'Solana', color: '#14f195' },
  { symbol: 'XRPUSDT', label: 'Ripple', color: '#cfd9e7' },
  { symbol: 'ADAUSDT', label: 'Cardano', color: '#0033ad' },
  { symbol: 'DOGEUSDT', label: 'Dogecoin', color: '#c2a633' },
  { symbol: 'LINKUSDT', label: 'Chainlink', color: '#2851A3' },
  // Forex
  { symbol: 'EUR/USD', label: 'Euro', color: '#4caf50' },
  { symbol: 'GBP/USD', label: 'Pound', color: '#2196f3' },
  // Indices
  { symbol: 'SPX', label: 'S&P 500', color: '#00bcd4' },
  { symbol: 'NDX', label: 'NASDAQ', color: '#7c4dff' },
  { symbol: 'DJI', label: 'Dow Jones', color: '#ff6d00' },
  // Commodity
  { symbol: 'XAU/USD', label: 'Gold', color: '#ffd740' },
]

function ChartPage() {
  const [selectedSymbol, setSelectedSymbol] = useState('BTCUSD')
  const [searchInput, setSearchInput] = useState('')
  const [favorites, setFavorites] = useState([])
  const chartSectionRef = useRef(null)

  // Auto-scroll ke chart ketika symbol berubah
  useEffect(() => {
    if (selectedSymbol && chartSectionRef.current) {
      setTimeout(() => {
        chartSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }, 100)
    }
  }, [selectedSymbol])

  const handleSymbolSelect = useCallback((symbol) => {
    const formattedSymbol = symbol.toUpperCase().replace(/[^A-Z0-9]/g, '')
    setSelectedSymbol(formattedSymbol)
    setSearchInput('')
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      const symbol = searchInput.toUpperCase().replace('/', '')
      handleSymbolSelect(symbol)
    }
  }

  const toggleFavorite = (symbol) => {
    setFavorites(prev =>
      prev.includes(symbol)
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    )
  }

  const isFavorite = favorites.includes(selectedSymbol)

  return (
    <main
      className="min-h-screen p-8"
      style={{ background: '#080600' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { font-family: 'Inter', sans-serif; }

        .chart-container::-webkit-scrollbar { width: 6px; }
        .chart-container::-webkit-scrollbar-track { background: transparent; }
        .chart-container::-webkit-scrollbar-thumb { background: #2a2010; border-radius: 3px; }
        .chart-container::-webkit-scrollbar-thumb:hover { background: #f59e0b; }

        .card-container {
          background: #0d0b00;
          border: 1px solid #1e1600;
          border-radius: 16px;
          padding: 24px;
          transition: border-color 0.2s ease;
        }
        .card-container:hover {
          border-color: #2a2010;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #1a1400;
        }

        .symbol-card {
          transition: all 0.3s ease;
          cursor: pointer;
          border: 2px solid transparent;
          padding: 16px 20px;
          border-radius: 14px;
          background: #080600;
        }
        .symbol-card:hover {
          border-color: #f59e0b;
          box-shadow: 0 8px 24px #f59e0b20;
          transform: translateY(-4px);
        }
        .symbol-card.active {
          border-color: #f59e0b;
          background: linear-gradient(135deg, #f59e0b15, #f59e0b08);
          box-shadow: 0 8px 24px #f59e0b30;
        }

        .section-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .tf-badge {
          padding: 8px 16px;
          font-size: 11px;
          font-weight: 700;
          border-radius: 10px;
          background: #f59e0b12;
          color: #f59e0b;
          transition: all 0.2s ease;
          cursor: default;
        }
        .tf-badge:hover {
          background: #f59e0b20;
          transform: translateY(-1px);
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in {
          animation: fadeInUp 0.4s ease forwards;
        }

      `}</style      >

      <div className="max-w-7xl mx-auto" style={{ padding: '0 4px' }}>
        {/* Header */}
        <div className="mb-10 fade-in">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#f59e0b15' }}>
              <Icon d={icons.chart} size={22} style={{ color: '#f59e0b' }} />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight">Market Charts</h1>
              <p className="text-sm mt-1" style={{ color: '#78650a' }}>
                Real-time charts for crypto, forex, indices, and commodities
              </p>
            </div>
          </div>
        </div>

        {/* Ticker Tape Section */}
        <div className="mb-8 fade-in" style={{ animationDelay: '0.05s' }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="section-chip" style={{ background: '#f59e0b15', color: '#f59e0b' }}>
              Live Market
            </span>
          </div>
          <CustomTickerTape onSymbolSelect={handleSymbolSelect} />
        </div>

        {/* Search & Popular Symbols — dalam satu container */}
        <div className="mb-8 fade-in card-container" style={{ animationDelay: '0.1s' }}>
          <div className="card-header">
            <Icon d={icons.search} size={18} style={{ color: '#f59e0b' }} />
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Search </h3>
          </div>

          {/* Search */}
          <div className="flex gap-4 items-center flex-wrap mb-6">
            <form onSubmit={handleSearch} className="flex-1 min-w-[280px] relative">
              <input
                type="text"
                placeholder="Cari (e.g., BTCUSD, EURUSD, AAPL)"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full px-5 py-3.5 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all font-medium"
                style={{
                  background: '#080600',
                  border: '2px solid #1e1600',
                  paddingRight: '50px'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#f59e0b'
                  e.target.style.boxShadow = '0 0 20px #f59e0b25'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#1e1600'
                  e.target.style.boxShadow = 'none'
                }}
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-lg transition-all hover:bg-white/10"
                style={{ color: '#f59e0b' }}
              >
                <Icon d={icons.search} size={18} />
              </button>
            </form>

            <button
              onClick={() => toggleFavorite(selectedSymbol)}
              className="h-[48px] px-4 rounded-xl flex items-center gap-2 transition-all border-2"
              style={{
                background: isFavorite ? '#f59e0b08' : '#080600',
                borderColor: isFavorite ? '#f59e0b' : '#1e1600',
                color: isFavorite ? '#f59e0b' : '#4a3a00'
              }}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Icon d={icons.heart} size={18} />
              <span className="text-xs font-semibold hidden sm:inline">
                {isFavorite ? 'Favorited' : 'Favorite'}
              </span>
            </button>
          </div>

          {/* Popular Symbols */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#4a3a00' }}>
              Popular 
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {POPULAR_SYMBOLS.map(({ symbol, label, color }) => (
                <button
                  key={symbol}
                  onClick={() => handleSymbolSelect(symbol)}
                  className={`symbol-card text-left ${selectedSymbol === symbol ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ background: color }}
                    />
                    <span className="text-xs font-bold text-white">{symbol}</span>
                  </div>
                  <p className="text-[10px]" style={{ color: '#4a3a00' }}>
                    {label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Favorites */}
        {favorites.length > 0 && (
          <div className="mb-8 fade-in card-container" style={{ animationDelay: '0.15s' }}>
            <div className="card-header">
              <Icon d={icons.heart} size={16} style={{ color: '#ef4444' }} />
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">
                Favorites ({favorites.length})
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {favorites.map(symbol => {
                const item = POPULAR_SYMBOLS.find(s => s.symbol === symbol)
                return (
                  <button
                    key={symbol}
                    onClick={() => handleSymbolSelect(symbol)}
                    className={`symbol-card text-left relative ${selectedSymbol === symbol ? 'active' : ''}`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(symbol)
                      }}
                      className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded opacity-0 hover:opacity-100 transition-opacity"
                      style={{ background: '#ef444430', color: '#ef4444' }}
                    >
                      <Icon d={icons.x} size={14} />
                    </button>
                    <div
                      className="w-3 h-3 rounded-full mb-3"
                      style={{ background: item?.color || '#f59e0b' }}
                    />
                    <p className="text-sm font-bold text-white pr-6">{symbol}</p>
                    <p className="text-xs mt-2" style={{ color: '#4a3a00' }}>
                      {item?.label || 'Custom'}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Chart Section */}
        <div
          ref={chartSectionRef}
          className="mb-8 fade-in rounded-2xl overflow-hidden"
          style={{
            border: '1px solid #1e1600',
            background: '#0d0b00',
            animationDelay: '0.2s'
          }}
        >
          {/* Chart Header */}
          <div className="px-8 py-5 flex items-center justify-between" style={{ borderBottom: '1px solid #1a1400', background: 'linear-gradient(180deg, #0f0d00 0%, #0d0b00 100%)' }}>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
                <h2 className="text-2xl font-bold text-white tracking-tight">{selectedSymbol}</h2>
              </div>
              <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: '#f59e0b12', color: '#78650a' }}>
                Real-time
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg text-xs font-bold tracking-wider" style={{ background: '#22c55e15', color: '#22c55e' }}>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
                  LIVE
                </span>
              </div>
            </div>
          </div>

          {/* Chart Body */}
          <div style={{ minHeight: '700px', height: '700px' }}>
            <TradingViewChart symbol={selectedSymbol} />
          </div>
        </div>

        {/* Chart Tips */}
        <div className="mb-10 fade-in card-container" style={{ padding: '28px', animationDelay: '0.25s' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#f59e0b12' }}>
              <Icon d={icons.trendUp} size={20} style={{ color: '#f59e0b' }} />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Chart Tips</h3>
              <p className="text-[10px] mt-0.5" style={{ color: '#4a3a00' }}>Pro tips for better analysis</p>
            </div>
          </div>
          <ul className="space-y-3.5">
            {[
              { icon: '\uD83D\uDC46', text: 'Klik ticker symbols untuk langsung ganti chart' },
              { icon: '\uD83D\uDEE0\uFE0F', text: 'Gunakan toolbar untuk menambah indikator teknis' },
              { icon: '\u26F6\uFE0F', text: 'Klik fullscreen untuk tampilan chart maksimal' },
              { icon: '\uD83D\uDD0D', text: 'Scroll untuk zoom in/out pada timeframe' },
              { icon: '\u270F\uFE0F', text: 'Gunakan drawing tools untuk analisa teknikal' },
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#78650a' }}>
                <span className="text-base flex-shrink-0">{tip.icon}</span>
                <span>{tip.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center pb-4 fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-center gap-4 text-xs" style={{ color: '#4a3a00' }}>
            <span>Chart Corex</span>
            <span className="w-1 h-1 rounded-full" style={{ background: '#2a2010' }} />
            <span>Powered by TradingView</span>
            <span className="w-1 h-1 rounded-full" style={{ background: '#2a2010' }} />
            <span>2026</span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ChartPage
