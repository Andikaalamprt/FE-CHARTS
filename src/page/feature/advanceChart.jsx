import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const Icon = ({ d, size = 18 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
        strokeWidth={1.5} stroke="currentColor" width={size} height={size}>
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
)
const PATHS = {
    indicator: "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z",
    timeframe: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
    pattern: "M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941",
    ai: "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z",
    overlay: "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M12 6.75v6m3-3H9",
    precision: "M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59",
    arrow: "M17 8l4 4m0 0l-4 4m4-4H3",
    check: "M4.5 12.75l6 6 9-13.5",
}

function CandlestickChart() {
    const svgRef = useRef(null)
    const tooltipRef = useRef(null)
    const scanRef = useRef(null)
    const [tooltip, setTooltip] = useState(null)
    const candlesRef = useRef([])
    const wicksRef = useRef([])
    const volumeRef = useRef([])
    const maRef = useRef(null)
    const bbUpperRef = useRef(null)
    const bbLowerRef = useRef(null)
    const annotationRefs = useRef([])

    const rawCandles = [
        { o: 62100, h: 63400, l: 61800, c: 63100, v: 0.55 },
        { o: 63100, h: 63900, l: 62700, c: 62900, v: 0.42 },
        { o: 62900, h: 63200, l: 61500, c: 61700, v: 0.68 },
        { o: 61700, h: 62100, l: 60800, c: 61200, v: 0.75 },
        { o: 61200, h: 61800, l: 60400, c: 61600, v: 0.60 },
        { o: 61600, h: 63500, l: 61400, c: 63300, v: 0.88 },
        { o: 63300, h: 64800, l: 63100, c: 64500, v: 0.95 },
        { o: 64500, h: 65200, l: 64100, c: 64800, v: 0.72 },
        { o: 64800, h: 65600, l: 64300, c: 65100, v: 0.63 },
        { o: 65100, h: 66000, l: 64700, c: 65700, v: 0.80 },
        { o: 65700, h: 66400, l: 65200, c: 65900, v: 0.58 },
        { o: 65900, h: 66800, l: 65500, c: 66500, v: 0.70 },
        { o: 66500, h: 67200, l: 65800, c: 66100, v: 0.65 },
        { o: 66100, h: 66500, l: 64900, c: 65200, v: 0.82 },
        { o: 65200, h: 65600, l: 64400, c: 65500, v: 0.55 },
        { o: 65500, h: 67000, l: 65300, c: 66800, v: 0.90 },
        { o: 66800, h: 68000, l: 66500, c: 67700, v: 1.00 },
        { o: 67700, h: 68500, l: 67200, c: 68100, v: 0.85 },
        { o: 68100, h: 69000, l: 67700, c: 68700, v: 0.78 },
        { o: 68700, h: 69500, l: 68200, c: 69200, v: 0.92 },
    ]

    const W = 700, H = 220, PAD_L = 48, PAD_R = 10, PAD_T = 12, PAD_B = 8
    const chartW = W - PAD_L - PAD_R
    const chartH = H - PAD_T - PAD_B

    const allPrices = rawCandles.flatMap(c => [c.h, c.l])
    const minP = Math.min(...allPrices) - 200
    const maxP = Math.max(...allPrices) + 200
    const pRange = maxP - minP

    const toY = p => PAD_T + chartH - ((p - minP) / pRange) * chartH
    const candleW = (chartW / rawCandles.length) * 0.55
    const candleX = i => PAD_L + (i + 0.5) * (chartW / rawCandles.length)

    const ma = rawCandles.map((_, i) => {
        const slice = rawCandles.slice(Math.max(0, i - 4), i + 1)
        return slice.reduce((s, c) => s + c.c, 0) / slice.length
    })
    const maPoints = ma.map((p, i) => `${candleX(i)},${toY(p)}`).join(" ")
    const bbUpper = ma.map((m, i) => {
        const slice = rawCandles.slice(Math.max(0, i - 4), i + 1)
        const std = Math.sqrt(slice.reduce((s, c) => s + Math.pow(c.c - m, 2), 0) / slice.length)
        return m + std * 1.5
    })
    const bbLower = ma.map((m, i) => {
        const slice = rawCandles.slice(Math.max(0, i - 4), i + 1)
        const std = Math.sqrt(slice.reduce((s, c) => s + Math.pow(c.c - m, 2), 0) / slice.length)
        return m - std * 1.5
    })
    const bbUpperPts = bbUpper.map((p, i) => `${candleX(i)},${toY(p)}`).join(" ")
    const bbLowerPts = bbLower.map((p, i) => `${candleX(i)},${toY(p)}`).join(" ")
    const priceLabels = [minP + 200, minP + pRange * 0.33, minP + pRange * 0.66, maxP - 200]

    const annotations = [
        { i: 5, label: "Breakout", color: "#10b981", side: "top" },
        { i: 12, label: "RSI Div.", color: "#f59e0b", side: "bottom" },
        { i: 16, label: "Bull Flag", color: "#10b981", side: "top" },
    ]

    useEffect(() => {
        candlesRef.current.forEach((el, i) => {
            if (!el) return
            gsap.fromTo(el,
                { scaleY: 0, transformOrigin: "bottom" },
                { scaleY: 1, duration: 0.5, delay: i * 0.04, ease: "back.out(1.2)" }
            )
        })
        wicksRef.current.forEach((el, i) => {
            if (!el) return
            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, delay: i * 0.04 + 0.3 })
        })
        volumeRef.current.forEach((el, i) => {
            if (!el) return
            gsap.fromTo(el, { scaleY: 0, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.4, delay: i * 0.04 + 0.1, ease: "power2.out" })
        })
        if (maRef.current) gsap.fromTo(maRef.current, { strokeDashoffset: 2000, strokeDasharray: 2000 }, { strokeDashoffset: 0, duration: 1.5, delay: 0.8, ease: "power2.out" })
        if (bbUpperRef.current) gsap.fromTo(bbUpperRef.current, { strokeDashoffset: 2000, strokeDasharray: 2000 }, { strokeDashoffset: 0, duration: 1.8, delay: 1.0, ease: "power2.out" })
        if (bbLowerRef.current) gsap.fromTo(bbLowerRef.current, { strokeDashoffset: 2000, strokeDasharray: 2000 }, { strokeDashoffset: 0, duration: 1.8, delay: 1.0, ease: "power2.out" })
        annotationRefs.current.forEach((el, i) => {
            if (!el) return
            gsap.fromTo(el, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.4, delay: 1.6 + i * 0.15, ease: "back.out(1.5)" })
        })
        if (scanRef.current) {
            gsap.to(scanRef.current, { x: chartW, duration: 3, repeat: -1, ease: "none", delay: 0.5 })
        }
    }, [])

    return (
        <div className="relative w-full overflow-hidden rounded-xl" style={{ background: "rgba(6,5,1,.95)", border: "1px solid rgba(234,179,8,.15)" }}>
            <div className="flex items-center gap-3 px-4 py-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <span className="text-xs font-bold" style={{ color: "#fde68a", fontFamily: "Inter,sans-serif" }}>BTC/USDT</span>
                <span className="text-xs font-semibold" style={{ color: "#10b981" }}>$69,200</span>
                <span className="text-xs" style={{ color: "#10b981" }}>+2.4%</span>
                <div className="flex-1" />
                {["1m", "5m", "15m", "1h", "4h", "1D", "1W"].map((tf, i) => (
                    <button key={tf} className="text-xs px-2 py-0.5 rounded" style={{ color: i === 5 ? "#fde68a" : "rgba(100,116,139,.8)", background: i === 5 ? "rgba(234,179,8,.12)" : "transparent", fontFamily: "Inter,sans-serif", border: "none", cursor: "pointer" }}>
                        {tf}
                    </button>
                ))}
                <div className="w-px h-3 mx-1" style={{ background: "rgba(255,255,255,.1)" }} />
                {["MA", "BB", "RSI", "MACD"].map((ind, i) => (
                    <button key={ind} className="text-xs px-2 py-0.5 rounded" style={{ color: i < 2 ? "#fde68a" : "rgba(100,116,139,.6)", background: i < 2 ? "rgba(234,179,8,.08)" : "transparent", fontFamily: "Inter,sans-serif", border: i < 2 ? "1px solid rgba(234,179,8,.2)" : "none", cursor: "pointer" }}>
                        {ind}
                    </button>
                ))}
            </div>

            <div className="relative" style={{ overflow: "hidden" }}>
                <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
                    {priceLabels.map((p, i) => (
                        <g key={i}>
                            <line x1={PAD_L} x2={W - PAD_R} y1={toY(p)} y2={toY(p)} stroke="rgba(255,255,255,.04)" strokeWidth="1" />
                            <text x={PAD_L - 4} y={toY(p) + 3.5} fontSize="8" fill="rgba(100,116,139,.7)" textAnchor="end" fontFamily="Inter,sans-serif">{(p / 1000).toFixed(0)}k</text>
                        </g>
                    ))}

                    <polygon
                        points={[
                            ...bbUpper.map((p, i) => `${candleX(i)},${toY(p)}`),
                            ...[...bbLower].reverse().map((p, i) => `${candleX(rawCandles.length - 1 - i)},${toY(p)}`)
                        ].join(" ")}
                        fill="rgba(234,179,8,.04)" stroke="none"
                    />

                    <polyline ref={bbUpperRef} points={bbUpperPts} fill="none" stroke="rgba(234,179,8,.3)" strokeWidth="0.8" strokeDasharray="3 4" />
                    <polyline ref={bbLowerRef} points={bbLowerPts} fill="none" stroke="rgba(234,179,8,.3)" strokeWidth="0.8" strokeDasharray="3 4" />
                    <polyline ref={maRef} points={maPoints} fill="none" stroke="#f59e0b" strokeWidth="1.2" />

                    {rawCandles.map((c, i) => {
                        const bull = c.c >= c.o
                        const x = candleX(i)
                        const bodyTop = toY(Math.max(c.o, c.c))
                        const bodyBot = toY(Math.min(c.o, c.c))
                        const bodyH = Math.max(bodyBot - bodyTop, 1.5)
                        return (
                            <g key={i}>
                                <line ref={el => wicksRef.current[i] = el}
                                    x1={x} x2={x} y1={toY(c.h)} y2={toY(c.l)}
                                    stroke={bull ? "#10b981" : "#f43f5e"} strokeWidth="1" />
                                <rect ref={el => candlesRef.current[i] = el}
                                    x={x - candleW / 2} y={bodyTop} width={candleW} height={bodyH}
                                    fill={bull ? "rgba(16,185,129,.7)" : "rgba(244,63,94,.7)"}
                                    stroke={bull ? "#10b981" : "#f43f5e"} strokeWidth="0.5" rx="0.5" />
                            </g>
                        )
                    })}

                    {annotations.map((a, i) => {
                        const x = candleX(a.i)
                        const c = rawCandles[a.i]
                        const y = a.side === "top" ? toY(c.h) - 18 : toY(c.l) + 8
                        return (
                            <g key={i} ref={el => annotationRefs.current[i] = el}>
                                <rect x={x - 22} y={y - 8} width={44} height={14} rx="3"
                                    fill={a.color === "#10b981" ? "rgba(16,185,129,.15)" : "rgba(245,158,11,.15)"}
                                    stroke={a.color} strokeWidth="0.6" />
                                <text x={x} y={y + 2.5} fontSize="7" fill={a.color} textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="600">
                                    {a.label}
                                </text>
                                <line x1={x} x2={x}
                                    y1={a.side === "top" ? y + 6 : y - 8}
                                    y2={a.side === "top" ? toY(c.h) : toY(c.l)}
                                    stroke={a.color} strokeWidth="0.6" strokeDasharray="2 2" />
                            </g>
                        )
                    })}

                    <line ref={scanRef} x1={PAD_L} x2={PAD_L} y1={PAD_T} y2={H - PAD_B}
                        stroke="rgba(234,179,8,.15)" strokeWidth="1" />

                    <line x1={PAD_L} x2={W - PAD_R} y1={toY(69200)} y2={toY(69200)}
                        stroke="rgba(234,179,8,.4)" strokeWidth="0.8" strokeDasharray="4 3" />
                    <rect x={W - PAD_R} y={toY(69200) - 7} width={0} height={14} rx="2" fill="#eab308" />
                </svg>

                <svg viewBox={`0 0 ${W} 40`} width="100%" style={{ display: "block", marginTop: -2 }}>
                    {rawCandles.map((c, i) => {
                        const bull = c.c >= c.o
                        const x = candleX(i)
                        const barH = c.v * 28
                        return (
                            <rect key={i} ref={el => volumeRef.current[i] = el}
                                x={x - candleW / 2} y={38 - barH} width={candleW} height={barH}
                                fill={bull ? "rgba(16,185,129,.25)" : "rgba(244,63,94,.2)"} rx="1" />
                        )
                    })}
                    <text x={PAD_L - 4} y={22} fontSize="7" fill="rgba(100,116,139,.5)" textAnchor="end" fontFamily="Inter,sans-serif">Vol</text>
                </svg>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
                <svg viewBox={`0 0 ${W} 45`} width="100%" style={{ display: "block" }}>
                    <text x={PAD_L - 4} y={22} fontSize="7" fill="rgba(100,116,139,.5)" textAnchor="end" fontFamily="Inter,sans-serif">RSI</text>
                    <line x1={PAD_L} x2={W - PAD_R} y1={10} y2={10} stroke="rgba(244,63,94,.2)" strokeWidth="0.6" strokeDasharray="3 3" />
                    <line x1={PAD_L} x2={W - PAD_R} y1={35} y2={35} stroke="rgba(16,185,129,.2)" strokeWidth="0.6" strokeDasharray="3 3" />
                    <polyline
                        points={rawCandles.map((c, i) => {
                            const rsi = 40 + Math.sin(i * 0.7) * 22 + (c.c > c.o ? 8 : -6)
                            const y = 38 - (Math.min(Math.max(rsi, 20), 80) / 100) * 38
                            return `${candleX(i)},${y}`
                        }).join(" ")}
                        fill="none" stroke="#8b5cf6" strokeWidth="1.2"
                    />
                    <text x={W - PAD_R} y={12} fontSize="7" fill="rgba(244,63,94,.6)" textAnchor="end" fontFamily="Inter,sans-serif">70</text>
                    <text x={W - PAD_R} y={37} fontSize="7" fill="rgba(16,185,129,.6)" textAnchor="end" fontFamily="Inter,sans-serif">30</text>
                </svg>
            </div>
        </div>
    )
}

