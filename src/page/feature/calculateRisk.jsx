import { useEffect, useRef, useState, useCallback } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const Icons = {
    ArrowLeft: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 0 1 0 1.06L6.31 9.75h13.19a.75.75 0 0 1 0 1.5H6.31l4.72 4.72a.75.75 0 1 1-1.06 1.06l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
        </svg>
    ),
    ArrowRight: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
        </svg>
    ),
    Shield: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.705-3.079Z" clipRule="evenodd" />
        </svg>
    ),
    Calculator: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V18.75a3 3 0 0 1-3 3H6.75a3 3 0 0 1-3-3V5.507c0-1.47 1.073-2.756 2.57-2.93ZM7.5 11.25a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H8.25Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H8.25a.75.75 0 0 1-.75-.75v-.008Zm3-4.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75h-.008Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75V13.5Zm.75 1.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75h-.008Zm1.5-6a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75h-.008Zm-.75 3a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75h-.008a.75.75 0 0 1-.75-.75V13.5Zm3-1.5a.75.75 0 0 0 0 1.5h.008a.75.75 0 0 0 0-1.5h-.008Zm0 3a.75.75 0 0 0 0 1.5h.008a.75.75 0 0 0 0-1.5h-.008ZM9 7.5A.75.75 0 0 1 9.75 6.75h4.5a.75.75 0 0 1 0 1.5h-4.5A.75.75 0 0 1 9 7.5Z" clipRule="evenodd" />
        </svg>
    ),
    ChartBar: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z" />
        </svg>
    ),
    Target: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm0 8.625a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM6.375 12a5.625 5.625 0 1 1 11.25 0 5.625 5.625 0 0 1-11.25 0Z" clipRule="evenodd" />
        </svg>
    ),
    Scale: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M12 2.25a.75.75 0 0 1 .75.75v.756a49.106 49.106 0 0 1 9.152 1 .75.75 0 0 1-.152 1.485h-1.918l2.474 10.124a.75.75 0 0 1-.375.84A6.723 6.723 0 0 1 18.75 18a6.723 6.723 0 0 1-3.181-.795.75.75 0 0 1-.375-.84l2.474-10.124H12.75v13.28c1.293.076 2.534.343 3.697.776a.75.75 0 0 1-.262 1.453h-8.37a.75.75 0 0 1-.262-1.453c1.162-.433 2.404-.7 3.697-.775V6.24H6.332l2.474 10.124a.75.75 0 0 1-.375.84A6.723 6.723 0 0 1 5.25 18a6.723 6.723 0 0 1-3.181-.795.75.75 0 0 1-.375-.84L4.168 6.241H2.25a.75.75 0 0 1-.152-1.485 49.105 49.105 0 0 1 9.152-1V3a.75.75 0 0 1 .75-.75Zm4.878 13.543 1.872-7.662 1.872 7.662h-3.744Zm-9.756 0L5.25 8.131l-1.872 7.662h3.744Z" clipRule="evenodd" />
        </svg>
    ),
    Bolt: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.818a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clipRule="evenodd" />
        </svg>
    ),
    Bell: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z" clipRule="evenodd" />
        </svg>
    ),
    Info: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5A.75.75 0 0 0 12 9Z" clipRule="evenodd" />
        </svg>
    ),
}

function RiskInput({ label, value, onChange, prefix, suffix, placeholder, tooltip, step = "any", min = "0" }) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-widest text-slate-400" style={{ fontFamily: "'DM Sans',sans-serif" }}>{label}</label>
                {tooltip && (
                    <div className="group relative cursor-default" style={{ color: "rgba(100,116,139,.6)" }}>
                        <Icons.Info />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 px-2.5 py-1.5 rounded-lg text-[11px] text-slate-300 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50"
                            style={{ background: "rgba(15,12,0,.98)", border: "1px solid rgba(234,179,8,.2)", fontFamily: "'DM Sans',sans-serif" }}>
                            {tooltip}
                        </div>
                    </div>
                )}
            </div>
            <div className="relative flex items-center rounded-xl overflow-hidden" style={{ border: "1px solid rgba(234,179,8,.18)", background: "rgba(234,179,8,.04)" }}>
                {prefix && <span className="pl-3.5 text-[13px] font-bold text-slate-500 shrink-0" style={{ fontFamily: "'Syne',sans-serif" }}>{prefix}</span>}
                <input
                    type="number" value={value} onChange={e => onChange(e.target.value)}
                    placeholder={placeholder} step={step} min={min}
                    className="flex-1 bg-transparent px-3 py-3 text-[14px] font-bold text-slate-100 outline-none placeholder-slate-600"
                    style={{ fontFamily: "'Syne',sans-serif" }}
                />
                {suffix && <span className="pr-3.5 text-[12px] font-semibold text-slate-500 shrink-0" style={{ fontFamily: "'DM Sans',sans-serif" }}>{suffix}</span>}
            </div>
        </div>
    )
}

