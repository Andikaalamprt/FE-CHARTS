import { useEffect, useRef } from 'react'

/**
 * Component untuk menampilkan TradingView ticker-tape web component
 * dengan dark theme dan click handling yang bekerja dengan chart.
 *
 * Masalah: <tv-ticker-tape> render item sebagai <a> link ke TradingView.
 * Solusi: Intercept click dengan preventDefault + composedPath untuk
 * menembus Shadow DOM, extract symbol, lalu trigger onSymbolSelect.
 *
 * @param {Function} onSymbolSelect - Callback ketika ticker item diklik
 * @param {String} symbols - Comma-separated symbols (contoh: "FOREXCOM:SPXUSD,BITSTAMP:BTCUSD")
 */
export const TradingViewTickerTape = ({ onSymbolSelect, symbols }) => {
  const containerRef = useRef(null)

  // Load script widget sekali
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'module'
    script.src = 'https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  // Intercept clicks on the ticker to prevent TradingView navigation
  // and instead trigger our onSymbolSelect callback
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Build known symbol map dari props symbols
    // "BITSTAMP:BTCUSD" → { short: "BTCUSD", full: "BITSTAMP:BTCUSD" }
    const symbolList = (symbols || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .map(full => ({
        full,
        short: full.includes(':') ? full.split(':').pop() : full
      }))

    const handleClick = (e) => {
      // Cegah navigasi ke TradingView (capture phase = sebelum browser action)
      e.preventDefault()
      e.stopPropagation()

      // composedPath() menembus Shadow DOM untuk dapat element asli
      const path = e.composedPath?.() || []

      // Cari teks dari element yang diklik
      let clickedText = ''

      // Priority 1: Cari dari anchor/link elements di composedPath
      for (const el of path) {
        if (el.tagName === 'A' && el.textContent) {
          clickedText = el.textContent.trim()
          break
        }
      }

      // Priority 2: Fallback dari target event
      if (!clickedText) {
        clickedText = e.target?.textContent?.trim() || ''
      }

      if (!clickedText || !onSymbolSelect) return

      const upperText = clickedText.toUpperCase()

      // ===== METHOD 1: Match dari known symbols (PALING AKURAT) =====
      // Cocokkan teks yang diklik dengan daftar symbol yang kita tahu
      for (const { short } of symbolList) {
        // Coba cocokkan short symbol ("BTCUSD") 
        if (upperText.includes(short.toUpperCase())) {
          onSymbolSelect(short)
          return
        }
        // Coba cocokkan tanpa "USD" ("BTC" dari "BTCUSD")
        const shortNoUsd = short.replace(/USD|USDT|USDC$/i, '')
        if (shortNoUsd && shortNoUsd !== short && upperText.includes(shortNoUsd.toUpperCase())) {
          onSymbolSelect(short)
          return
        }
      }

      // ===== METHOD 2: Regex extraction (FALLBACK) =====
      // Contoh: "BTCUSD 42,345.50 +2.5%" → "BTCUSD"
      const match = clickedText.match(/([A-Z]{2,10}(?::[A-Z0-9]+)?)/)
      if (match) {
        let symbol = match[1]
        // Jika format EXCHANGE:SYMBOL seperti "BITSTAMP:BTCUSD", ambil yang setelah ":"
        if (symbol.includes(':')) {
          symbol = symbol.split(':').pop()
        }
        symbol = symbol.replace(/[^A-Z]/g, '')
        if (symbol && symbol.length >= 2) {
          onSymbolSelect(symbol)
          return
        }
      }

      // ===== METHOD 3: Coba match dari full symbol (dengan prefix exchange) =====
      for (const { full, short } of symbolList) {
        if (upperText.includes(full.toUpperCase())) {
          onSymbolSelect(short)
          return
        }
      }
    }

    // Pakai capture phase supaya event ditangkap SEBELUM browser navigasi
    container.addEventListener('click', handleClick, { capture: true })

    // Juga intercept mousedown sebagai backup (beberapa widget pake mousedown)
    const handleMouseDown = (e) => {
      // Hanya untuk link/clickable elements
      const path = e.composedPath?.() || []
      const hasLink = path.some(el => el.tagName === 'A')
      if (hasLink) {
        e.preventDefault()
      }
    }
    container.addEventListener('mousedown', handleMouseDown, { capture: true })

    return () => {
      container.removeEventListener('click', handleClick, { capture: true })
      container.removeEventListener('mousedown', handleMouseDown, { capture: true })
    }
  }, [onSymbolSelect, symbols])

  return (
    <>
      <style>{`
        /* Dark theme styling untuk tv-ticker-tape */
        tv-ticker-tape {
          --tv-color-platform-background: #0d0b00 !important;
          --tv-color-content-primary: #ffffff !important;
          --tv-color-content-secondary: #78650a !important;
          --tv-color-content-tertiary: #4a3a00 !important;
          --tv-color-border: #1e1600 !important;
        }

        /* Make ticker container dark */
        tv-ticker-tape {
          background: #0d0b00 !important;
          border-bottom: 1px solid #1e1600 !important;
          display: block !important;
        }

        /* Hover effect untuk ticker items */
        tv-ticker-tape div {
          cursor: pointer !important;
        }

        tv-ticker-tape div:hover {
          background: rgba(245, 158, 11, 0.1) !important;
        }

        tv-ticker-tape [data-symbol] {
          cursor: pointer !important;
          transition: background 0.2s ease !important;
        }

        tv-ticker-tape [data-symbol]:hover {
          background: rgba(245, 158, 11, 0.15) !important;
        }
      `}</style>

      <div
        ref={containerRef}
        style={{
          width: '100%',
          background: '#0d0b00',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid #1e1600',
          padding: '0'
        }}
      >
        <tv-ticker-tape symbols={symbols} />
      </div>
    </>
  )
}

export default TradingViewTickerTape
