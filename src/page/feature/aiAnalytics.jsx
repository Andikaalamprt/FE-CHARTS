import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const HeroIcon = ({ path, size = 20 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
        strokeWidth={1.5} stroke="currentColor" width={size} height={size}>
        <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
)

const ICONS = {
    prediction: "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M12 6.75v6m3-3H9",
    report: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z",
    automation: "M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    realtime: "m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z",
    pattern: "M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z",
    decision: "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z",
    arrow: "M17 8l4 4m0 0l-4 4m4-4H3",
}

function NeuralOrb({ size = 260 }) {
    const orbRef = useRef(null)
    const ring1 = useRef(null)
    const ring2 = useRef(null)
    const ring3 = useRef(null)
    const nodeRefs = useRef([])
    const pulseRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orbRef.current, { rotateY: 360, duration: 18, repeat: -1, ease: "none" })
            gsap.to(orbRef.current, { rotateX: "+=20", duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(ring1.current, { rotate: 360, duration: 10, repeat: -1, ease: "none" })
            gsap.to(ring2.current, { rotate: -360, duration: 14, repeat: -1, ease: "none" })
            gsap.to(ring3.current, { rotate: 360, duration: 20, repeat: -1, ease: "none" })
            gsap.to(pulseRef.current, { scale: 1.35, opacity: 0, duration: 2, repeat: -1, ease: "power2.out" })
            nodeRefs.current.forEach((n, i) => {
                if (!n) return
                gsap.to(n, { scale: 1.6, opacity: 1, duration: 0.9 + i * 0.15, repeat: -1, yoyo: true, delay: i * 0.4, ease: "sine.inOut" })
            })
        })
        return () => ctx.revert()
    }, [])

    const nodes = Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return { x: Math.cos(a) * (size * 0.38), y: Math.sin(a) * (size * 0.38) }
    })

    return (
        <div className="relative flex items-center justify-center" style={{ width: size * 2.2, height: size * 2.2 }}>
            <div className="absolute rounded-full pointer-events-none"
                style={{ width: size * 1.8, height: size * 1.8, background: "radial-gradient(circle,rgba(234,179,8,.18) 0%,transparent 70%)", filter: "blur(50px)" }} />

            <div ref={ring1} className="absolute rounded-full pointer-events-none border border-dashed"
                style={{ width: size * 1.9, height: size * 1.9, borderColor: "rgba(234,179,8,.14)" }} />
            <div ref={ring2} className="absolute rounded-full pointer-events-none border"
                style={{ width: size * 1.5, height: size * 1.5, borderColor: "rgba(251,146,60,.1)" }} />
            <div ref={ring3} className="absolute rounded-full pointer-events-none border border-dashed"
                style={{ width: size * 1.15, height: size * 1.15, borderColor: "rgba(234,179,8,.08)" }} />
            <div ref={pulseRef} className="absolute rounded-full pointer-events-none"
                style={{ width: size * 0.65, height: size * 0.65, background: "radial-gradient(circle,rgba(234,179,8,.25) 0%,transparent 80%)", opacity: 0.6 }} />
            {nodes.map((n, i) => (
                <div key={i} ref={el => nodeRefs.current[i] = el}
                    className="absolute rounded-full pointer-events-none"
                    style={{ width: 6 + (i % 3) * 2, height: 6 + (i % 3) * 2, background: i % 2 === 0 ? "rgba(234,179,8,.85)" : "rgba(251,146,60,.65)", left: "50%", top: "50%", transform: `translate(calc(-50% + ${n.x}px), calc(-50% + ${n.y}px))`, opacity: 0.5 }} />
            ))}
            <div ref={orbRef} className="relative" style={{ width: size, height: size, transformStyle: "preserve-3d", transform: "rotateX(10deg) rotateY(30deg)" }}>
                {[0, 30, 60, 90, 120, 150].map((deg, i) => (
                    <div key={i} className="absolute inset-0 rounded-full"
                        style={{
                            background: `conic-gradient(from ${deg}deg, rgba(234,179,8,${0.04 + i * 0.015}), rgba(180,100,0,${0.02 + i * 0.01}), rgba(234,179,8,${0.04 + i * 0.015}))`,
                            border: `1px solid rgba(234,179,8,${0.06 + i * 0.02})`,
                            transform: `rotateY(${deg * 3}deg) rotateX(${deg}deg)`,
                        }} />
                ))}
                <div className="absolute inset-0 rounded-full flex items-center justify-center">
                    <div className="rounded-full" style={{ width: "50%", height: "50%", background: "radial-gradient(circle,rgba(253,230,138,.5) 0%,rgba(234,179,8,.1) 60%,transparent 100%)" }} />
                </div>
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 260 260" style={{ opacity: 0.18 }}>
                    <ellipse cx="130" cy="130" rx="128" ry="40" fill="none" stroke="#eab308" strokeWidth="0.8" />
                    <ellipse cx="130" cy="130" rx="128" ry="80" fill="none" stroke="#eab308" strokeWidth="0.5" />
                    <ellipse cx="130" cy="130" rx="40" ry="128" fill="none" stroke="#eab308" strokeWidth="0.8" />
                    <ellipse cx="130" cy="130" rx="80" ry="128" fill="none" stroke="#eab308" strokeWidth="0.5" />
                    <circle cx="130" cy="130" r="128" fill="none" stroke="#eab308" strokeWidth="0.8" />
                </svg>
            </div>
        </div>
    )
}

