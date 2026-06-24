import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const Icons = {
  ChartLine: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  Beaker: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path fillRule="evenodd" d="M10.5 3.798v5.02a3 3 0 0 1-.879 2.121l-4.5 4.5a3 3 0 0 0 4.242 4.242l6.585-6.584a3 3 0 0 1 2.12-.878H19.5l-7.5-12.5H10.5Zm1.5 0v4.5l6 10H6l6-10V3.798Z" clipRule="evenodd" />
    </svg>
  ),
  ArrowTrend: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path fillRule="evenodd" d="M15.22 6.268a.75.75 0 0 1 .968-.431l5.942 2.28a.75.75 0 0 1 .431.97l-2.28 5.94a.75.75 0 1 1-1.4-.537l1.63-4.251-1.086.483a11.2 11.2 0 0 0-5.45 5.174.75.75 0 0 1-1.199.19L9 12.31l-6.22 6.22a.75.75 0 0 1-1.06-1.061l6.75-6.75a.75.75 0 0 1 1.06 0l3.606 3.606a12.695 12.695 0 0 1 5.68-4.973l1.086-.484-4.251-1.631a.75.75 0 0 1-.432-.969Z" clipRule="evenodd" />
    </svg>
  ),
  Cpu: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M16.5 7.5h-9v9h9v-9Z" />
      <path fillRule="evenodd" d="M8.25 2.25A.75.75 0 0 1 9 3v.75h2.25V3a.75.75 0 0 1 1.5 0v.75H15V3a.75.75 0 0 1 1.5 0v.75h.75a3 3 0 0 1 3 3v.75H21A.75.75 0 0 1 21 9h-.75v2.25H21a.75.75 0 0 1 0 1.5h-.75V15H21a.75.75 0 0 1 0 1.5h-.75v.75a3 3 0 0 1-3 3h-.75V21a.75.75 0 0 1-1.5 0v-.75h-2.25V21a.75.75 0 0 1-1.5 0v-.75H9V21a.75.75 0 0 1-1.5 0v-.75h-.75a3 3 0 0 1-3-3v-.75H3A.75.75 0 0 1 3 15h.75v-2.25H3a.75.75 0 0 1 0-1.5h.75V9H3a.75.75 0 0 1 0-1.5h.75v-.75a3 3 0 0 1 3-3h.75V3a.75.75 0 0 1 .75-.75Zm-.75 4.5a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-7.5a1.5 1.5 0 0 0-1.5-1.5h-7.5Z" clipRule="evenodd" />
    </svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.705-3.079Z" clipRule="evenodd" />
    </svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
    </svg>
  ),
  Layers: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M11.644 1.59a.75.75 0 0 1 .712 0l9.75 5.25a.75.75 0 0 1 0 1.32l-9.75 5.25a.75.75 0 0 1-.712 0l-9.75-5.25a.75.75 0 0 1 0-1.32l9.75-5.25Z" />
      <path d="m3.265 10.602 7.668 4.129a2.25 2.25 0 0 0 2.134 0l7.668-4.13 1.37.739a.75.75 0 0 1 0 1.32l-9.75 5.25a.75.75 0 0 1-.71 0l-9.75-5.25a.75.75 0 0 1 0-1.32l1.37-.738Z" />
      <path d="m10.933 19.231-7.668-4.13-1.37.739a.75.75 0 0 0 0 1.32l9.75 5.25c.221.12.489.12.71 0l9.75-5.25a.75.75 0 0 0 0-1.32l-1.37-.738-7.668 4.13a2.25 2.25 0 0 1-2.134-.001Z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
    </svg>
  ),
  Play: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
    </svg>
  ),
}