function IndicatorPill({ name, value, color }) {
    const c = { green: "#10b981", red: "#f43f5e", amber: "#f59e0b", purple: "#8b5cf6", blue: "#3b82f6" }[color] || "#eab308"
    return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
            style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", fontFamily: "Inter,sans-serif" }}>
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c }} />
            <span style={{ color: "rgba(148,163,184,.8)" }}>{name}</span>
            <span className="font-semibold ml-auto pl-2" style={{ color: c }}>{value}</span>
        </div>
    )
}

function FeatureCard({ iconPath, title, desc, pills, accent, cardRef }) {
    return (
        <div ref={cardRef} className="relative flex flex-col gap-5 rounded-2xl p-6 overflow-hidden"
            style={{
                background: "rgba(8,6,1,.9)",
                border: "1px solid rgba(255,255,255,.07)",
                opacity: 0,
                transform: "translateY(40px)",
                fontFamily: "Inter,sans-serif",
            }}>
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${accent}40,transparent)` }} />
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${accent}15`, border: `1px solid ${accent}30`, color: accent }}>
                    <Icon d={iconPath} size={19} />
                </div>
                <div>
                    <h3 className="font-semibold mb-1.5" style={{ fontSize: 15, color: "#f1f5f9", letterSpacing: "-0.01em" }}>{title}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(148,163,184,.8)" }}>{desc}</p>
                </div>
            </div>
            {pills && (
                <div className="flex flex-wrap gap-2">
                    {pills.map((p, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-lg"
                            style={{ background: `${accent}10`, border: `1px solid ${accent}25`, color: accent }}>
                            {p}
                        </span>
                    ))}
                </div>
            )}
        </div>
    )
}