function MetricTicker({ label, value, unit, trend, color }) {
    const c = color === "green"
        ? { text: "#10b981", bg: "rgba(16,185,129,.1)", dot: "#10b981" }
        : color === "red"
            ? { text: "#f43f5e", bg: "rgba(244,63,94,.1)", dot: "#f43f5e" }
            : { text: "#eab308", bg: "rgba(234,179,8,.1)", dot: "#eab308" }
    return (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)" }}>
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.dot, boxShadow: `0 0 6px ${c.dot}` }} />
            <div className="flex-1 min-w-0">
                <p className="text-xs truncate" style={{ color: "rgba(100,116,139,1)", fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</p>
                <p className="text-base font-bold" style={{ color: "#f1f5f9", fontFamily: "'Inter', sans-serif" }}>{value}<span className="text-xs font-normal ml-1" style={{ color: "rgba(148,163,184,.7)" }}>{unit}</span></p>
            </div>
            <span className="text-xs font-semibold px-2 py-1 rounded-md" style={{ color: c.text, background: c.bg, fontFamily: "'DM Sans',sans-serif" }}>{trend}</span>
        </div>
    )
}

function AnalyticsCard({ iconKey, title, desc, badge, isHighlight, cardRef }) {
    return (
        <div ref={cardRef} className="relative flex flex-col gap-4 rounded-2xl p-7 overflow-hidden"
            style={{
                background: isHighlight ? "linear-gradient(135deg,rgba(30,22,0,.98),rgba(18,13,0,.98))" : "rgba(10,8,2,.88)",
                border: `1px solid ${isHighlight ? "rgba(234,179,8,.38)" : "rgba(255,255,255,.07)"}`,
                opacity: 0,
                transform: "translateY(48px)",
            }}>
            {isHighlight && <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%,rgba(234,179,8,.1) 0%,transparent 65%)" }} />}
            {badge && (
                <span className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "rgba(234,179,8,.12)", color: "#fde68a", border: "1px solid rgba(234,179,8,.25)", fontFamily: "'DM Sans',sans-serif" }}>
                    {badge}
                </span>
            )}
            <div className="flex items-center justify-center rounded-2xl flex-shrink-0"
                style={{ width: 48, height: 48, background: isHighlight ? "rgba(234,179,8,.15)" : "rgba(234,179,8,.07)", border: "1px solid rgba(234,179,8,.2)", color: "#fde68a" }}>
                <HeroIcon path={ICONS[iconKey]} size={22} />
            </div>
            <div>
                <p className="font-bold mb-2" style={{ fontSize: 16, color: "#f1f5f9", fontFamily: "'Inter', sans-serif", letterSpacing: "-0.01em" }}>{title}</p>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(148,163,184,.85)", fontFamily: "'DM Sans',sans-serif" }}>{desc}</p>
            </div>
        </div>
    )
}