function Sparkline({ data, color = "#eab308", height = 40 }) {
  const w = 120, h = height
  const min = Math.min(...data), max = Math.max(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min || 1)) * h
    return `${x},${y}`
  }).join(" ")
  const area = `M0,${h} L${pts.split(" ").map(p => p).join(" L")} L${w},${h} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#grad-${color.replace("#", "")})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

function BarChart({ bars }) {
  const max = Math.max(...bars.map(b => Math.abs(b.val)))
  return (
    <div className="flex items-end gap-1 h-16">
      {bars.map((b, i) => {
        const pct = (Math.abs(b.val) / max) * 100
        const pos = b.val >= 0
        return (
          <div key={i} className="flex-1 flex flex-col items-center justify-end gap-0.5">
            <div
              style={{ height: `${pct}%`, background: pos ? "rgba(16,185,129,.7)" : "rgba(244,63,94,.65)", borderRadius: "2px 2px 0 0", minHeight: 3 }}
              className="w-full transition-all duration-700"
            />
          </div>
        )
      })}
    </div>
  )
}

function EquityCurve() {
  const pathRef = useRef(null)
  const data = [100, 103, 101, 107, 105, 112, 110, 118, 115, 122, 119, 128, 125, 132, 130, 138, 135, 145, 142, 151, 148, 158, 155, 163, 160, 170, 167, 176, 173, 182]
  const w = 600, h = 120
  const min = Math.min(...data), max = Math.max(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min)) * (h - 10) - 5
    return [x, y]
  })
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ")
  const area = `${d} L${w},${h} L0,${h} Z`

  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const len = path.getTotalLength()
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    ScrollTrigger.create({
      trigger: path,
      start: "top 85%",
      once: true,
      onEnter: () => gsap.to(path, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
    })
  }, [])

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: 120 }}>
      <defs>
        <linearGradient id="equityGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eab308" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#equityGrad)" />
      <path ref={pathRef} d={d} fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StatPill({ label, value, up }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.03]">
      <div className={`w-1.5 h-1.5 rounded-full ${up ? "bg-emerald-400" : "bg-rose-400"}`} />
      <span className="text-[11px] text-slate-400 font-medium" style={{ fontFamily: "'DM Sans',sans-serif" }}>{label}</span>
      <span className={`text-[12px] font-bold ml-auto ${up ? "text-emerald-400" : "text-rose-400"}`} style={{ fontFamily: "'Syne',sans-serif" }}>{value}</span>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, desc, isCenter, cardRef }) {
  return (
    <div ref={cardRef} className={`relative flex flex-col gap-4 rounded-2xl p-6 overflow-hidden cursor-default transition-all duration-300 ${isCenter ? "border border-yellow-500/30" : "border border-white/[0.07]"}`}
      style={{ background: isCenter ? "linear-gradient(135deg,rgba(30,22,0,.98),rgba(20,14,0,.98))" : "rgba(10,8,2,.9)" }}>
      {isCenter && <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%,rgba(234,179,8,.09) 0%,transparent 65%)" }} />}
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border" style={{ background: "rgba(234,179,8,.12)", borderColor: "rgba(234,179,8,.25)", color: "#eab308" }}>
        <Icon />
      </div>
      <div>
        <p className="text-[15px] font-bold text-slate-100 mb-1.5" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-0.01em" }}>{title}</p>
        <p className="text-[13px] leading-relaxed text-slate-400" style={{ fontFamily: "'DM Sans',sans-serif" }}>{desc}</p>
      </div>
    </div>
  )
}

function TradeRow({ pair, entry, exit, pnl, dur, tradeRef }) {
  const pos = pnl >= 0
  return (
    <div ref={tradeRef} className="grid items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.05] hover:border-yellow-500/20 transition-colors duration-200"
      style={{ gridTemplateColumns: "1fr 80px 80px 80px 60px", background: "rgba(255,255,255,.02)" }}>
      <span className="text-[13px] font-semibold text-slate-200" style={{ fontFamily: "'Syne',sans-serif" }}>{pair}</span>
      <span className="text-[12px] text-slate-400 tabular-nums" style={{ fontFamily: "'DM Sans',sans-serif" }}>{entry}</span>
      <span className="text-[12px] text-slate-400 tabular-nums" style={{ fontFamily: "'DM Sans',sans-serif" }}>{exit}</span>
      <span className={`text-[12px] font-bold tabular-nums ${pos ? "text-emerald-400" : "text-rose-400"}`} style={{ fontFamily: "'DM Sans',sans-serif" }}>
        {pos ? "+" : ""}{pnl}%
      </span>
      <span className="text-[11px] text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>{dur}</span>
    </div>
  )
}

export default function BacktestPage() {
  const pageRef = useRef(null)
  const heroLabelRef = useRef(null)
  const heroTitleRef = useRef(null)
  const heroSubRef = useRef(null)
  const heroCtaRef = useRef(null)
  const heroBadgesRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const dashCardRef = useRef(null)

  const sectionLabelRef = useRef(null)
  const sectionTitleRef = useRef(null)
  const cardRefs = useRef([])
  const tradeRefs = useRef([])
  const metricsRef = useRef(null)
  const metricItemRefs = useRef([])
  const statsRef = useRef(null)
  const pipelineRef = useRef(null)
  const pipelineItemRefs = useRef([])

  const [activeTab, setActiveTab] = useState(0)
  const tabs = ["Performance", "Drawdown", "Win Rate"]

  const equityData = [100, 104, 102, 109, 107, 115, 112, 121, 118, 126, 123, 131, 128, 136, 133, 142, 138, 147, 144, 153, 150, 159, 156, 164, 161, 171]
  const drawdownData = [-2, -3, -1, -4, -2, -5, -3, -6, -4, -7, -5, -8, -6, -9, -7, -10, -8, -6, -7, -5, -6, -4, -5, -3, -4, -2]
  const winRateData = [62, 58, 65, 61, 68, 64, 70, 67, 72, 69, 74, 71, 76, 73, 78, 75, 80, 77, 82, 79, 83, 80, 85, 81, 84, 82]

  const chartData = [equityData, drawdownData, winRateData]
  const chartColors = ["#eab308", "#f43f5e", "#10b981"]

  const features = [
    { icon: Icons.ChartLine, title: "Multi-Asset Support", desc: "Backtest across crypto, forex, equities, and commodities with tick-accurate historical data going back 20+ years.", isCenter: false },
    { icon: Icons.Cpu, title: "AI Strategy Builder", desc: "Define entry/exit conditions using natural language or code. Our engine compiles them into optimized execution logic.", isCenter: true },
    { icon: Icons.ArrowTrend, title: "Walk-Forward Analysis", desc: "Prevent overfitting with automated walk-forward testing. Split your data into in-sample and out-of-sample windows.", isCenter: false },
    { icon: Icons.Shield, title: "Risk Management Suite", desc: "Simulate stop-loss, take-profit, position sizing, and max drawdown rules. Know your risk before you commit capital.", isCenter: false },
    { icon: Icons.Layers, title: "Portfolio Simulation", desc: "Run multiple strategies simultaneously. Analyze correlation, overlap, and combined portfolio-level performance.", isCenter: true },
    { icon: Icons.Clock, title: "Execution Realism", desc: "Factor in slippage, spread, funding rates, and commission. Get results that mirror live trading conditions exactly.", isCenter: false },
  ]

  const trades = [
    { pair: "BTC / USDT", entry: "41,250", exit: "44,800", pnl: 8.53, dur: "3d" },
    { pair: "ETH / USDT", entry: "2,180", exit: "2,380", pnl: 9.17, dur: "5d" },
    { pair: "SOL / USDT", entry: "98.40", exit: "91.20", pnl: -7.32, dur: "2d" },
    { pair: "ARB / USDT", entry: "1.82", exit: "2.14", pnl: 17.58, dur: "8d" },
    { pair: "MATIC / USDT", entry: "0.88", exit: "0.81", pnl: -7.95, dur: "1d" },
  ]

  const metrics = [
    { val: "3.2x", label: "Sharpe Ratio" },
    { val: "+847%", label: "Total Return" },
    { val: "68.4%", label: "Win Rate" },
    { val: "-12.3%", label: "Max Drawdown" },
    { val: "1.94", label: "Profit Factor" },
    { val: "2.8ms", label: "Sim Speed" },
  ]

  const pipeline = [
    { n: "01", title: "Load Data", desc: "Historical OHLCV + tick data ingested for chosen assets and timeframes." },
    { n: "02", title: "Define Strategy", desc: "Set entry/exit rules, indicators, and risk parameters using our builder." },
    { n: "03", title: "Run Simulation", desc: "Engine processes millions of bars per second. Full fill simulation applied." },
    { n: "04", title: "Analyze Results", desc: "Equity curve, drawdown, trade log, and risk metrics generated instantly." },
    { n: "05", title: "Optimize & Ship", desc: "Walk-forward optimize, export parameters, go live on any broker." },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.to(orb1Ref.current, { y: -60, x: 25, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" })
      gsap.to(orb2Ref.current, { y: 40, x: -30, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 })

      const tl = gsap.timeline({ delay: 0.1 })
      tl.fromTo(heroLabelRef.current, { opacity: 0, y: -14, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" })
        .fromTo(heroTitleRef.current, { opacity: 0, y: 44, skewX: -2 }, { opacity: 1, y: 0, skewX: 0, duration: 0.9, ease: "power4.out" }, "-=0.25")
        .fromTo(heroSubRef.current, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, "-=0.5")
        .fromTo(heroCtaRef.current, { opacity: 0, y: 16, scale: .95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, "-=0.35")
        .fromTo(heroBadgesRef.current?.children ?? [], { opacity: 0, y: 10, scale: .9 }, { opacity: 1, y: 0, scale: 1, stagger: .09, duration: 0.4, ease: "back.out(1.3)" }, "-=0.2")
        .fromTo(dashCardRef.current, { opacity: 0, y: 40, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }, "-=0.6")

      heroCtaRef.current.addEventListener("mouseenter", () => gsap.to(heroCtaRef.current, { scale: 1.05, duration: .22, ease: "power2.out" }))
      heroCtaRef.current.addEventListener("mouseleave", () => gsap.to(heroCtaRef.current, { scale: 1, duration: .28, ease: "power2.inOut" }))

      ScrollTrigger.create({
        trigger: sectionLabelRef.current, start: "top 85%", once: true,
        onEnter: () => {
          gsap.timeline()
            .fromTo(sectionLabelRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" })
            .fromTo(sectionTitleRef.current, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .7, ease: "power4.out" }, "-=.35")
        }
      })

      ScrollTrigger.create({
        trigger: cardRefs.current[0], start: "top 82%", once: true,
        onEnter: () => {
          gsap.fromTo(cardRefs.current,
            { opacity: 0, y: 48, scale: .93 },
            { opacity: 1, y: 0, scale: 1, stagger: { amount: .5, from: "center" }, duration: .6, ease: "back.out(1.4)" }
          )
        }
      })

      ScrollTrigger.create({
        trigger: tradeRefs.current[0], start: "top 85%", once: true,
        onEnter: () => {
          gsap.fromTo(tradeRefs.current,
            { opacity: 0, x: -24 },
            { opacity: 1, x: 0, stagger: .07, duration: .5, ease: "power3.out" }
          )
        }
      })

      ScrollTrigger.create({
        trigger: metricsRef.current, start: "top 84%", once: true,
        onEnter: () => {
          gsap.fromTo(metricItemRefs.current,
            { opacity: 0, y: 22, scale: .93 },
            { opacity: 1, y: 0, scale: 1, stagger: .07, duration: .5, ease: "back.out(1.5)" }
          )
        }
      })

      ScrollTrigger.create({
        trigger: pipelineRef.current, start: "top 83%", once: true,
        onEnter: () => {
          gsap.fromTo(pipelineItemRefs.current,
            { opacity: 0, x: -32 },
            { opacity: 1, x: 0, stagger: .1, duration: .55, ease: "power3.out" }
          )
        }
      })

      cardRefs.current.forEach(c => {
        if (!c) return
        c.addEventListener("mouseenter", () => gsap.to(c, { y: -5, scale: 1.02, duration: .22, ease: "power2.out" }))
        c.addEventListener("mouseleave", () => gsap.to(c, { y: 0, scale: 1, duration: .28, ease: "power2.inOut" }))
      })

    }, pageRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen" style={{ background: "#080600", fontFamily: "'DM Sans',sans-serif" }}>

      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16">

        <div ref={orb1Ref} className="absolute pointer-events-none" style={{ width: 900, height: 900, borderRadius: "50%", top: "-28%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(234,179,8,.13) 0%,transparent 65%)", filter: "blur(90px)" }} />
        <div ref={orb2Ref} className="absolute pointer-events-none" style={{ width: 520, height: 520, borderRadius: "50%", bottom: "8%", right: "-8%", background: "radial-gradient(circle,rgba(251,146,60,.09) 0%,transparent 70%)", filter: "blur(60px)" }} />

        <div className="absolute inset-0 pointer-events-none" style={{ opacity: .024, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

        <div ref={heroLabelRef} className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8" style={{ border: "1px solid rgba(234,179,8,.25)", background: "rgba(234,179,8,.06)", opacity: 0 }}>
          <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "#eab308" }} />
          <span className="text-[10px] text-yellow-200 font-semibold tracking-[.22em] uppercase" style={{ fontFamily: "'DM Sans',sans-serif" }}>Strategy Backtesting Engine</span>
        </div>

        <h1 ref={heroTitleRef} className="relative z-10 text-center mb-5" style={{ fontFamily: "'Syne',sans-serif", opacity: 0 }}>
          <span className="block font-extrabold text-white" style={{ fontSize: "clamp(40px,6.5vw,82px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}>Simulate. Analyze.</span>
          <span className="block font-extrabold" style={{ fontSize: "clamp(40px,6.5vw,82px)", lineHeight: 1.08, letterSpacing: "-0.025em", backgroundImage: "linear-gradient(135deg,#fde68a 0%,#f59e0b 45%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Optimize.</span>
        </h1>

        <p ref={heroSubRef} className="relative z-10 text-center max-w-[540px] mb-10" style={{ fontSize: "clamp(15px,1.8vw,18px)", color: "rgba(148,163,184,1)", lineHeight: 1.78, opacity: 0 }}>
          Simulate, analyze, and optimize trading strategies with precision using <strong style={{ color: "#fde68a" }}>historical market data</strong>, advanced indicators, and real-time performance metrics across multiple asset classes.
        </p>

        <div ref={heroCtaRef} className="relative z-10 flex items-center gap-3 mb-14" style={{ opacity: 0 }}>
        </div>

        <div ref={heroBadgesRef} className="relative z-10 flex flex-wrap gap-2.5 justify-center mb-16" style={{ opacity: 0 }}>
          {[
            { label: "Sharpe Ratio", val: "3.2x", up: true },
            { label: "Total Return", val: "+847%", up: true },
            { label: "Max Drawdown", val: "-12.3%", up: false },
            { label: "Win Rate", val: "68.4%", up: true },
          ].map((s, i) => (
            <StatPill key={i} {...s} />
          ))}
        </div>

        <div ref={dashCardRef} className="relative z-10 w-full max-w-4xl rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(234,179,8,.18)", background: "rgba(8,6,0,.85)", backdropFilter: "blur(24px)", opacity: 0 }}>
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "rgba(234,179,8,.1)" }}>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                {["#f43f5e", "#f59e0b", "#10b981"].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
              </div>
              <span className="text-[12px] text-slate-400 font-medium" style={{ fontFamily: "'DM Sans',sans-serif" }}>BTC/USDT · 1D · 2020–2024</span>
            </div>
            <div className="flex gap-2">
              {tabs.map((t, i) => (
                <button key={i} onClick={() => setActiveTab(i)}
                  className="px-3 py-1 rounded-lg text-[11px] font-semibold transition-all duration-200"
                  style={{
                    background: activeTab === i ? "rgba(234,179,8,.15)" : "transparent",
                    border: activeTab === i ? "1px solid rgba(234,179,8,.3)" : "1px solid transparent",
                    color: activeTab === i ? "#fde68a" : "rgba(148,163,184,.7)",
                    fontFamily: "'DM Sans',sans-serif", cursor: "pointer"
                  }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="px-6 pt-5 pb-3">
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-1" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                  {tabs[activeTab]}
                </div>
                <div className="text-2xl font-extrabold text-yellow-300" style={{ fontFamily: "'Syne',sans-serif" }}>
                  {activeTab === 0 ? "+847.3%" : activeTab === 1 ? "-12.3%" : "68.4%"}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-1" style={{ fontFamily: "'DM Sans',sans-serif" }}>vs. Buy & Hold</div>
                <div className="text-[14px] font-bold text-emerald-400" style={{ fontFamily: "'Syne',sans-serif" }}>+612.1%</div>
              </div>
            </div>

            <div className="w-full" style={{ height: 120 }}>
              <EquityCurve />
            </div>

            <div className="flex justify-between mt-1 px-0.5">
              {["Jan '20", "Jan '21", "Jan '22", "Jan '23", "Jan '24"].map(l => (
                <span key={l} className="text-[10px] text-slate-600" style={{ fontFamily: "'DM Sans',sans-serif" }}>{l}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 border-t" style={{ borderColor: "rgba(234,179,8,.08)" }}>
            {[
              { l: "Trades", v: "1,248" },
              { l: "Avg Hold", v: "4.2d" },
              { l: "Profit Factor", v: "1.94" },
              { l: "Calmar Ratio", v: "2.41" },
            ].map((s, i) => (
              <div key={i} className="px-5 py-3.5 text-center" style={{ borderRight: i < 3 ? "1px solid rgba(234,179,8,.06)" : "none" }}>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5" style={{ fontFamily: "'DM Sans',sans-serif" }}>{s.l}</p>
                <p className="text-[15px] font-bold text-slate-200" style={{ fontFamily: "'Syne',sans-serif" }}>{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom,rgba(234,179,8,.6),transparent)" }} />
          <span className="text-[10px] tracking-[.15em] uppercase" style={{ color: "rgba(234,179,8,.6)", fontFamily: "'DM Sans',sans-serif" }}>scroll</span>
        </div>
      </section>

      <section ref={metricsRef} className="py-16 px-6" style={{ background: "rgba(234,179,8,.03)", borderTop: "1px solid rgba(234,179,8,.1)", borderBottom: "1px solid rgba(234,179,8,.1)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-6 gap-px">
          {metrics.map((m, i) => (
            <div key={i} ref={el => metricItemRefs.current[i] = el} className="text-center py-4 px-3" style={{ borderRight: i < metrics.length - 1 ? "1px solid rgba(234,179,8,.1)" : "none", opacity: 0 }}>
              <p className="font-extrabold mb-1.5 text-yellow-200" style={{ fontSize: "clamp(24px,2.5vw,34px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>{m.val}</p>
              <p className="text-[11px] uppercase tracking-widest text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-28 px-6" style={{ background: "#080600" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: .018, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="max-w-5xl mx-auto">
          <p ref={sectionLabelRef} className="text-center text-[11px] font-semibold uppercase tracking-[.25em] mb-3.5" style={{ color: "#f59e0b", opacity: 0, fontFamily: "'DM Sans',sans-serif" }}>
            What's Inside
          </p>
          <h2 ref={sectionTitleRef} className="text-center font-extrabold text-white mb-20 leading-tight" style={{ fontSize: "clamp(30px,4.5vw,52px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", opacity: 0 }}>
            Every Tool You Need to<br />Test with Confidence
          </h2>

          <div className="grid grid-cols-3 gap-3.5 mb-3.5">
            {features.slice(0, 3).map((f, i) => (
              <FeatureCard key={i} {...f} isCenter={i === 1} cardRef={el => cardRefs.current[i] = el} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3.5">
            {features.slice(3).map((f, i) => (
              <FeatureCard key={i + 3} {...f} isCenter={i === 1} cardRef={el => cardRefs.current[i + 3] = el} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6" style={{ background: "rgba(5,4,0,.8)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-8 items-start">

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.22em] mb-2" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Trade Log</p>
              <h3 className="font-extrabold text-white mb-6" style={{ fontSize: "clamp(22px,3vw,34px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>
                Every Trade, Accounted For
              </h3>

              <div className="mb-2 grid gap-px px-4 text-[10px] text-slate-600 uppercase tracking-widest" style={{ gridTemplateColumns: "1fr 80px 80px 80px 60px", fontFamily: "'DM Sans',sans-serif" }}>
                <span>Pair</span><span>Entry</span><span>Exit</span><span>P&L</span><span>Dur</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {trades.map((t, i) => (
                  <TradeRow key={i} {...t} tradeRef={el => tradeRefs.current[i] = el} />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.22em] mb-2" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Asset Performance</p>
              <h3 className="font-extrabold text-white mb-6" style={{ fontSize: "clamp(22px,3vw,34px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>
                Multi-Asset Overview
              </h3>

              <div className="flex flex-col gap-3">
                {[
                  { asset: "BTC/USDT", data: [100, 105, 102, 110, 108, 116, 113, 122, 120, 128, 125, 133, 130, 138, 135, 143, 140, 149, 146, 154], color: "#eab308", ret: "+54.2%", pos: true },
                  { asset: "ETH/USDT", data: [100, 98, 103, 101, 107, 104, 110, 108, 115, 112, 118, 115, 122, 119, 125, 122, 128, 125, 132, 129], color: "#10b981", ret: "+29.1%", pos: true },
                  { asset: "SOL/USDT", data: [100, 103, 99, 104, 101, 97, 102, 98, 94, 99, 95, 91, 96, 92, 88, 93, 89, 85, 90, 86], color: "#f43f5e", ret: "-14.3%", pos: false },
                  { asset: "ARB/USDT", data: [100, 108, 104, 112, 109, 118, 114, 123, 120, 130, 126, 135, 131, 140, 136, 146, 142, 152, 148, 158], color: "#8b5cf6", ret: "+57.9%", pos: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-xl" style={{ border: "1px solid rgba(255,255,255,.05)", background: "rgba(255,255,255,.02)" }}>
                    <div className="flex-1">
                      <p className="text-[13px] font-bold text-slate-200 mb-0.5" style={{ fontFamily: "'Syne',sans-serif" }}>{item.asset}</p>
                      <p className={`text-[12px] font-semibold ${item.pos ? "text-emerald-400" : "text-rose-400"}`} style={{ fontFamily: "'DM Sans',sans-serif" }}>{item.ret}</p>
                    </div>
                    <Sparkline data={item.data} color={item.color} height={38} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "#080600" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: .018, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute pointer-events-none" style={{ width: 600, height: 600, borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(234,179,8,.06) 0%,transparent 65%)", filter: "blur(80px)" }} />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-16 items-center">

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.22em] mb-3" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>How It Works</p>
              <h2 className="font-extrabold text-white mb-5 leading-tight" style={{ fontSize: "clamp(26px,3.5vw,46px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.025em" }}>
                From Idea to<br />Battle-Tested Strategy
              </h2>
              <p className="text-slate-400 text-[15px] leading-relaxed mb-8" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                A five-step pipeline that takes your raw strategy idea and returns production-ready parameters — with full statistical validation at every stage.
              </p>
              <button className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-white text-[14px]" style={{ background: "linear-gradient(135deg,#eab308,#d97706)", border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                Start Trade Backtesting Now<Icons.ArrowRight />
              </button>
            </div>

            <div ref={pipelineRef} className="flex flex-col gap-0">
              {pipeline.map((step, i) => (
                <div key={i} ref={el => pipelineItemRefs.current[i] = el} className="flex gap-4 relative" style={{ opacity: 0 }}>
                  {i < pipeline.length - 1 && (
                    <div className="absolute left-[19px] top-[38px] w-px" style={{ height: "calc(100% - 10px)", background: "linear-gradient(to bottom,rgba(234,179,8,.25),rgba(234,179,8,.05))" }} />
                  )}
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-[11px] mt-1 relative z-10" style={{ background: "rgba(234,179,8,.1)", border: "1px solid rgba(234,179,8,.25)", color: "#fbbf24", fontFamily: "'Syne',sans-serif" }}>
                    {step.n}
                  </div>
                  <div className="pb-7">
                    <p className="text-[14px] font-bold text-slate-100 mb-1" style={{ fontFamily: "'Syne',sans-serif" }}>{step.title}</p>
                    <p className="text-[12px] text-slate-500 leading-relaxed" style={{ fontFamily: "'DM Sans',sans-serif" }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <section className="py-28 px-6 text-center relative overflow-hidden" style={{ background: "rgba(5,4,0,.8)", borderTop: "1px solid rgba(234,179,8,.08)" }}>
        <div className="absolute pointer-events-none" style={{ width: 700, height: 700, borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(234,179,8,.09) 0%,transparent 65%)", filter: "blur(80px)" }} />
        <p className="text-[11px] font-semibold uppercase tracking-[.25em] mb-4 relative" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Get Started</p>
        <h2 className="font-extrabold text-white mb-5 relative leading-tight" style={{ fontSize: "clamp(28px,4.5vw,52px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.025em" }}>
          Backtest Your Strategy<br />Before the Market Does
        </h2>
        <p className="text-slate-400 text-[16px] max-w-md mx-auto mb-10 relative leading-relaxed" style={{ fontFamily: "'DM Sans',sans-serif" }}>
          Join 12,000+ traders already using Corex Journal to validate, refine, and deploy winning strategies with confidence.
        </p>
        <div className="relative flex items-center justify-center gap-3">
          <button
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl font-bold text-white text-[15px]"
            style={{
              background: "linear-gradient(135deg,#eab308,#d97706)",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif"
            }}
          >
            <Icons.Play /> Run Your First Backtest
          </button>

          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-semibold text-[14px] text-slate-300 no-underline"
            style={{
              border: "1px solid rgba(255,255,255,.1)",
              background: "rgba(255,255,255,.04)",
              cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif"
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path
                fillRule="evenodd"
                d="M10.53 4.97a.75.75 0 0 1 0 1.06L5.31 11.25H21a.75.75 0 0 1 0 1.5H5.31l5.22 5.22a.75.75 0 1 1-1.06 1.06l-6.5-6.5a.75.75 0 0 1 0-1.06l6.5-6.5a.75.75 0 0 1 1.06 0Z"
                clipRule="evenodd"
              />
            </svg>
            Back to Home
          </a>
        </div>
      </section>

      <style>{`
        @keyframes pulse-dot {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:.4; transform:scale(1.3); }
        }
        .pulse-dot { animation: pulse-dot 1.8s ease-in-out infinite; }
        @media (max-width: 900px) {
          .grid-cols-3 { grid-template-columns: 1fr !important; }
          .grid-cols-2 { grid-template-columns: 1fr !important; }
          .grid-cols-6 { grid-template-columns: repeat(3,1fr) !important; }
        }
      `}</style>
    </div>
  )
}