function MultiTimeframePanel({ panelRef }) {
    const tfs = [
        { label: "1D", trend: "+1.8%", bull: true },
        { label: "4H", trend: "+0.6%", bull: true },
        { label: "1H", trend: "-0.2%", bull: false },
        { label: "15m", trend: "+0.4%", bull: true },
    ]
    return (
        <div ref={panelRef} className="rounded-2xl overflow-hidden" style={{ background: "rgba(8,6,1,.9)", border: "1px solid rgba(234,179,8,.15)", opacity: 0 }}>
            <div className="px-5 py-3 flex items-center gap-3" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#eab308" }} />
                <span className="text-xs font-semibold" style={{ color: "#fde68a", fontFamily: "Inter,sans-serif" }}>Multi-Timeframe Analysis</span>
                <span className="ml-auto text-xs" style={{ color: "rgba(100,116,139,.7)", fontFamily: "Inter,sans-serif" }}>BTC/USDT</span>
            </div>
            <div className="p-5 grid grid-cols-2 gap-3">
                {tfs.map((tf, i) => (
                    <div key={i} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)" }}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold" style={{ color: "rgba(148,163,184,.7)", fontFamily: "Inter,sans-serif" }}>{tf.label}</span>
                            <span className="text-xs font-semibold" style={{ color: tf.bull ? "#10b981" : "#f43f5e", fontFamily: "Inter,sans-serif" }}>{tf.trend}</span>
                        </div>
                        <svg viewBox="0 0 80 28" width="100%" height="28">
                            <polyline
                                points={Array.from({ length: 12 }, (_, j) => {
                                    const seed = i * 13 + j * 7
                                    const y = 14 + Math.sin(j * 0.8 + seed) * 8 + (tf.bull ? -j * 0.4 : j * 0.3)
                                    return `${j * 7.3},${Math.min(Math.max(y, 2), 26)}`
                                }).join(" ")}
                                fill="none"
                                stroke={tf.bull ? "#10b981" : "#f43f5e"}
                                strokeWidth="1.2"
                            />
                            <polyline
                                points={[
                                    ...Array.from({ length: 12 }, (_, j) => {
                                        const seed = i * 13 + j * 7
                                        const y = 14 + Math.sin(j * 0.8 + seed) * 8 + (tf.bull ? -j * 0.4 : j * 0.3)
                                        return `${j * 7.3},${Math.min(Math.max(y, 2), 26)}`
                                    }),
                                    "80.3,28", "0,28"
                                ].join(" ")}
                                fill={tf.bull ? "rgba(16,185,129,.08)" : "rgba(244,63,94,.08)"}
                                stroke="none"
                            />
                        </svg>
                        <div className="flex items-center justify-between mt-1.5">
                            <span className="text-xs" style={{ color: "rgba(100,116,139,.5)", fontFamily: "Inter,sans-serif" }}>Trend</span>
                            <span className="text-xs font-medium" style={{ color: tf.bull ? "#10b981" : "#f43f5e", fontFamily: "Inter,sans-serif" }}>{tf.bull ? "Bullish" : "Bearish"}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mx-5 mb-5 rounded-xl p-3" style={{ background: "rgba(234,179,8,.06)", border: "1px solid rgba(234,179,8,.2)" }}>
                <div className="flex items-center gap-2 mb-1">
                    <Icon d={PATHS.ai} size={13} />
                    <span className="text-xs font-semibold" style={{ color: "#fde68a", fontFamily: "Inter,sans-serif" }}>AI Consensus: Bullish</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.08)" }}>
                        <div className="h-full rounded-full" style={{ width: "75%", background: "linear-gradient(90deg,#10b981,#eab308)" }} />
                    </div>
                    <span className="text-xs font-bold" style={{ color: "#fde68a", fontFamily: "Inter,sans-serif" }}>75%</span>
                </div>
            </div>
        </div>
    )
}

function PatternCard({ patternRef }) {
    const patterns = [
        { name: "Bull Flag", status: "Confirmed", conf: 91, color: "#10b981" },
        { name: "RSI Divergence", status: "Forming", conf: 74, color: "#f59e0b" },
        { name: "Head & Shoulders", status: "Invalidated", conf: 12, color: "#f43f5e" },
        { name: "Ascending Triangle", status: "Watching", conf: 58, color: "#3b82f6" },
    ]
    return (
        <div ref={patternRef} className="rounded-2xl overflow-hidden" style={{ background: "rgba(8,6,1,.9)", border: "1px solid rgba(234,179,8,.15)", opacity: 0 }}>
            <div className="px-5 py-3 flex items-center gap-3" style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#8b5cf6" }} />
                <span className="text-xs font-semibold" style={{ color: "#c4b5fd", fontFamily: "Inter,sans-serif" }}>Pattern Recognition</span>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(139,92,246,.15)", color: "#a78bfa", fontFamily: "Inter,sans-serif" }}>AI Active</span>
            </div>
            <div className="p-5 flex flex-col gap-3">
                {patterns.map((p, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1.5">
                                <span className="text-xs font-medium" style={{ color: "#e2e8f0", fontFamily: "Inter,sans-serif" }}>{p.name}</span>
                                <span className="text-xs font-semibold" style={{ color: p.color, fontFamily: "Inter,sans-serif" }}>{p.status}</span>
                            </div>
                            <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.07)" }}>
                                <div className="h-full rounded-full transition-all duration-700"
                                    style={{ width: `${p.conf}%`, background: p.color, opacity: 0.8 }} />
                            </div>
                        </div>
                        <span className="text-xs font-bold w-8 text-right" style={{ color: p.color, fontFamily: "Inter,sans-serif" }}>{p.conf}%</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function AdvancedChartingPage() {
    const pageRef = useRef(null)
    const badgeRef = useRef(null)
    const titleRef = useRef(null)
    const subRef = useRef(null)
    const ctaRef = useRef(null)
    const chartWrapRef = useRef(null)
    const indicatorsRowRef = useRef(null)
    const featureSectionRef = useRef(null)
    const cardRefs = useRef([])
    const mtfPanelRef = useRef(null)
    const patternPanelRef = useRef(null)
    const statRefs = useRef([])
    const statsSecRef = useRef(null)
    const orb1Ref = useRef(null)
    const orb2Ref = useRef(null)
    const sectionHeadRefs = useRef([])

    const indicators = [
        { name: "RSI(14)", value: "68.4", color: "purple" },
        { name: "MACD", value: "+124", color: "green" },
        { name: "EMA(20)", value: "68,140", color: "amber" },
        { name: "BB Width", value: "2.4%", color: "blue" },
        { name: "Vol", value: "↑ 38%", color: "green" },
        { name: "ATR", value: "1,240", color: "amber" },
        { name: "Stoch", value: "82 / 74", color: "red" },
        { name: "ADX", value: "31.2", color: "green" },
    ]

    const features = [
        {
            iconPath: PATHS.indicator,
            title: "100+ Technical Indicators",
            desc: "Overlay RSI, MACD, Bollinger Bands, Ichimoku, Fibonacci, and 95+ more — all calculated in real-time on live streaming data.",
            pills: ["RSI", "MACD", "Bollinger", "Ichimoku", "Fibonacci", "Stochastic", "+94 more"],
            accent: "#eab308",
        },
        {
            iconPath: PATHS.timeframe,
            title: "Multi-Timeframe Analysis",
            desc: "Simultaneously monitor 1m through 1M timeframes with synchronized crosshairs and alignment scoring across all periods.",
            pills: ["1m · 5m · 15m", "1H · 4H · 1D", "1W · 1M"],
            accent: "#3b82f6",
        },
        {
            iconPath: PATHS.pattern,
            title: "Pattern Recognition",
            desc: "AI-trained on millions of historical formations — automatically detects Head & Shoulders, flags, wedges, and 40+ classical patterns.",
            pills: ["Bull Flag", "Head & Shoulders", "Wedge", "Triangle", "+38 more"],
            accent: "#8b5cf6",
        },
        {
            iconPath: PATHS.ai,
            title: "AI-Annotated Overlays",
            desc: "Claude-powered overlays annotate your chart with confidence-rated entry points, stop-loss zones, and take-profit targets.",
            pills: ["Entry Zones", "Stop-Loss", "Take-Profit", "Confidence Score"],
            accent: "#10b981",
        },
        {
            iconPath: PATHS.overlay,
            title: "Custom Indicator Builder",
            desc: "Write your own indicators using Pine Script-compatible syntax. Combine any signal, apply custom logic, and publish to your workspace.",
            pills: ["Pine Script", "Custom Alerts", "Workspace Sync"],
            accent: "#f59e0b",
        },
        {
            iconPath: PATHS.precision,
            title: "Precision Entry Engine",
            desc: "Data-backed entry points derived from multi-factor confluence analysis — volume, momentum, structure, and AI annotation combined.",
            pills: ["Confluence Score", "Risk/Reward", "Volume Profile"],
            accent: "#f43f5e",
        },
    ]

    const stats = [
        { val: "100+", label: "Technical Indicators" },
        { val: "40+", label: "Pattern Types" },
        { val: "<50ms", label: "Chart Render Time" },
        { val: "7", label: "Simultaneous Timeframes" },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orb1Ref.current, { y: -55, x: 35, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(orb2Ref.current, { y: 40, x: -25, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 })

            const tl = gsap.timeline({ delay: 0.1 })
            tl.fromTo(badgeRef.current, { opacity: 0, y: -16, filter: "blur(5px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" })
                .fromTo(titleRef.current?.children ?? [], { opacity: 0, y: 36, skewX: -1.5 }, { opacity: 1, y: 0, skewX: 0, stagger: 0.08, duration: 0.75, ease: "power4.out" }, "-=0.25")
                .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
                .fromTo(ctaRef.current?.children ?? [], { opacity: 0, y: 14, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.5, ease: "back.out(1.3)" }, "-=0.35")
                .fromTo(chartWrapRef.current, { opacity: 0, y: 40, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: "power3.out" }, 0.15)
                .fromTo(indicatorsRowRef.current?.children ?? [], { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.45, ease: "power2.out" }, "-=0.5")

            sectionHeadRefs.current.forEach(el => {
                if (!el) return
                ScrollTrigger.create({
                    trigger: el,
                    start: "top 82%",
                    once: true,
                    onEnter: () => {
                        gsap.fromTo(el.children,
                            { opacity: 0, y: 24 },
                            { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: "power3.out" }
                        )
                    }
                })
            })

            ScrollTrigger.create({
                trigger: featureSectionRef.current,
                start: "top 78%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(cardRefs.current,
                        { opacity: 0, y: 50, scale: 0.94 },
                        { opacity: 1, y: 0, scale: 1, stagger: { amount: 0.5, from: "start" }, duration: 0.65, ease: "back.out(1.2)" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: mtfPanelRef.current,
                start: "top 80%",
                once: true,
                onEnter: () => {
                    gsap.to(mtfPanelRef.current, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", from: { y: 40 } })
                    gsap.fromTo(mtfPanelRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" })
                }
            })

            ScrollTrigger.create({
                trigger: patternPanelRef.current,
                start: "top 80%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(patternPanelRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.75, delay: 0.12, ease: "power3.out" })
                }
            })

            ScrollTrigger.create({
                trigger: statsSecRef.current,
                start: "top 82%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(statRefs.current,
                        { opacity: 0, y: 24, scale: 0.9 },
                        { opacity: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.5, ease: "back.out(1.5)" }
                    )
                }
            })

            cardRefs.current.forEach(card => {
                if (!card) return
                card.addEventListener("mouseenter", () => gsap.to(card, { y: -5, borderColor: "rgba(234,179,8,.25)", duration: 0.22, ease: "power2.out" }))
                card.addEventListener("mouseleave", () => gsap.to(card, { y: 0, borderColor: "rgba(255,255,255,.07)", duration: 0.28, ease: "power2.inOut" }))
            })

            if (ctaRef.current) {
                Array.from(ctaRef.current.children).forEach(btn => {
                    btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.04, duration: 0.18, ease: "power2.out" }))
                    btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1, duration: 0.22, ease: "power2.inOut" }))
                })
            }
        }, pageRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef} className="min-h-screen overflow-x-hidden" style={{ background: "#080600", fontFamily: "Inter,sans-serif" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        .blink { animation: blink 1.4s ease-in-out infinite; }
        @keyframes scan { 0%{opacity:0.6} 50%{opacity:1} 100%{opacity:0.6} }
        .scanpulse { animation: scan 2s ease-in-out infinite; }
      `}</style>

            <div ref={orb1Ref} className="fixed rounded-full pointer-events-none" style={{ width: 800, height: 800, top: "-20%", right: "-15%", background: "radial-gradient(circle,rgba(234,179,8,.1) 0%,transparent 65%)", filter: "blur(100px)", zIndex: 0 }} />
            <div ref={orb2Ref} className="fixed rounded-full pointer-events-none" style={{ width: 500, height: 500, bottom: "10%", left: "-10%", background: "radial-gradient(circle,rgba(251,146,60,.07) 0%,transparent 70%)", filter: "blur(80px)", zIndex: 0 }} />
            <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0, opacity: 0.022, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "56px 56px" }} />

            <section className="relative z-10" style={{ padding: "80px 24px 48px" }}>
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <div ref={badgeRef} className="inline-flex items-center gap-2.5 mb-7 rounded-full px-4 py-2" style={{ background: "rgba(234,179,8,.06)", border: "1px solid rgba(234,179,8,.2)", opacity: 0 }}>
                            <div className="w-1.5 h-1.5 rounded-full blink" style={{ background: "#eab308" }} />
                            <span style={{ fontSize: 10, color: "#fde68a", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>Advanced Charting Suite</span>
                            <div className="w-px h-3 mx-0.5" style={{ background: "rgba(234,179,8,.3)" }} />
                            <span style={{ fontSize: 10, color: "rgba(234,179,8,.6)", letterSpacing: "0.1em" }}>100+ Indicators</span>
                        </div>

                        <h1 ref={titleRef} className="mb-6">
                            <span className="block" style={{ fontSize: "clamp(40px,6vw,78px)", fontWeight: 800, color: "#fff", lineHeight: 1.07, letterSpacing: "-0.03em" }}>
                                Read Every Market
                            </span>
                            <span className="block" style={{ fontSize: "clamp(40px,6vw,78px)", fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.03em", backgroundImage: "linear-gradient(135deg,#fde68a 0%,#f59e0b 50%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                                With Surgical Precision.
                            </span>
                        </h1>

                        <p ref={subRef} className="mb-8 text-base leading-relaxed" style={{ color: "rgba(148,163,184,.9)", maxWidth: 540, margin: "0 auto 32px", opacity: 0 }}>
                            100+ technical indicators, multi-timeframe analysis, pattern recognition, and <strong style={{ color: "#fde68a", fontWeight: 600 }}>AI-annotated overlays</strong> for precise, data-backed entry points.
                        </p>

                        <div ref={ctaRef} className="flex items-center justify-center gap-4 flex-wrap">
                            <button className="inline-flex items-center gap-2.5 font-bold rounded-xl" style={{ padding: "14px 30px", background: "linear-gradient(135deg,#eab308,#d97706)", border: "none", fontSize: 15, color: "#fff", cursor: "pointer" }}>
                                Open Live Chart
                                <Icon d={PATHS.arrow} size={15} />
                            </button>
                            <button className="inline-flex items-center gap-2.5 font-semibold rounded-xl" style={{ padding: "13px 26px", background: "transparent", border: "1px solid rgba(234,179,8,.25)", fontSize: 14, color: "#fde68a", cursor: "pointer" }}>
                                View Indicator Library
                            </button>
                        </div>
                    </div>

                    <div ref={chartWrapRef}>
                        <CandlestickChart />
                    </div>

                    <div ref={indicatorsRowRef} className="grid grid-cols-4 md:grid-cols-8 gap-2 mt-4">
                        {indicators.map((ind, i) => (
                            <IndicatorPill key={i} {...ind} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative z-10" style={{ padding: "96px 24px" }}>
                <div className="max-w-6xl mx-auto">
                    <div ref={el => sectionHeadRefs.current[0] = el} className="text-center mb-16">
                        <p style={{ fontSize: 10, color: "#f59e0b", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 14px", opacity: 0 }}>Capabilities</p>
                        <h2 style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 800, color: "#fff", margin: "0 0 16px", letterSpacing: "-0.025em", lineHeight: 1.1, opacity: 0 }}>
                            Every Tool a Pro Trader Needs
                        </h2>
                        <p style={{ fontSize: 15, color: "rgba(148,163,184,.8)", maxWidth: 460, margin: "0 auto", lineHeight: 1.75, opacity: 0 }}>
                            Built for speed, depth, and precision — the charting suite that thinks alongside you.
                        </p>
                    </div>

                    <div ref={featureSectionRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {features.map((f, i) => (
                            <FeatureCard key={i} {...f} cardRef={el => cardRefs.current[i] = el} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative z-10" style={{ padding: "16px 24px 96px" }}>
                <div className="max-w-6xl mx-auto">
                    <div ref={el => sectionHeadRefs.current[1] = el} className="text-center mb-14">
                        <p style={{ fontSize: 10, color: "#f59e0b", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px", opacity: 0 }}>Live Intelligence</p>
                        <h2 style={{ fontSize: "clamp(28px,4.5vw,48px)", fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.025em", opacity: 0 }}>
                            AI Working Inside Your Chart
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                        <MultiTimeframePanel panelRef={mtfPanelRef} />
                        <PatternCard patternRef={patternPanelRef} />
                    </div>
                </div>
            </section>

            <section ref={statsSecRef} style={{ padding: "72px 24px", borderTop: "1px solid rgba(234,179,8,.09)", borderBottom: "1px solid rgba(234,179,8,.09)", background: "rgba(234,179,8,.018)" }}>
                <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(234,179,8,.09)", borderRadius: 16, overflow: "hidden" }}>
                    {stats.map((s, i) => (
                        <div key={i} ref={el => statRefs.current[i] = el} className="text-center py-10 px-6" style={{ background: "#080600", opacity: 0 }}>
                            <p className="mb-2" style={{ fontSize: "clamp(34px,5vw,52px)", fontWeight: 900, color: "#fde68a", letterSpacing: "-0.03em", lineHeight: 1 }}>{s.val}</p>
                            <p style={{ fontSize: 11, color: "rgba(100,116,139,.9)", textTransform: "uppercase", letterSpacing: "0.12em" }}>{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="relative z-10 text-center" style={{ padding: "100px 24px 120px" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 30%,rgba(234,179,8,.07) 0%,transparent 65%)" }} />
                <div className="relative max-w-xl mx-auto">
                    <p style={{ fontSize: 10, color: "#f59e0b", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 16px" }}>Get Started</p>
                    <h2 style={{ fontSize: "clamp(30px,5vw,50px)", fontWeight: 800, color: "#fff", margin: "0 0 16px", letterSpacing: "-0.025em", lineHeight: 1.1 }}>
                        Chart Smarter. Trade Better.
                    </h2>
                    <p style={{ fontSize: 15, color: "rgba(148,163,184,.8)", margin: "0 auto 36px", lineHeight: 1.75, maxWidth: 400 }}>
                        Join 12,000+ traders using Advanced Charting to find high-precision entry points every day.
                    </p>

                    <div className="flex flex-col gap-2 items-start max-w-xs mx-auto mb-10">
                        {["100+ built-in indicators", "AI pattern annotations", "7 simultaneous timeframes", "Free 14-day trial"].map((item, i) => (
                            <div key={i} className="flex items-center gap-2.5">
                                <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(16,185,129,.15)", color: "#10b981" }}>
                                    <Icon d={PATHS.check} size={10} />
                                </div>
                                <span style={{ fontSize: 13, color: "rgba(148,163,184,.85)" }}>{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="relative flex flex-wrap items-center justify-center gap-3">
                        <button
                            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl font-bold text-white text-[15px] transition-all duration-300 hover:scale-[1.03]"
                            style={{
                                background: "linear-gradient(135deg,#eab308,#d97706)",
                                border: "none",
                                cursor: "pointer",
                                fontFamily: "'DM Sans',sans-serif",
                                boxShadow: "0 10px 35px rgba(234,179,8,.22)"
                            }}
                        >
                            <Icon d={PATHS.overlay} size={18} />
                            Start Calculating Now
                        </button>

                        <a
                            href="/"
                            className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-semibold text-[14px] text-slate-300 no-underline transition-all duration-300 hover:text-white hover:bg-white/10"
                            style={{
                                border: "1px solid rgba(255,255,255,.1)",
                                background: "rgba(255,255,255,.04)",
                                cursor: "pointer",
                                fontFamily: "'DM Sans',sans-serif"
                            }}
                        >
                            <Icon d={PATHS.arrowLeft} size={18} />
                            Back to Home
                        </a>
                    </div>

                    <p
                        className="mt-4"
                        style={{
                            fontSize: 12,
                            color: "rgba(100,116,139,.55)"
                        }}
                    >
                        No credit card · Cancel anytime
                    </p>
                </div>
            </section>
        </div>
    )
}