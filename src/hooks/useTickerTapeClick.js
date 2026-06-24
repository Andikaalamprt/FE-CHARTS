import { useEffect } from 'react'

/**
 * Custom hook untuk menangani click event dari TradingView ticker-tape web component
 * 
 * @param {Function} onSymbolSelect - Callback ketika ticker item diklik
 * @param {Array} tickerSymbols - Array of { proName, short } untuk mapping
 * 
 * Cara penggunaan:
 * useTickerTapeClick(handleSymbolSelect, TICKER_SYMBOLS)
 */
export const useTickerTapeClick = (onSymbolSelect, tickerSymbols = []) => {
  useEffect(() => {
    // Tunggu widget selesai load (delay 2 detik)
    const loadTimer = setTimeout(() => {
      const tickerContainer = document.querySelector('tv-ticker-tape')
      
      if (!tickerContainer) return

      const SYMBOL_MAP = {
        'SPXUSD': 'SPXUSD',
        'NSXUSD': 'NSXUSD',
        'DJI': 'DJI',
        'EURUSD': 'EURUSD',
        'BTCUSD': 'BTCUSD',
        'ETHUSD': 'ETHUSD',
        'GOLD': 'GOLD',
      }

      let clickListener = null

      const handleClick = (e) => {
        // Cari element yang diklik
        const target = e.target
        
        // Coba beberapa cara untuk extract symbol dari DOM
        let symbolText = null
        
        // Method 1: Check direct textContent
        if (target.textContent) {
          symbolText = target.textContent.trim()
        }
        
        // Method 2: Check parent elements
        if (!symbolText) {
          let current = target
          for (let i = 0; i < 5; i++) {
            if (current && current.textContent) {
              symbolText = current.textContent.trim()
              break
            }
            current = current.parentElement
          }
        }

        // Extract symbol dari text (ambil kata pertama yang match)
        if (symbolText) {
          const words = symbolText.split(/[\s,•]+/)
          for (const word of words) {
            const cleanWord = word.replace(/[^A-Z0-9]/g, '').toUpperCase()
            if (cleanWord && SYMBOL_MAP[cleanWord]) {
              const mappedSymbol = SYMBOL_MAP[cleanWord]
              console.log(`Ticker clicked: ${cleanWord} -> ${mappedSymbol}`)
              if (onSymbolSelect) {
                onSymbolSelect(mappedSymbol)
              }
              return
            }
          }
        }
      }

      // Tambah event listener dengan capture phase untuk catch semua clicks
      clickListener = handleClick
      tickerContainer.addEventListener('click', clickListener, true)

      // Cleanup function
      return () => {
        if (tickerContainer && clickListener) {
          tickerContainer.removeEventListener('click', clickListener, true)
        }
      }
    }, 2000)

    return () => {
      clearTimeout(loadTimer)
    }
  }, [onSymbolSelect])
}