function ResultStat({ label, value, sub, color, large, statRef }) {
    return (
        <div ref={statRef} className="flex flex-col gap-1 p-4 rounded-2xl" style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.06)" }}>
            <p className="text-[10px] uppercase tracking-widest text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>{label}</p>
            <p className={`font-extrabold ${large ? "text-2xl" : "text-xl"}`} style={{ fontFamily: "'Syne',sans-serif", color: color || "#f1f5f9", letterSpacing: "-0.02em" }}>{value}</p>
            {sub && <p className="text-[11px] text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>{sub}</p>}
        </div>
    )
}

function RRBar({ rr }) {
    const clamp = Math.min(Math.max(rr, 0), 10)
    const pct = (clamp / 10) * 100
    const color = rr >= 2 ? "#10b981" : rr >= 1 ? "#f59e0b" : "#f43f5e"
    return (
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
                <span className="text-[11px] uppercase tracking-widest text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>Risk/Reward Ratio</span>
                <span className="text-[15px] font-extrabold" style={{ color, fontFamily: "'Syne',sans-serif" }}>{rr > 0 ? `1 : ${rr.toFixed(2)}` : "—"}</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,.06)" }}>
                <div className="h-2 rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${color},${color}aa)` }} />
            </div>
            <div className="flex justify-between text-[9px] uppercase tracking-widest text-slate-600" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                <span>Poor ({"<"}1)</span><span>Acceptable (1–2)</span><span>Ideal ({">"}2)</span>
            </div>
        </div>
    )
}