function AnimatedChart() {
    const barRefs = useRef([])
    const lineRef = useRef(null)
    const containerRef = useRef(null)

    const bars = [
        { h: 40, label: "Jan", val: "2.4M" },
        { h: 65, label: "Feb", val: "3.9M" },
        { h: 52, label: "Mar", val: "3.1M" },
        { h: 80, label: "Apr", val: "4.8M" },
        { h: 70, label: "May", val: "4.2M" },
        { h: 95, label: "Jun", val: "5.7M" },
        { h: 85, label: "Jul", val: "5.1M" },
    ]

    useEffect(() => {
        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
            onEnter: () => {
                gsap.fromTo(barRefs.current,
                    { scaleY: 0, transformOrigin: "bottom" },
                    { scaleY: 1, duration: 0.8, stagger: 0.08, ease: "back.out(1.2)" }
                )
            }
        })
    }, [])

    return (
        <div ref={containerRef} className="relative rounded-2xl p-6 overflow-hidden"
            style={{ background: "rgba(10,8,2,.92)", border: "1px solid rgba(234,179,8,.15)" }}>
            <div className="flex items-start justify-between mb-6">
                <div>
                    <p className="text-xs font-semibold mb-1" style={{ color: "#f59e0b", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif" }}>Revenue Forecast</p>
                    <p className="text-3xl font-bold" style={{ color: "#fde68a", fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em" }}>$32.4M</p>
                    <p className="text-xs mt-1" style={{ color: "rgba(148,163,184,.6)", fontFamily: "'DM Sans',sans-serif" }}>Predicted Q3 2025 · <span style={{ color: "#10b981" }}>↑ 18.4%</span></p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.2)" }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10b981", boxShadow: "0 0 4px #10b981" }} />
                    <span className="text-xs font-semibold" style={{ color: "#10b981", fontFamily: "'DM Sans',sans-serif" }}>Live Model</span>
                </div>
            </div>

            <div className="flex items-end gap-2" style={{ height: 120 }}>
                {bars.map((b, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                        <div ref={el => barRefs.current[i] = el} className="w-full rounded-t-md"
                            style={{
                                height: `${b.h}%`,
                                background: i === 5
                                    ? "linear-gradient(to top,#d97706,#eab308)"
                                    : "linear-gradient(to top,rgba(180,100,0,.6),rgba(234,179,8,.35))",
                                border: i === 5 ? "1px solid rgba(234,179,8,.5)" : "1px solid rgba(234,179,8,.15)",
                            }} />
                        <span className="text-xs" style={{ color: "rgba(100,116,139,.8)", fontFamily: "'DM Sans',sans-serif" }}>{b.label}</span>
                    </div>
                ))}
            </div>

            <div className="absolute bottom-4 right-5">
                <span className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(234,179,8,.08)", color: "rgba(234,179,8,.5)", fontFamily: "'DM Sans',sans-serif" }}>AI Generated</span>
            </div>
        </div>
    )
}

function InsightItem({ icon, title, time, badge, badgeColor }) {
    const c = {
        amber: { text: "#fbbf24", bg: "rgba(251,191,36,.1)" },
        green: { text: "#10b981", bg: "rgba(16,185,129,.1)" },
        red: { text: "#f43f5e", bg: "rgba(244,63,94,.1)" },
    }[badgeColor]

    return (
        <div className="flex items-start gap-3 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(234,179,8,.08)", border: "1px solid rgba(234,179,8,.15)", color: "#fde68a" }}>
                <HeroIcon path={ICONS[icon]} size={15} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm" style={{ color: "#e2e8f0", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.5 }}>{title}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(100,116,139,.7)", fontFamily: "'DM Sans',sans-serif" }}>{time}</p>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md flex-shrink-0" style={{ color: c.text, background: c.bg, fontFamily: "'DM Sans',sans-serif" }}>{badge}</span>
        </div>
    )
}

