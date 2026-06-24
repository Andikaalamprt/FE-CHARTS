import { useEffect, useRef } from 'react'

const TradingViewTicker = ({ onSymbolSelect = null }) => {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    containerRef.current.innerHTML = ''

    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/tv.js'
    script.async = true

    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          symbols: [
            {
              proName: 'BITSTAMP:BTCUSD',
              title: 'Bitcoin'
            },
            {
              proName: 'BITSTAMP:ETHUSD',
              title: 'Ethereum'
            },
            {
              proName: 'BINANCE:BNBUSDT',
              title: 'Binance Coin'
            },
            {
              proName: 'BINANCE:SOLUSDT',
              title: 'Solana'
            },
            {
              proName: 'BINANCE:XRPUSDT',
              title: 'Ripple'
            },
            {
              proName: 'BINANCE:ADAUSDT',
              title: 'Cardano'
            },
            {
              proName: 'BINANCE:DOGEUSDT',
              title: 'Dogecoin'
            },
            {
              proName: 'FX_IDC:EURUSD',
              title: 'EUR/USD'
            }
          ],
          showSymbolLogo: true,
          isTransparent: false,
          displayMode: 'adaptive',
          locale: 'en',
          colorTheme: 'dark',
          container_id: 'tradingview-ticker'
        })

        // Add click handling untuk ticker items
        setTimeout(() => {
          const handleTickerClick = (e) => {
            const tickerItem = e.target.closest('a[href*="symbol"]') || 
                              e.target.closest('.tv-symbols-list-item') ||
                              e.target.closest('div[role="button"]')
            
            if (tickerItem && onSymbolSelect) {
              // Extract symbol dari element
              const symbolText = tickerItem.textContent
              if (symbolText) {
                const symbol = symbolText.split(' ')[0].replace(/[^a-zA-Z0-9:]/g, '')
                if (symbol) {
                  onSymbolSelect(symbol)
                }
              }
            }
          }

          const tickerContainer = document.querySelector('#tradingview-ticker')
          if (tickerContainer) {
            tickerContainer.addEventListener('click', handleTickerClick, true)
          }

          return () => {
            const tickerContainer = document.querySelector('#tradingview-ticker')
            if (tickerContainer) {
              tickerContainer.removeEventListener('click', handleTickerClick, true)
            }
          }
        }, 500)
      }
    }

    if (containerRef.current) {
      const div = document.createElement('div')
      div.id = 'tradingview-ticker'
      containerRef.current.appendChild(div)
      containerRef.current.appendChild(script)
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [onSymbolSelect])

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        minHeight: '80px',
        background: '#0d0b00',
        borderRadius: '12px',
        overflow: 'hidden'
      }}
    />
  )
}

export default TradingViewTicker
