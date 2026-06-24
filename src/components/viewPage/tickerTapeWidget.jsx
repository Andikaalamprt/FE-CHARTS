import { useEffect, useRef, useCallback } from 'react'

/**
 * TradingView Ticker Tape Widget dengan click handling
 * Ketika user klik ticker item, callback onSymbolSelect dipanggil
 */
const TickerTapeWidget = ({ 
  symbols = "FOREXCOM:SPXUSD,FOREXCOM:NSXUSD,FOREXCOM:DJI,FX:EURUSD,BITSTAMP:BTCUSD,BITSTAMP:ETHUSD,CMCMARKETS:GOLD",
  onSymbolSelect = null 
}) => {
  const containerRef = useRef(null)
  const scriptLoadedRef = useRef(false)

  // Load TradingView ticker widget script
  useEffect(() => {
    if (scriptLoadedRef.current) return

    const script = document.createElement('script')
    script.type = 'module'
    script.src = 'https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js'
    script.async = true

    const handleScriptLoad = () => {
      scriptLoadedRef.current = true
      
      // Setup click handling setelah widget loaded
      setTimeout(() => {
        setupTickerClickHandler()
      }, 800)
    }

    script.onload = handleScriptLoad
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  // Setup click handler untuk ticker items
  const setupTickerClickHandler = useCallback(() => {
    const tickerElement = containerRef.current?.querySelector('tv-ticker-tape')
    
    if (!tickerElement) return

    const handleClickEvent = (e) => {
      const clickedElement = e.target
      
      // Cari parent element yang berisi symbol info
      let symbolElement = clickedElement.closest('[class*="item"]')
      
      if (!symbolElement) {
        symbolElement = clickedElement.closest('a')
      }
      
      if (!symbolElement) {
        symbolElement = clickedElement.closest('[role="button"]')
      }

      // Jika tidak ketemu, cari upwards
      if (!symbolElement && clickedElement.parentElement) {
        let parent = clickedElement.parentElement
        for (let i = 0; i < 5; i++) {
          if (!parent) break
          
          const text = parent.textContent
          // Cari pattern SYMBOL atau SYMBOL:SYMBOL
          const match = text.match(/([A-Z]{1,7}(?::[A-Z0-9]+)?)\s*[+\-]?[\d.%]*/)
          
          if (match) {
            const symbol = match[1]
            if (onSymbolSelect) {
              const cleanSymbol = symbol.split(':').pop() // Ambil bagian setelah :
              onSymbolSelect(cleanSymbol)
            }
            return
          }
          
          parent = parent.parentElement
        }
      }

      // Jika ketemu element, extract symbol dari text content
      if (symbolElement) {
        const text = symbolElement.textContent
        // Pattern untuk extract symbol: "SYMBOL +2.5%" atau "SYMBOL:NAME +2.5%"
        const match = text.match(/([A-Z]{1,7}(?::[A-Z0-9]+)?)\s*[+\-]?[\d.%]*/)
        
        if (match && onSymbolSelect) {
          let symbol = match[1]
          // Jika format EXCHANGE:SYMBOL, ambil SYMBOL saja
          if (symbol.includes(':')) {
            symbol = symbol.split(':')[1]
          }
          onSymbolSelect(symbol)
        }
      }
    }

    // Add click listener dengan event delegation
    tickerElement.addEventListener('click', handleClickEvent, true)

    // Cleanup
    return () => {
      tickerElement.removeEventListener('click', handleClickEvent, true)
    }
  }, [onSymbolSelect])

  // Re-setup handler saat onSymbolSelect berubah
  useEffect(() => {
    if (scriptLoadedRef.current) {
      setupTickerClickHandler()
    }
  }, [onSymbolSelect, setupTickerClickHandler])

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        minHeight: '80px',
        background: '#0d0b00',
        borderRadius: '12px',
        overflow: 'hidden',
        padding: '0'
      }}
    >
      <tv-ticker-tape 
        symbols={symbols}
        style={{
          width: '100%'
        }}
      />
    </div>
  )
}

export default TickerTapeWidget