export default function AIAnalyticsPage() {
    const pageRef = useRef(null)
    const badgeRef = useRef(null)
    const titleRef = useRef(null)
    const subRef = useRef(null)
    const ctaRef = useRef(null)
    const orbWrapRef = useRef(null)
    const tickersRef = useRef(null)
    const orb1Ref = useRef(null)
    const orb2Ref = useRef(null)
    const orb3Ref = useRef(null)
    const sectionHeadRef = useRef(null)
    const cardRefs = useRef([])
    const dashboardRef = useRef(null)
    const metricsRowRef = useRef(null)
    const metricNumRefs = useRef([])
    const [count, setCount] = useState({ a: 0, b: 0, c: 0, d: 0 })

    const features = [
        { iconKey: "realtime", title: "Real-Time Predictions", desc: "ML models process live data streams with sub-second inference — surfacing opportunities before conventional tools detect them.", badge: null, isHighlight: false },
        { iconKey: "report", title: "Intelligent Reports", desc: "Auto-generated executive reports synthesizing hundreds of signals into concise, narrative-driven insights your team can act on instantly.", badge: "New", isHighlight: true },
        { iconKey: "automation", title: "Automated Decisions", desc: "Define rule sets and thresholds — let the AI trigger automated workflows, alerts, and portfolio rebalancing without human latency.", badge: null, isHighlight: false },
        { iconKey: "pattern", title: "Pattern Recognition", desc: "Deep pattern libraries built on billions of historical data points, detecting recurring formations with statistical precision.", badge: null, isHighlight: false },
        { iconKey: "prediction", title: "Predictive Modeling", desc: "Forward-looking simulations powered by ensemble models — scenario analysis, Monte Carlo runs, and confidence intervals at a click.", badge: "Beta", isHighlight: true },
        { iconKey: "decision", title: "Decision Intelligence", desc: "Converts complex, multi-variable analysis into clear decisional frameworks with explainable AI outputs at every step.", badge: null, isHighlight: false },
    ]

    const statsData = [
        { target: 94, suffix: "%", label: "Prediction Accuracy", key: "a" },
        { target: 2, suffix: "B+", label: "Data Points Processed", key: "b" },
        { target: 150, suffix: "ms", label: "Avg Inference Time", key: "c" },
        { target: 99.9, suffix: "%", label: "Uptime SLA", key: "d" },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orb1Ref.current, { y: -60, x: 40, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(orb2Ref.current, { y: 50, x: -30, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 })
            gsap.to(orb3Ref.current, { y: -30, x: 20, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 4 })

            const tl = gsap.timeline({ delay: 0.1 })
            tl.fromTo(badgeRef.current, { opacity: 0, y: -18, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" })
                .fromTo(titleRef.current, { opacity: 0, y: 44, skewX: -2 }, { opacity: 1, y: 0, skewX: 0, duration: 0.85, ease: "power4.out" }, "-=0.3")
                .fromTo(subRef.current, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.45")
                .fromTo(ctaRef.current?.children ?? [], { opacity: 0, y: 14, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.5, ease: "back.out(1.3)" }, "-=0.3")
                .fromTo(orbWrapRef.current, { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power3.out" }, 0.05)
                .fromTo(tickersRef.current?.children ?? [], { opacity: 0, x: -20 }, { opacity: 1, x: 0, stagger: 0.1, duration: 0.5, ease: "power3.out" }, 0.8)

            ScrollTrigger.create({
                trigger: sectionHeadRef.current,
                start: "top 82%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(sectionHeadRef.current.children,
                        { opacity: 0, y: 28 },
                        { opacity: 1, y: 0, stagger: 0.14, duration: 0.65, ease: "power3.out" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: cardRefs.current[0],
                start: "top 80%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(cardRefs.current,
                        { opacity: 0, y: 55, scale: 0.94 },
                        { opacity: 1, y: 0, scale: 1, stagger: { amount: 0.5, from: "start" }, duration: 0.7, ease: "back.out(1.3)" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: dashboardRef.current,
                start: "top 78%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(dashboardRef.current,
                        { opacity: 0, y: 50, scale: 0.97 },
                        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: metricsRowRef.current,
                start: "top 82%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(metricNumRefs.current,
                        { opacity: 0, y: 24, scale: 0.9 },
                        { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.55, ease: "back.out(1.4)" }
                    )
                    statsData.forEach(s => {
                        const obj = { val: 0 }
                        gsap.to(obj, {
                            val: s.target,
                            duration: 1.8,
                            delay: 0.3,
                            ease: "power2.out",
                            onUpdate: () => setCount(prev => ({ ...prev, [s.key]: parseFloat(obj.val.toFixed(1)) }))
                        })
                    })
                }
            })

            cardRefs.current.forEach(card => {
                if (!card) return
                card.addEventListener("mouseenter", () => gsap.to(card, { y: -5, scale: 1.015, borderColor: "rgba(234,179,8,.32)", duration: 0.22, ease: "power2.out" }))
                card.addEventListener("mouseleave", () => gsap.to(card, { y: 0, scale: 1, borderColor: "rgba(255,255,255,.07)", duration: 0.28, ease: "power2.inOut" }))
            })

            if (ctaRef.current) {
                Array.from(ctaRef.current.children).forEach(btn => {
                    btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.05, duration: 0.2, ease: "power2.out" }))
                    btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1, duration: 0.25, ease: "power2.inOut" }))
                })
            }
        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef} className="min-h-screen overflow-x-hidden" style={{ background: "#080600", fontFamily: "'DM Sans',sans-serif" }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');

                @keyframes pulse-dot { 
                    0%,100%{opacity:1;transform:scale(1)} 
                    50%{opacity:.4;transform:scale(1.3)} 
                }

                .pd { animation: pulse-dot 1.8s ease-in-out infinite; }

                * { 
                    box-sizing: border-box; 
                }

                .heading-font {
                    font-family: 'Inter', sans-serif !important;
                    font-stretch: normal;
                    transform: none;
                    letter-spacing: -0.04em;
                }
                `}</style>

            <section className="relative flex min-h-screen overflow-hidden" style={{ padding: "80px 24px 60px" }}>
                <div ref={orb1Ref} className="absolute rounded-full pointer-events-none" style={{ width: 900, height: 900, top: "-25%", right: "-15%", background: "radial-gradient(circle,rgba(234,179,8,.12) 0%,transparent 65%)", filter: "blur(90px)" }} />
                <div ref={orb2Ref} className="absolute rounded-full pointer-events-none" style={{ width: 500, height: 500, bottom: "10%", left: "-8%", background: "radial-gradient(circle,rgba(251,146,60,.08) 0%,transparent 70%)", filter: "blur(70px)" }} />
                <div ref={orb3Ref} className="absolute rounded-full pointer-events-none" style={{ width: 400, height: 400, top: "30%", left: "30%", background: "radial-gradient(circle,rgba(234,179,8,.06) 0%,transparent 70%)", filter: "blur(60px)" }} />
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.025, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

                <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
                    <div className="flex-1 flex flex-col items-start justify-center max-w-xl">
                        <div ref={badgeRef} className="inline-flex items-center gap-2 mb-8 rounded-full px-4 py-2" style={{ background: "rgba(234,179,8,.06)", border: "1px solid rgba(234,179,8,.22)", opacity: 0 }}>
                            <div className="w-1.5 h-1.5 rounded-full pd" style={{ background: "#eab308" }} />
                            <span style={{ fontSize: 10, color: "#fde68a", letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 600, fontFamily: "'DM Sans',sans-serif" }}>AI Analytics Platform</span>
                        </div>

                        <h1 ref={titleRef} className="mb-6 heading-font" style={{ fontFamily: "'Inter', sans-serif", opacity: 0 }}>
                            <span className="block" style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.025em" }}>Unlock Actionable</span>
                            <span className="block" style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.025em", backgroundImage: "linear-gradient(135deg,#fde68a 0%,#f59e0b 50%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>AI Insights.</span>
                        </h1>

                        <p ref={subRef} className="mb-10 text-lg leading-relaxed" style={{ color: "rgba(148,163,184,.95)", maxWidth: 460, opacity: 0, fontFamily: "'DM Sans',sans-serif" }}>
                            Transform complex data into <strong style={{ color: "#fde68a", fontWeight: 600 }}>real-time predictions</strong>, intelligent reports, and automated business decisions — powered by cutting-edge ML.
                        </p>

                        <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
                            <button className="inline-flex items-center gap-2.5 font-bold rounded-2xl" style={{ padding: "16px 32px", background: "linear-gradient(135deg,#eab308,#d97706)", border: "none", fontSize: 16, color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", letterSpacing: "-0.01em" }}>
                                Start Now
                                <HeroIcon path={ICONS.arrow} size={16} />
                            </button>
                        </div>

                        <div ref={tickersRef} className="mt-10 grid grid-cols-2 gap-3 w-full max-w-md">
                            <MetricTicker label="Predictions Today" value="14,832" unit="" trend="+12%" color="green" />
                            <MetricTicker label="Model Accuracy" value="94.2" unit="%" trend="↑ 0.4%" color="green" />
                            <MetricTicker label="Alerts Fired" value="281" unit="" trend="Active" color="amber" />
                            <MetricTicker label="Anomalies" value="3" unit="" trend="Critical" color="red" />
                        </div>
                    </div>

                    <div className="flex-1 flex items-center justify-center relative">
                        <div ref={orbWrapRef} style={{ opacity: 0 }}>
                            <NeuralOrb size={240} />
                        </div>

                        <div className="absolute top-8 right-0 lg:right-8 rounded-2xl px-4 py-3" style={{ background: "rgba(10,8,2,.92)", border: "1px solid rgba(234,179,8,.2)", backdropFilter: "blur(16px)", minWidth: 200 }}>
                            <p className="text-xs font-semibold mb-1" style={{ color: "#f59e0b", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'DM Sans',sans-serif" }}>AI Insight</p>
                            <p className="text-sm" style={{ color: "#e2e8f0", fontFamily: "'DM Sans',sans-serif", lineHeight: 1.5 }}>Bullish divergence detected in 3 sectors</p>
                            <p className="text-xs mt-1" style={{ color: "#10b981" }}>Confidence: 91%</p>
                        </div>

                        <div className="absolute bottom-16 left-0 lg:left-4 rounded-2xl px-4 py-3" style={{ background: "rgba(10,8,2,.92)", border: "1px solid rgba(16,185,129,.2)", backdropFilter: "blur(16px)" }}>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full" style={{ background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
                                <span className="text-sm font-bold" style={{ color: "#fde68a", fontFamily: "'Inter', sans-serif" }}>94.2%</span>
                                <span className="text-xs" style={{ color: "rgba(148,163,184,.7)", fontFamily: "'DM Sans',sans-serif" }}>accuracy</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5" style={{ opacity: 0.4 }}>
                    <div style={{ width: 1, height: 36, background: "linear-gradient(to bottom,rgba(234,179,8,.6),transparent)" }} />
                    <span style={{ fontSize: 9, color: "rgba(234,179,8,.6)", letterSpacing: "0.15em", textTransform: "uppercase" }}>scroll</span>
                </div>
            </section>

            <section className="relative py-28" style={{ background: "#080600", padding: "112px 24px" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.018, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

                <div className="max-w-6xl mx-auto">
                    <div ref={sectionHeadRef} className="text-center mb-20">
                        <p style={{ fontSize: 11, color: "#f59e0b", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 14px", opacity: 0, fontFamily: "'DM Sans',sans-serif" }}>Capabilities</p>
                        <h2 className="heading-font" style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#fff", fontFamily: "'Inter', sans-serif", margin: "0 0 18px", letterSpacing: "-0.02em", lineHeight: 1.1, opacity: 0 }}>
                            Intelligence at Every Layer
                        </h2>
                        <p style={{ fontSize: 16, color: "rgba(148,163,184,.85)", maxWidth: 480, margin: "0 auto", lineHeight: 1.75, opacity: 0, fontFamily: "'DM Sans',sans-serif" }}>
                            From raw data ingestion to executive-ready decisions — AI Analytics handles the full analytical stack.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {features.map((f, i) => (
                            <AnalyticsCard key={i} {...f} cardRef={el => cardRefs.current[i] = el} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative py-24" style={{ background: "rgba(234,179,8,.02)", borderTop: "1px solid rgba(234,179,8,.08)", borderBottom: "1px solid rgba(234,179,8,.08)", padding: "96px 24px" }}>
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <p style={{ fontSize: 11, color: "#f59e0b", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px", fontFamily: "'DM Sans',sans-serif" }}>Live Dashboard</p>
                        <h2 className="heading-font" style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#fff", fontFamily: "'Inter', sans-serif", margin: 0, letterSpacing: "-0.02em" }}>
                            Your Analytics Command Center
                        </h2>
                    </div>

                    <div ref={dashboardRef} className="grid grid-cols-1 lg:grid-cols-3 gap-5" style={{ opacity: 0 }}>
                        <div className="lg:col-span-2">
                            <AnimatedChart />
                        </div>

                        <div className="rounded-2xl p-5 flex flex-col" style={{ background: "rgba(10,8,2,.92)", border: "1px solid rgba(234,179,8,.15)" }}>
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-sm font-semibold" style={{ color: "#f1f5f9", fontFamily: "'Inter', sans-serif" }}>AI Insights</p>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full pd" style={{ background: "#eab308" }} />
                                    <span className="text-xs" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Live</span>
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col">
                                <InsightItem icon="realtime" title="Unusual volume spike on BTC — breakout signal forming" time="2 min ago" badge="High" badgeColor="amber" />
                                <InsightItem icon="decision" title="Portfolio rebalancing triggered — 3 assets above threshold" time="11 min ago" badge="Action" badgeColor="green" />
                                <InsightItem icon="pattern" title="Head & shoulders pattern confirmed on ETH/USDT" time="28 min ago" badge="Bearish" badgeColor="red" />
                                <InsightItem icon="automation" title="Automated report generated for weekly review" time="1h ago" badge="Done" badgeColor="green" />
                                <InsightItem icon="prediction" title="Prediction model retrained — accuracy +0.4%" time="3h ago" badge="Update" badgeColor="amber" />
                            </div>
                            <button className="w-full mt-4 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "rgba(234,179,8,.08)", border: "1px solid rgba(234,179,8,.18)", color: "#fde68a", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                                View All Insights →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section ref={metricsRowRef} className="py-24" style={{ padding: "96px 24px", background: "#080600" }}>
                <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-8">
                    {statsData.map((s, i) => (
                        <div
                            key={i}
                            ref={el => metricNumRefs.current[i] = el}
                            className="text-center py-8 px-3 min-w-0"
                            style={{
                                borderRight: i < statsData.length - 1 ? "1px solid rgba(234,179,8,.1)" : "none",
                                opacity: 0,
                            }}
                        >
                            <p
                                className="mb-2 whitespace-nowrap"
                                style={{
                                    fontSize: "clamp(28px,4vw,46px)",
                                    fontWeight: 800,
                                    color: "#fde68a",
                                    fontFamily: "'Inter', sans-serif",
                                    letterSpacing: "-0.04em",
                                    lineHeight: 1,
                                }}
                            >
                                {count[s.key]}{s.suffix}
                            </p>

                            <p
                                style={{
                                    fontSize: 11,
                                    color: "rgba(100,116,139,1)",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.14em",
                                    fontFamily: "'DM Sans',sans-serif",
                                }}
                            >
                                {s.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="relative text-center overflow-hidden" style={{ padding: "100px 24px 120px", background: "rgba(234,179,8,.025)", borderTop: "1px solid rgba(234,179,8,.1)" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%,rgba(234,179,8,.1) 0%,transparent 65%)", filter: "blur(40px)" }} />
                <div className="relative z-10 max-w-xl mx-auto">
                    <p style={{ fontSize: 11, color: "#f59e0b", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 16px", fontFamily: "'DM Sans',sans-serif" }}>Get Started</p>
                    <h2 className="heading-font" style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#fff", fontFamily: "'Inter', sans-serif", margin: "0 0 18px", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                        Start Analyzing Free
                    </h2>
                    <p style={{ fontSize: 16, color: "rgba(148,163,184,.8)", margin: "0 auto 36px", lineHeight: 1.75, fontFamily: "'DM Sans',sans-serif" }}>
                        Join 12,000+ traders and analysts already using AI Analytics to stay ahead of the market.
                    </p>
                    <div className="relative flex items-center justify-center gap-3 flex-wrap">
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
                            <HeroIcon path={ICONS.prediction} size={18} />
                            Start Analyzing Free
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
                            <HeroIcon path="M10.53 4.97a.75.75 0 0 1 0 1.06L5.31 11.25H21a.75.75 0 0 1 0 1.5H5.31l5.22 5.22a.75.75 0 1 1-1.06 1.06l-6.5-6.5a.75.75 0 0 1 0-1.06l6.5-6.5a.75.75 0 0 1 1.06 0Z" size={18} />
                            Back to Home
                        </a>
                    </div>
                    <p className="mt-5 text-xs" style={{ color: "rgba(100,116,139,.6)", fontFamily: "'DM Sans',sans-serif" }}>No credit card required · Free 14-day trial</p>
                </div>
            </section>
        </div>
    )
}