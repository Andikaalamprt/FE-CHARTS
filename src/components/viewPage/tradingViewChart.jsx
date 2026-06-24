import { useEffect, useRef } from 'react'

const TradingViewChart = ({ symbol = 'BTCUSD' }) => {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Clear previous widget
    containerRef.current.innerHTML = ''

    // Load TradingView library
    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/tv.js'
    script.async = true

    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol: symbol,
          interval: '60',
          timezone: 'Asia/Jakarta',
          theme: 'dark',
          style: '1',
          locale: 'en',
          toolbar_bg: '#0d0b00',
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: true,
          details: true,
          hotlist: false,
          calendar: false,
          studies: [
            'STD;Bollinger Bands',
            'STD;MACD',
            'STD;RSI',
            'STD;EMA'
          ],
          container_id: 'tradingview-widget',
          backgroundColor: '#080600',
          gridColor: '#1a1400'
        })
      }
    }

    if (containerRef.current) {
      const div = document.createElement('div')
      div.id = 'tradingview-widget'
      div.style.height = '100%'
      div.style.width = '100%'
      containerRef.current.appendChild(div)
      containerRef.current.appendChild(script)
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [symbol])

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '700px',
        background: '#080600'
      }}
    />
  )
}

export default TradingViewChart