function PLChart({ scenarios }) {
    const absMax = Math.max(...scenarios.map(s => Math.abs(s.val)))
    return (
        <div className="flex flex-col gap-2">
            {scenarios.map((s, i) => {
                const pos = s.val >= 0
                const w = absMax > 0 ? (Math.abs(s.val) / absMax) * 100 : 0
                return (
                    <div key={i} className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-500 w-20 shrink-0" style={{ fontFamily: "'DM Sans',sans-serif" }}>{s.label}</span>
                        <div className="flex-1 flex items-center gap-0">
                            <div className="flex-1 flex justify-end">
                                {!pos && <div className="h-5 transition-all duration-700" style={{ width: `${w}%`, background: "rgba(244,63,94,.55)", borderRadius: "4px 0 0 4px" }} />}
                            </div>
                            <div className="w-px h-5 shrink-0" style={{ background: "rgba(255,255,255,.15)" }} />
                            <div className="flex-1">
                                {pos && s.val !== 0 && <div className="h-5 transition-all duration-700" style={{ width: `${w}%`, background: "rgba(16,185,129,.55)", borderRadius: "0 4px 4px 0" }} />}
                            </div>
                        </div>
                        <span className={`text-[12px] font-bold w-20 text-right tabular-nums ${pos ? (s.val === 0 ? "text-slate-500" : "text-emerald-400") : "text-rose-400"}`} style={{ fontFamily: "'DM Sans',sans-serif" }}>
                            {s.val === 0 ? "$0.00" : `${pos ? "+" : ""}$${Math.abs(s.val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}

function FeatureCard({ icon: Icon, title, desc, isCenter, cardRef }) {
    return (
        <div ref={cardRef} className="relative flex flex-col gap-4 rounded-2xl p-6 overflow-hidden cursor-default"
            style={{
                background: isCenter ? "linear-gradient(135deg,rgba(30,22,0,.98),rgba(20,14,0,.98))" : "rgba(10,8,2,.9)",
                border: isCenter ? "1px solid rgba(234,179,8,.32)" : "1px solid rgba(255,255,255,.07)",
            }}>
            {isCenter && <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%,rgba(234,179,8,.09) 0%,transparent 65%)" }} />}
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(234,179,8,.12)", border: "1px solid rgba(234,179,8,.25)", color: "#eab308" }}>
                <Icon />
            </div>
            <div>
                <p className="text-[15px] font-bold text-slate-100 mb-1.5" style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "-0.01em" }}>{title}</p>
                <p className="text-[13px] leading-relaxed text-slate-400" style={{ fontFamily: "'DM Sans',sans-serif" }}>{desc}</p>
            </div>
        </div>
    )
}

function RiskGauge({ riskPct }) {
  const needleRef = useRef(null)
  const prevAngle = useRef(180)

  const maxRisk = 5
  const clamp = Math.min(Math.max(riskPct, 0), maxRisk)

  const targetAngle = 180 + (clamp / maxRisk) * 180

  const color =
    riskPct <= 1 ? "#10b981" :
    riskPct <= 2 ? "#eab308" :
    riskPct <= 3 ? "#f59e0b" :
    riskPct <= 5 ? "#f97316" :
    "#f43f5e"

  const label =
    riskPct <= 1 ? "Conservative" :
    riskPct <= 2 ? "Moderate" :
    riskPct <= 3 ? "Aggressive" :
    riskPct <= 5 ? "High Risk" :
    "Extreme"

  const cx = 100
  const cy = 92
  const r = 68
  const needleLen = 55

  const point = (deg, radius = r) => {
    const rad = (deg * Math.PI) / 180
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    }
  }

  const arcPath = (startDeg, endDeg) => {
    const s = point(startDeg)
    const e = point(endDeg)
    return `M ${s.x} ${s.y} A ${r} ${r} 0 0 1 ${e.x} ${e.y}`
  }

  useEffect(() => {
    if (!needleRef.current) return

    const proxy = { angle: prevAngle.current }

    gsap.to(proxy, {
      angle: targetAngle,
      duration: 0.8,
      ease: "back.out(1.4)",
      onUpdate: () => {
        const p = point(proxy.angle, needleLen)
        needleRef.current.setAttribute("x2", p.x)
        needleRef.current.setAttribute("y2", p.y)
      },
      onComplete: () => {
        prevAngle.current = targetAngle
      },
    })
  }, [targetAngle])

  const init = point(180, needleLen)

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 200 120" width="190" height="110" style={{ overflow: "visible" }}>
        <path
          d={arcPath(180, 360)}
          fill="none"
          stroke="rgba(255,255,255,.08)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {[
          { color: "#10b981", start: 180, end: 225 },
          { color: "#eab308", start: 225, end: 270 },
          { color: "#f97316", start: 270, end: 315 },
          { color: "#f43f5e", start: 315, end: 360 },
        ].map((seg, i) => (
          <path
            key={i}
            d={arcPath(seg.start, seg.end)}
            fill="none"
            stroke={seg.color}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.55"
          />
        ))}

        <line
          ref={needleRef}
          x1={cx}
          y1={cy}
          x2={init.x}
          y2={init.y}
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />

        <circle cx={cx} cy={cy} r="5" fill={color} />
        <circle cx={cx} cy={cy} r="9" fill="none" stroke={color} strokeWidth="1.5" opacity="0.35" />
      </svg>

      <div className="text-center -mt-2">
        <p className="text-xl font-extrabold" style={{ color, fontFamily: "'Syne',sans-serif" }}>
          {riskPct > 0 ? `${riskPct.toFixed(2)}%` : "—"}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color }}>
          {label}
        </p>
      </div>
    </div>
  )
}

export default function CalculateRiskPage() {
    const pageRef         = useRef(null)
    const heroLabelRef    = useRef(null)
    const heroTitleRef    = useRef(null)
    const heroSubRef      = useRef(null)
    const heroBadgeRef    = useRef(null)
    const orb1Ref         = useRef(null)
    const orb2Ref         = useRef(null)
    const calcCardRef     = useRef(null)
    const sectionLabelRef = useRef(null)
    const sectionTitleRef = useRef(null)
    const cardRefs        = useRef([])
    const metricsRef      = useRef(null)
    const metricItemRefs  = useRef([])
    const resultRefs      = useRef([])
    const glowRef         = useRef(null)
    const backBtnRef      = useRef(null)

    const [accountSize, setAccountSize] = useState("10000")
    const [riskPercent, setRiskPercent] = useState("2")
    const [entryPrice,  setEntryPrice]  = useState("42500")
    const [stopLoss,    setStopLoss]    = useState("41000")
    const [takeProfit,  setTakeProfit]  = useState("46500")
    const [leverage,    setLeverage]    = useState("1")
    const [tradeDir,    setTradeDir]    = useState("long")

    const compute = useCallback(() => {
        const acc   = parseFloat(accountSize) || 0
        const rPct  = parseFloat(riskPercent) || 0
        const entry = parseFloat(entryPrice)  || 0
        const sl    = parseFloat(stopLoss)    || 0
        const tp    = parseFloat(takeProfit)  || 0
        const lev   = Math.max(parseFloat(leverage) || 1, 1)

        if (!acc || !entry || !sl || entry === sl) return null

        const riskAmt      = (acc * rPct) / 100
        const slDist       = Math.abs(entry - sl)
        const slPct        = (slDist / entry) * 100
        const positionSize = (riskAmt / slDist) * entry
        const positionLev  = positionSize * lev
        const units        = riskAmt / slDist
        const tpDist       = tp ? Math.abs(tp - entry) : 0
        const tpPct        = tp ? (tpDist / entry) * 100 : 0
        const rr           = tpDist > 0 ? tpDist / slDist : 0
        const potProfit    = tp ? units * tpDist : 0
        const potLoss      = riskAmt

        const scenarios = [
            { label: "-3x SL",   val: -(potLoss * 3) },
            { label: "-2x SL",   val: -(potLoss * 2) },
            { label: "Stop Loss",val: -potLoss        },
            { label: "Breakeven",val: 0               },
            { label: "1x TP",    val: potProfit       },
            { label: "2x TP",    val: potProfit * 2   },
        ]

        return { riskAmt, positionSize, positionLev, units, slPct, tpPct, rr, potProfit, potLoss, scenarios }
    }, [accountSize, riskPercent, entryPrice, stopLoss, takeProfit, leverage])

    const result   = compute()
    const rPctNum  = parseFloat(riskPercent) || 0

    useEffect(() => {
        if (!result) return
        resultRefs.current.forEach((r, i) => {
            if (!r) return
            gsap.fromTo(r, { opacity: 0.4, y: 4 }, { opacity: 1, y: 0, duration: 0.3, delay: i * 0.04, ease: "power2.out" })
        })
        if (glowRef.current) {
            gsap.fromTo(glowRef.current, { opacity: 0.08 }, { opacity: 0.22, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" })
        }
    }, [result])

    const features = [
        { icon: Icons.Calculator, title: "Instant Position Sizing",  desc: "Enter your account size and risk % — get exact position size, units, and dollar risk in milliseconds.",          isCenter: false },
        { icon: Icons.Target,     title: "Stop-Loss Analysis",       desc: "Visualize your stop-loss distance as % and dollars. Understand exactly how much you're risking per trade.",         isCenter: true  },
        { icon: Icons.ChartBar,   title: "P&L Projections",          desc: "See your potential profit, loss, and breakeven across multiple scenarios — all driven by live input data.",          isCenter: false },
        { icon: Icons.Scale,      title: "Risk/Reward Calculator",   desc: "Instantly compute your R:R ratio with color-coded quality grades. Filters out poor setups before you enter.",       isCenter: false },
        { icon: Icons.Bolt,       title: "Leverage Simulation",      desc: "Factor in leverage to see true notional exposure. Know your liquidation risk before sizing up.",                    isCenter: true  },
        { icon: Icons.Bell,       title: "Risk Limit Alerts",        desc: "Set max risk-per-trade thresholds. Get warned when a setup exceeds your personal risk management rules.",           isCenter: false },
    ]

    const metrics = [
        { val: "<10ms",  label: "Calculation Speed" },
        { val: "6+",     label: "P&L Scenarios"     },
        { val: "100%",   label: "Offline Capable"   },
        { val: "1–125x", label: "Leverage Range"    },
        { val: "Any",    label: "Asset Class"       },
        { val: "Free",   label: "Always"            },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orb1Ref.current, { y: -55, x: 28,  duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(orb2Ref.current, { y: 38,  x: -22, duration: 8,  repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 })

            const bb = backBtnRef.current
            if (bb) {
                bb.addEventListener("mouseenter", () => gsap.to(bb, { x: -3, scale: 1.05, duration: 0.2, ease: "power2.out" }))
                bb.addEventListener("mouseleave", () => gsap.to(bb, { x: 0,  scale: 1,    duration: 0.25, ease: "power2.inOut" }))
            }

            const tl = gsap.timeline({ delay: 0.1 })
            tl.fromTo(backBtnRef.current,  { opacity: 0, x: -12 },             { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" })
              .fromTo(heroLabelRef.current, { opacity: 0, y: -14, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" }, "-=0.2")
              .fromTo(heroTitleRef.current, { opacity: 0, y: 44, skewX: -2 },   { opacity: 1, y: 0, skewX: 0, duration: 0.9, ease: "power4.out" }, "-=0.25")
              .fromTo(heroSubRef.current,   { opacity: 0, y: 22 },              { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, "-=0.5")
              .fromTo(heroBadgeRef.current?.children ?? [], { opacity: 0, y: 10, scale: .9 }, { opacity: 1, y: 0, scale: 1, stagger: .09, duration: 0.4, ease: "back.out(1.3)" }, "-=0.3")
              .fromTo(calcCardRef.current,  { opacity: 0, y: 40, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }, "-=0.4")

            ScrollTrigger.create({
                trigger: sectionLabelRef.current, start: "top 85%", once: true,
                onEnter: () => gsap.timeline()
                    .fromTo(sectionLabelRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" })
                    .fromTo(sectionTitleRef.current, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .7, ease: "power4.out" }, "-=.35")
            })

            ScrollTrigger.create({
                trigger: cardRefs.current[0], start: "top 83%", once: true,
                onEnter: () => gsap.fromTo(cardRefs.current,
                    { opacity: 0, y: 44, scale: .93 },
                    { opacity: 1, y: 0, scale: 1, stagger: { amount: .5, from: "center" }, duration: .6, ease: "back.out(1.4)" }
                )
            })

            cardRefs.current.forEach(c => {
                if (!c) return
                c.addEventListener("mouseenter", () => gsap.to(c, { y: -5, scale: 1.02, duration: .22, ease: "power2.out" }))
                c.addEventListener("mouseleave", () => gsap.to(c, { y: 0,  scale: 1,    duration: .28, ease: "power2.inOut" }))
            })

            ScrollTrigger.create({
                trigger: metricsRef.current, start: "top 84%", once: true,
                onEnter: () => gsap.fromTo(metricItemRefs.current,
                    { opacity: 0, y: 22, scale: .93 },
                    { opacity: 1, y: 0, scale: 1, stagger: .07, duration: .5, ease: "back.out(1.5)" }
                )
            })
        }, pageRef)
        return () => ctx.revert()
    }, [])

    const fmt  = (n, dec = 2) => n != null ? n.toLocaleString(undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec }) : "—"
    const fmtU = (n, dec = 4) => n != null ? n.toFixed(dec) : "—"

    return (
        <div ref={pageRef} className="min-h-screen" style={{ background: "#080600", fontFamily: "'DM Sans',sans-serif" }}>

            <section className="relative flex flex-col items-center overflow-hidden px-6 pb-16" style={{ paddingTop: 72 }}>

                <div ref={orb1Ref} className="absolute pointer-events-none" style={{ width: 900, height: 900, borderRadius: "50%", top: "-28%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(234,179,8,.13) 0%,transparent 65%)", filter: "blur(90px)" }} />
                <div ref={orb2Ref} className="absolute pointer-events-none" style={{ width: 500, height: 500, borderRadius: "50%", bottom: "5%", right: "-8%", background: "radial-gradient(circle,rgba(244,63,94,.08) 0%,transparent 70%)", filter: "blur(60px)" }} />
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: .023, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
                <div ref={heroLabelRef} className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6" style={{ border: "1px solid rgba(234,179,8,.25)", background: "rgba(234,179,8,.06)", opacity: 0 }}>
                    <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "#eab308" }} />
                    <span className="text-[10px] text-yellow-200 font-semibold tracking-[.22em] uppercase">Risk Calculator</span>
                </div>

                <h1 ref={heroTitleRef} className="relative z-10 text-center mb-4" style={{ fontFamily: "'Syne',sans-serif", opacity: 0 }}>
                    <span className="block font-extrabold text-white" style={{ fontSize: "clamp(38px,6vw,78px)", lineHeight: 1.07, letterSpacing: "-0.025em" }}>Know Your Risk.</span>
                    <span className="block font-extrabold" style={{ fontSize: "clamp(38px,6vw,78px)", lineHeight: 1.07, letterSpacing: "-0.025em", backgroundImage: "linear-gradient(135deg,#fde68a 0%,#f59e0b 45%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Before You Trade.</span>
                </h1>

                <p ref={heroSubRef} className="relative z-10 text-center max-w-[540px] mb-8" style={{ fontSize: "clamp(14px,1.7vw,17px)", color: "rgba(148,163,184,1)", lineHeight: 1.78, opacity: 0 }}>
                    Calculate trading risk instantly with <strong style={{ color: "#fde68a" }}>advanced position sizing</strong>, stop-loss analysis, and profit/loss projections designed for smarter risk management.
                </p>
                <div ref={heroBadgeRef} className="relative z-10 flex flex-wrap gap-2.5 justify-center mb-10">
                    {["Instant Calculation", "Position Sizing", "R:R Analysis", "P&L Scenarios"].map((b, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ border: "1px solid rgba(255,255,255,.06)", background: "rgba(255,255,255,.03)" }}>
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#eab308" }} />
                            <span className="text-[11px] text-slate-400 font-medium">{b}</span>
                        </div>
                    ))}
                </div>
                <div ref={calcCardRef} className="relative z-10 w-full max-w-5xl rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(234,179,8,.17)", background: "rgba(8,6,0,.9)", backdropFilter: "blur(24px)", opacity: 0 }}>
                    <div className="flex items-center justify-between px-7 py-4 border-b" style={{ borderColor: "rgba(234,179,8,.1)" }}>
                        <div className="flex items-center gap-3">
                            <div className="flex gap-1.5">
                                {["#f43f5e","#f59e0b","#10b981"].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
                            </div>
                            <span className="text-[12px] text-slate-400 font-medium">Risk Calculator · Live</span>
                        </div>
                        <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,.08)" }}>
                            {["long","short"].map(d => (
                                <button key={d} onClick={() => setTradeDir(d)}
                                    className="px-5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all duration-200"
                                    style={{
                                        background: tradeDir === d ? (d === "long" ? "rgba(16,185,129,.18)" : "rgba(244,63,94,.18)") : "transparent",
                                        color: tradeDir === d ? (d === "long" ? "#10b981" : "#f43f5e") : "rgba(100,116,139,.8)",
                                        cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
                                    }}>
                                    {d === "long" ? "▲ Long" : "▼ Short"}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid" style={{ gridTemplateColumns: "1fr 1px 1fr 1px 320px" }}>
                        <div className="p-7 flex flex-col gap-5">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-1">Position Parameters</p>
                            <RiskInput label="Account Size"   value={accountSize}  onChange={setAccountSize}  prefix="$"  placeholder="10000" tooltip="Total trading capital available" />
                            <RiskInput label="Risk Per Trade" value={riskPercent}  onChange={setRiskPercent}  suffix="%"  placeholder="2"     step="0.1" tooltip="% of account willing to lose. 1–2% is standard." />
                            <div className="w-full h-px" style={{ background: "rgba(234,179,8,.08)" }} />
                            <RiskInput label="Entry Price"    value={entryPrice}   onChange={setEntryPrice}   prefix="$"  placeholder="42500" tooltip="Price at which you plan to enter the trade" />
                            <RiskInput label="Stop Loss"      value={stopLoss}     onChange={setStopLoss}     prefix="$"  placeholder="41000" tooltip="Price where you exit if trade moves against you" />
                            <RiskInput label="Take Profit"    value={takeProfit}   onChange={setTakeProfit}   prefix="$"  placeholder="46500" tooltip="Target price for closing the trade in profit" />
                            <div className="w-full h-px" style={{ background: "rgba(234,179,8,.08)" }} />
                            <RiskInput label="Leverage"       value={leverage}     onChange={setLeverage}     suffix="x"  placeholder="1"     step="0.5" min="1" tooltip="Leverage multiplier. Use 1x for spot trading." />
                        </div>

                        <div style={{ background: "rgba(234,179,8,.07)" }} />
                        <div className="p-7 flex flex-col gap-5">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mb-1">Position Summary</p>

                            <div className="flex justify-center py-1">
                                <RiskGauge riskPct={rPctNum} />
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                <ResultStat statRef={el => resultRefs.current[0] = el} label="Dollar Risk"      value={result ? `$${fmt(result.riskAmt)}`       : "—"} sub="Max loss on trade"    color="#f43f5e" large />
                                <ResultStat statRef={el => resultRefs.current[1] = el} label="Potential Profit" value={result ? `$${fmt(result.potProfit)}`      : "—"} sub="At take profit"       color="#10b981" large />
                                <ResultStat statRef={el => resultRefs.current[2] = el} label="Position Size"    value={result ? `$${fmt(result.positionSize, 0)}`: "—"} sub="Notional value" />
                                <ResultStat statRef={el => resultRefs.current[3] = el} label="Units / Qty"      value={result ? fmtU(result.units)               : "—"} sub="Shares / contracts" />
                                <ResultStat statRef={el => resultRefs.current[4] = el} label="SL Distance"      value={result ? `${fmt(result.slPct, 2)}%`       : "—"} sub="% from entry" />
                                <ResultStat statRef={el => resultRefs.current[5] = el} label="TP Distance"      value={result ? `${fmt(result.tpPct, 2)}%`       : "—"} sub="% from entry" />
                            </div>

                            {result && parseFloat(leverage) > 1 && (
                                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl" style={{ background: "rgba(249,115,22,.08)", border: "1px solid rgba(249,115,22,.2)" }}>
                                    <span style={{ color: "#f97316", fontSize: 14 }}>⚠</span>
                                    <div>
                                        <p className="text-[11px] font-bold text-orange-400" style={{ fontFamily: "'DM Sans',sans-serif" }}>Leveraged Exposure: ${fmt(result.positionLev, 0)}</p>
                                        <p className="text-[10px] text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>True notional at {leverage}x leverage</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={{ background: "rgba(234,179,8,.07)" }} />
                        <div className="p-7 flex flex-col gap-6 relative overflow-hidden">
                            <div ref={glowRef} className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 30%,rgba(234,179,8,.08) 0%,transparent 70%)", opacity: 0.12 }} />

                            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Risk / Reward</p>
                            <RRBar rr={result?.rr || 0} />

                            <div className="w-full h-px" style={{ background: "rgba(234,179,8,.08)" }} />

                            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">P&L Scenarios</p>
                            {result
                                ? <PLChart scenarios={result.scenarios} />
                                : <p className="text-[12px] text-slate-600 italic" style={{ fontFamily: "'DM Sans',sans-serif" }}>Fill in the inputs to see scenarios</p>
                            }

                            <div className="w-full h-px" style={{ background: "rgba(234,179,8,.08)" }} />

                            <div className="p-3.5 rounded-xl" style={{ background: "rgba(234,179,8,.06)", border: "1px solid rgba(234,179,8,.15)" }}>
                                <p className="text-[11px] font-bold text-yellow-400 mb-1" style={{ fontFamily: "'DM Sans',sans-serif" }}>Pro Tip</p>
                                <p className="text-[11px] text-slate-500 leading-relaxed" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                                    {result && result.rr >= 2
                                        ? `Great setup! R:R of 1:${result.rr.toFixed(1)} means you only need ${(100 / (1 + result.rr)).toFixed(0)}%+ win rate to be profitable.`
                                        : result && result.rr > 0
                                            ? "Aim for at least 1:2 R:R. Move your take profit further or tighten the stop loss."
                                            : "Add a take profit price to calculate your R:R and see full P&L scenarios."}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 border-t" style={{ borderColor: "rgba(234,179,8,.08)" }}>
                        {[
                            { l: "Risk/Reward",    v: result ? `1 : ${result.rr.toFixed(2)}` : "—" },
                            { l: "Breakeven Wins", v: result && result.rr > 0 ? `${(100 / (1 + result.rr)).toFixed(1)}%` : "—" },
                            { l: "Effective Lev.", v: result ? `${leverage}x` : "—" },
                            { l: "Risk Rating",    v: rPctNum <= 1 ? "Low ✓" : rPctNum <= 2 ? "Standard ✓" : rPctNum <= 3 ? "Elevated !" : "High !!" },
                        ].map((s, i) => (
                            <div key={i} className="px-5 py-3.5 text-center" style={{ borderRight: i < 3 ? "1px solid rgba(234,179,8,.06)" : "none" }}>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5" style={{ fontFamily: "'DM Sans',sans-serif" }}>{s.l}</p>
                                <p className="text-[14px] font-bold text-slate-200" style={{ fontFamily: "'Syne',sans-serif" }}>{s.v}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
                    <div className="w-px h-9" style={{ background: "linear-gradient(to bottom,rgba(234,179,8,.6),transparent)" }} />
                    <span className="text-[10px] tracking-[.15em] uppercase" style={{ color: "rgba(234,179,8,.6)" }}>scroll</span>
                </div>
            </section>
            <section ref={metricsRef} className="py-14 px-6" style={{ background: "rgba(234,179,8,.03)", borderTop: "1px solid rgba(234,179,8,.1)", borderBottom: "1px solid rgba(234,179,8,.1)" }}>
                <div className="max-w-5xl mx-auto grid grid-cols-6 gap-px">
                    {metrics.map((m, i) => (
                        <div key={i} ref={el => metricItemRefs.current[i] = el} className="text-center py-4 px-3" style={{ borderRight: i < metrics.length - 1 ? "1px solid rgba(234,179,8,.1)" : "none", opacity: 0 }}>
                            <p className="font-extrabold mb-1.5 text-yellow-200" style={{ fontSize: "clamp(20px,2.2vw,30px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>{m.val}</p>
                            <p className="text-[11px] uppercase tracking-widest text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>{m.label}</p>
                        </div>
                    ))}
                </div>
            </section>
            <section className="relative py-28 px-6" style={{ background: "#080600" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: .018, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
                <div className="max-w-5xl mx-auto">
                    <p ref={sectionLabelRef} className="text-center text-[11px] font-semibold uppercase tracking-[.25em] mb-3.5" style={{ color: "#f59e0b", opacity: 0 }}>What's Inside</p>
                    <h2 ref={sectionTitleRef} className="text-center font-extrabold text-white mb-20 leading-tight" style={{ fontSize: "clamp(28px,4vw,50px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", opacity: 0 }}>
                        Every Tool for<br />Disciplined Risk Management
                    </h2>
                    <div className="grid grid-cols-3 gap-3.5 mb-3.5">
                        {features.slice(0,3).map((f,i) => <FeatureCard key={i} {...f} isCenter={i===1} cardRef={el => cardRefs.current[i] = el} />)}
                    </div>
                    <div className="grid grid-cols-3 gap-3.5">
                        {features.slice(3).map((f,i) => <FeatureCard key={i+3} {...f} isCenter={i===1} cardRef={el => cardRefs.current[i+3] = el} />)}
                    </div>
                </div>
            </section>
            <section className="py-28 px-6 text-center relative overflow-hidden" style={{ background: "rgba(5,4,0,.8)", borderTop: "1px solid rgba(234,179,8,.08)" }}>
                <div className="absolute pointer-events-none" style={{ width: 700, height: 700, borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(234,179,8,.08) 0%,transparent 65%)", filter: "blur(80px)" }} />
                <p className="text-[11px] font-semibold uppercase tracking-[.25em] mb-4 relative" style={{ color: "#f59e0b" }}>Get Started</p>
                <h2 className="font-extrabold text-white mb-5 relative leading-tight" style={{ fontSize: "clamp(28px,4.5vw,52px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.025em" }}>
                    Trade Smarter.<br />Risk Less.
                </h2>
                <p className="text-slate-400 text-[16px] max-w-md mx-auto mb-10 relative leading-relaxed" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                    Join 12,000+ traders using Corex Journal to calculate risk, size positions, and protect capital on every single trade.
                </p>
                <div className="relative flex items-center justify-center gap-3">
                    <button className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl font-bold text-white text-[15px]"
                        style={{ background: "linear-gradient(135deg,#eab308,#d97706)", border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                        <Icons.Shield /> Start Calculating Now
                    </button>
                    <a href="/" className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl font-semibold text-[14px] text-slate-300 no-underline"
                        style={{ border: "1px solid rgba(255,255,255,.1)", background: "rgba(255,255,255,.04)", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                        <Icons.ArrowLeft /> Back to Home
                    </a>
                </div>
            </section>

            <style>{`
                @keyframes pulse-dot {
                    0%,100% { opacity:1; transform:scale(1); }
                    50%      { opacity:.4; transform:scale(1.3); }
                }
                .pulse-dot { animation: pulse-dot 1.8s ease-in-out infinite; }
                input[type=number]::-webkit-inner-spin-button,
                input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
                input[type=number] { -moz-appearance: textfield; }
                @media (max-width: 900px) {
                    .grid-cols-3 { grid-template-columns: 1fr !important; }
                    .grid-cols-6 { grid-template-columns: repeat(3,1fr) !important; }
                }
            `}</style>
        </div>
    )
}