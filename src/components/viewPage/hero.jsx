import { useEffect, useRef } from "react"
import { gsap } from "gsap"
function AnimatedCube() {
    const cubeGroupRef = useRef(null)
    const outerRingRef = useRef(null)
    const innerRingRef = useRef(null)
    const particleRefs = useRef([])
    const faceRefs = useRef([])
    const glowRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(cubeGroupRef.current, {
                rotateY: 360,
                duration: 12,
                repeat: -1,
                ease: "none",
            })
            gsap.to(cubeGroupRef.current, {
                rotateX: "+=15",
                rotateZ: "+=8",
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            })
            gsap.to(outerRingRef.current, {
                rotate: 360,
                duration: 8,
                repeat: -1,
                ease: "none",
            })
            gsap.to(innerRingRef.current, {
                rotate: -360,
                duration: 5,
                repeat: -1,
                ease: "none",
            })
            gsap.to(glowRef.current, {
                opacity: 0.8,
                scale: 1.15,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            })
            faceRefs.current.forEach((face, i) => {
                gsap.to(face, {
                    opacity: 0.9,
                    duration: 1.5 + i * 0.3,
                    repeat: -1,
                    yoyo: true,
                    delay: i * 0.4,
                    ease: "sine.inOut",
                })
            })
            particleRefs.current.forEach((p, i) => {
                const angle = (i / particleRefs.current.length) * Math.PI * 2
                const radius = 110 + (i % 3) * 25
                gsap.to(p, {
                    motionPath: {
                        path: [
                            { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * 0.4 },
                            { x: Math.cos(angle + Math.PI) * radius, y: Math.sin(angle + Math.PI) * radius * 0.4 },
                            { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * 0.4 },
                        ],
                    },
                    duration: 5 + i * 0.6,
                    repeat: -1,
                    ease: "none",
                    delay: -i * 0.7,
                })
            })

        }, cubeGroupRef)

        return () => ctx.revert()
    }, [])

    const particles = Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * Math.PI * 2
        const r = 110 + (i % 3) * 25
        return { x: Math.cos(angle) * r, y: Math.sin(angle) * r * 0.4, size: 2 + (i % 3) }
    })

    return (
        <div className="relative w-full h-full flex items-center justify-center" style={{ minHeight: 520 }}>
            <div
                ref={glowRef}
                className="absolute pointer-events-none"
                style={{
                    width: 300, height: 300,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(234,179,8,0.18) 0%, transparent 70%)",
                    filter: "blur(40px)",
                }}
            />
            <div
                ref={outerRingRef}
                className="absolute pointer-events-none"
                style={{
                    width: 280, height: 280,
                    borderRadius: "50%",
                    border: "1px dashed rgba(234,179,8,0.2)",
                }}
            />
            <div
                ref={innerRingRef}
                className="absolute pointer-events-none"
                style={{
                    width: 200, height: 200,
                    borderRadius: "50%",
                    border: "1px solid rgba(234,179,8,0.12)",
                }}
            />
            {particles.map((p, i) => (
                <div
                    key={i}
                    ref={el => particleRefs.current[i] = el}
                    className="absolute pointer-events-none rounded-full"
                    style={{
                        width: p.size, height: p.size,
                        background: i % 2 === 0 ? "rgba(234,179,8,0.8)" : "rgba(251,146,60,0.6)",
                        boxShadow: `0 0 ${p.size * 3}px rgba(234,179,8,0.5)`,
                        transform: `translate(${p.x}px, ${p.y}px)`,
                    }}
                />
            ))}
            <div
                ref={cubeGroupRef}
                style={{
                    width: 140,
                    height: 140,
                    position: "relative",
                    transformStyle: "preserve-3d",
                    transform: "rotateX(20deg) rotateY(30deg)",
                }}
            >
                {[
                    { transform: "translateZ(70px)", gradient: "linear-gradient(135deg, rgba(234,179,8,0.55) 0%, rgba(180,120,0,0.35) 100%)" },
                    { transform: "translateZ(-70px) rotateY(180deg)", gradient: "linear-gradient(135deg, rgba(180,100,0,0.4) 0%, rgba(120,70,0,0.25) 100%)" },
                    { transform: "translateX(-70px) rotateY(-90deg)", gradient: "linear-gradient(135deg, rgba(200,130,0,0.4) 0%, rgba(140,80,0,0.25) 100%)" },
                    { transform: "translateX(70px) rotateY(90deg)", gradient: "linear-gradient(135deg, rgba(251,191,36,0.5) 0%, rgba(200,140,0,0.3) 100%)" },
                    { transform: "translateY(-70px) rotateX(90deg)", gradient: "linear-gradient(135deg, rgba(253,230,138,0.65) 0%, rgba(234,179,8,0.4) 100%)" },
                    { transform: "translateY(70px) rotateX(-90deg)", gradient: "linear-gradient(135deg, rgba(120,70,0,0.3) 0%, rgba(80,40,0,0.15) 100%)" },
                ].map((face, i) => (
                    <div
                        key={i}
                        ref={el => faceRefs.current[i] = el}
                        style={{
                            position: "absolute",
                            width: "100%", height: "100%",
                            transform: face.transform,
                            background: face.gradient,
                            border: "1px solid rgba(234,179,8,0.35)",
                            borderRadius: 8,
                            backfaceVisibility: "visible",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            opacity: 0.75,
                        }}
                    >
                        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} viewBox="0 0 140 140">
                            {i === 0 && <>
                                <line x1="20" y1="70" x2="55" y2="70" stroke="rgba(234,179,8,0.5)" strokeWidth="1" />
                                <circle cx="55" cy="70" r="4" fill="none" stroke="rgba(234,179,8,0.6)" strokeWidth="1" />
                                <line x1="55" y1="70" x2="55" y2="45" stroke="rgba(234,179,8,0.5)" strokeWidth="1" />
                                <line x1="85" y1="70" x2="120" y2="70" stroke="rgba(234,179,8,0.5)" strokeWidth="1" />
                                <circle cx="85" cy="70" r="4" fill="none" stroke="rgba(234,179,8,0.6)" strokeWidth="1" />
                                <line x1="85" y1="70" x2="85" y2="100" stroke="rgba(234,179,8,0.5)" strokeWidth="1" />
                                <rect x="60" y="55" width="20" height="30" rx="2" fill="none" stroke="rgba(234,179,8,0.4)" strokeWidth="1" />
                            </>}
                            {i !== 0 && <>
                                <line x1="30" y1="50" x2="70" y2="50" stroke="rgba(234,179,8,0.3)" strokeWidth="0.8" />
                                <line x1="70" y1="50" x2="70" y2="90" stroke="rgba(234,179,8,0.3)" strokeWidth="0.8" />
                                <circle cx="70" cy="70" r="12" fill="none" stroke="rgba(234,179,8,0.2)" strokeWidth="1" />
                                <circle cx="70" cy="70" r="5" fill="rgba(234,179,8,0.25)" />
                            </>}
                        </svg>
                    </div>
                ))}
            </div>

            {["-top-8 -left-8", "-top-8 -right-8", "-bottom-8 -left-8", "-bottom-8 -right-8"].map((pos, i) => (
                <div key={i} className={`absolute ${pos} pointer-events-none`} style={{ width: 24, height: 24 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24">
                        <path
                            d={i === 0 ? "M24,2 L2,2 L2,24" : i === 1 ? "M0,2 L22,2 L22,24" : i === 2 ? "M24,22 L2,22 L2,0" : "M0,22 L22,22 L22,0"}
                            fill="none" stroke="rgba(234,179,8,0.4)" strokeWidth="1.5"
                        />
                    </svg>
                </div>
            ))}
        </div>
    )
}

export default function Hero({ onEnter }) {
    const sectionRef = useRef(null)
    const badgeRef = useRef(null)
    const h1Ref = useRef(null)
    const pRef = useRef(null)
    const btn1Ref = useRef(null)
    const btn2Ref = useRef(null)
    const statsRef = useRef(null)
    const cubeWrapRef = useRef(null)
    const mockupRef = useRef(null)
    const orb1Ref = useRef(null)
    const orb2Ref = useRef(null)
    const orb3Ref = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orb1Ref.current, { y: -30, x: 20, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(orb2Ref.current, { y: 25, x: -15, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1 })
            gsap.to(orb3Ref.current, { y: -20, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2 })

            const tl = gsap.timeline({ delay: 0.2 })

            tl.fromTo(badgeRef.current,
                { opacity: 0, x: -30, filter: "blur(6px)" },
                { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out" }
            )
                .fromTo(h1Ref.current.children,
                    { opacity: 0, x: -50, skewX: -3 },
                    { opacity: 1, x: 0, skewX: 0, duration: 0.8, stagger: 0.15, ease: "power4.out" },
                    "-=0.4"
                )
                .fromTo(pRef.current,
                    { opacity: 0, x: -30, y: 10 },
                    { opacity: 1, x: 0, y: 0, duration: 0.65, ease: "power3.out" },
                    "-=0.5"
                )
                .fromTo([btn1Ref.current, btn2Ref.current],
                    { opacity: 0, x: -20, scale: 0.95 },
                    { opacity: 1, x: 0, scale: 1, duration: 0.55, stagger: 0.1, ease: "back.out(1.4)" },
                    "-=0.4"
                )
                .fromTo(statsRef.current?.children ?? [],
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" },
                    "-=0.3"
                )

            tl.fromTo(cubeWrapRef.current,
                { opacity: 0, x: 80, scale: 0.85 },
                { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power3.out" },
                0.3
            )

            tl.fromTo(mockupRef.current,
                { opacity: 0, y: 60 },
                { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
                1.0
            )

            const b1 = btn1Ref.current
            const b1Enter = () => gsap.to(b1, { scale: 1.04, boxShadow: "0 0 30px rgba(234,179,8,0.35)", duration: 0.25, ease: "power2.out" })
            const b1Leave = () => gsap.to(b1, { scale: 1, boxShadow: "none", duration: 0.3, ease: "power2.inOut" })
            b1.addEventListener("mouseenter", b1Enter)
            b1.addEventListener("mouseleave", b1Leave)

            const b2 = btn2Ref.current
            const b2Enter = () => gsap.to(b2, { scale: 1.03, borderColor: "rgba(161,120,10,0.6)", color: "#fff", duration: 0.25, ease: "power2.out" })
            const b2Leave = () => gsap.to(b2, { scale: 1, borderColor: "rgba(71,85,105,1)", color: "#cbd5e1", duration: 0.3, ease: "power2.inOut" })
            b2.addEventListener("mouseenter", b2Enter)
            b2.addEventListener("mouseleave", b2Leave)

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const stats = [
        { val: "200+", label: "On-chain signals" },
        { val: "47+", label: "Blockchains" },
        { val: "50M+", label: "Social data points" },
    ]

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 lg:px-16 overflow-hidden bg-[#080600] pt-20"
        >
            <div ref={orb1Ref} className="absolute w-[600px] h-[600px] rounded-full -top-48 -left-60 pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(234,179,8,0.15) 0%, transparent 70%)", filter: "blur(80px)" }} />
            <div ref={orb2Ref} className="absolute w-[500px] h-[500px] rounded-full top-1/2 -right-60 pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(180,90,0,0.12) 0%, transparent 70%)", filter: "blur(80px)" }} />
            <div ref={orb3Ref} className="absolute w-[300px] h-[300px] rounded-full bottom-20 left-1/4 pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)", filter: "blur(60px)" }} />
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
            <div className="relative max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-8 py-12">
                <div className="flex-1 flex flex-col items-start">
                    <div
                        ref={badgeRef}
                        className="mb-7 flex items-center gap-2 border border-yellow-500/30 rounded-full px-4 py-2 bg-yellow-500/5 backdrop-blur-sm"
                        style={{ opacity: 0 }}
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                        <span className="text-[10px] sm:text-xs text-yellow-300 tracking-[0.2em] uppercase font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                            AI-Powered Crypto Intelligence Platform
                        </span>
                    </div>
                    <h1
                        ref={h1Ref}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-left"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                        <span className="block text-white" style={{ opacity: 0 }}>Read the Market.</span>
                        <span
                            className="block bg-clip-text text-transparent"
                            style={{
                                backgroundImage: "linear-gradient(135deg, #fde68a 0%, #f59e0b 50%, #f97316 100%)",
                                opacity: 0,
                            }}
                        >
                            Before It Moves.
                        </span>
                    </h1>
                    <p
                        ref={pRef}
                        className="text-base sm:text-lg text-slate-400 max-w-lg mb-9 leading-relaxed text-left"
                        style={{ fontFamily: "'DM Sans', sans-serif", opacity: 0 }}
                    >
                        Corex Journal delivers institutional-grade on-chain analysis, real-time sentiment tracking,
                        and AI-driven predictive signals — so you always know what's coming next.
                    </p>
                    <div className="flex flex-col sm:flex-row items-start gap-3 mb-10">
                        <button
                            ref={btn1Ref}
                            onClick={onEnter}
                            className="relative px-8 py-4 rounded-xl font-bold text-white overflow-hidden"
                            style={{ fontFamily: "'DM Sans', sans-serif", opacity: 0, background: "linear-gradient(135deg, #eab308, #d97706)" }}
                        >
                            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                                style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)" }} />
                            <span className="relative flex items-center gap-2">
                                Start Analyzing Free
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                        </button>

                        <button
                            ref={btn2Ref}
                            onClick={onEnter}
                            className="px-8 py-4 rounded-xl font-semibold text-slate-300 border border-slate-700 backdrop-blur-sm flex items-center gap-2"
                            style={{ fontFamily: "'DM Sans', sans-serif", opacity: 0 }}
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            Watch Demo
                        </button>
                    </div>
                    <div ref={statsRef} className="flex items-center gap-6 sm:gap-10">
                        {stats.map((s, i) => (
                            <div key={i} style={{ opacity: 0 }}>
                                <p className="text-xl sm:text-2xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>{s.val}</p>
                                <p className="text-[11px] text-slate-500 uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div
                    ref={cubeWrapRef}
                    className="flex-1 flex items-center justify-center"
                    style={{ minHeight: 480, perspective: "900px", opacity: 0 }}
                >
                    <AnimatedCube />
                </div>
            </div>
            <div
                ref={mockupRef}
                className="relative w-full max-w-5xl mx-auto px-4 lg:px-0 pb-8"
                style={{ opacity: 0 }}
            >
                <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-t from-[#080600] to-transparent z-10 pointer-events-none" />
                <div className="border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl shadow-yellow-900/20 bg-[#0d0a00]">
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-[#100c00]">
                        <div className="w-3 h-3 rounded-full bg-rose-500/70" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                        <div className="flex-1 mx-6">
                            <div className="h-5 w-52 bg-slate-800 rounded-md mx-auto flex items-center justify-center">
                                <span className="text-[9px] text-slate-600">app.corexjournal.io/dashboard</span>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                            { label: "BTC Dominance", val: "52.4%", chg: "+1.2%", up: true },
                            { label: "Fear & Greed", val: "74 — Greed", chg: "↑ from 68", up: true },
                            { label: "Global Mkt Cap", val: "$2.18T", chg: "+3.4%", up: true },
                            { label: "24h Volume", val: "$89.4B", chg: "-2.1%", up: false },
                        ].map((c) => (
                            <div key={c.label} className="bg-[#140f00] border border-slate-800/60 rounded-xl p-3">
                                <p className="text-[10px] text-slate-600 mb-1 truncate" style={{ fontFamily: "'DM Sans', sans-serif" }}>{c.label}</p>
                                <p className="text-lg font-bold text-slate-100 truncate" style={{ fontFamily: "'Syne', sans-serif" }}>{c.val}</p>
                                <p className={`text-[10px] ${c.up ? "text-emerald-400" : "text-rose-400"}`} style={{ fontFamily: "'DM Sans', sans-serif" }}>{c.chg}</p>
                            </div>
                        ))}
                    </div>
                    <div className="px-4 pb-4">
                        <TradingChart />
                    </div>
                </div>
            </div>
        </section>
    )
}

function TradingChart() {
    const canvasRef = useRef(null)
    const tooltipRef = useRef(null)
    const priceRef = useRef(null)
    const pctRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext("2d")

        let W, H

        function resize() {
            W = canvas.offsetWidth
            H = canvas.offsetHeight

            canvas.width = W * window.devicePixelRatio
            canvas.height = H * window.devicePixelRatio

            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
        }

        resize()
        window.addEventListener("resize", resize)

        const BASE = 68000
        const POINTS = 80

        let data = []
        let currentTick = 0

        function generateData(n) {
            const arr = []
            let v = BASE

            for (let i = 0; i < n; i++) {
                v +=
                    (Math.random() - 0.48) * 280 +
                    Math.sin(i * 0.18) * 90 +
                    Math.cos(i * 0.09) * 60

                v = Math.max(BASE - 2200, Math.min(BASE + 2200, v))

                arr.push(v)
            }

            return arr
        }

        data = generateData(POINTS)

        function minMax(arr) {
            let mn = Infinity
            let mx = -Infinity

            arr.forEach((v) => {
                if (v < mn) mn = v
                if (v > mx) mx = v
            })

            return { mn, mx }
        }

        function drawChart(progress) {
            ctx.clearRect(0, 0, W, H)

            const pts = Math.max(2, Math.round(progress * data.length))
            const slice = data.slice(0, pts)

            const { mn, mx } = minMax(data)
            const range = mx - mn || 1

            const PAD_T = 14
            const PAD_B = 8

            const toX = (i) => (i / (data.length - 1)) * W

            const toY = (v) =>
                PAD_T + (1 - (v - mn) / range) * (H - PAD_T - PAD_B)

            const isUp = slice[slice.length - 1] >= slice[0]

            const mainColor = isUp ? "#10b981" : "#f43f5e"

            const glowColor = isUp
                ? "rgba(16,185,129,"
                : "rgba(244,63,94,"

            ctx.strokeStyle = "rgba(234,179,8,0.06)"
            ctx.lineWidth = 0.5

            for (let g = 0; g < 4; g++) {
                const y = PAD_T + (g / 3) * (H - PAD_T - PAD_B)

                ctx.beginPath()
                ctx.moveTo(0, y)
                ctx.lineTo(W, y)
                ctx.stroke()
            }

            if (slice.length > 1) {
                const grad = ctx.createLinearGradient(0, PAD_T, 0, H)

                grad.addColorStop(0, glowColor + "0.18)")
                grad.addColorStop(1, glowColor + "0)")

                ctx.beginPath()
                ctx.moveTo(toX(0), H)

                slice.forEach((v, i) => {
                    ctx.lineTo(toX(i), toY(v))
                })

                ctx.lineTo(toX(slice.length - 1), H)
                ctx.closePath()

                ctx.fillStyle = grad
                ctx.fill()

                ctx.beginPath()

                slice.forEach((v, i) => {
                    if (i === 0) ctx.moveTo(toX(i), toY(v))
                    else ctx.lineTo(toX(i), toY(v))
                })

                ctx.strokeStyle = mainColor
                ctx.lineWidth = 1.5
                ctx.lineJoin = "round"
                ctx.lineCap = "round"

                ctx.stroke()

                const lx = toX(slice.length - 1)
                const ly = toY(slice[slice.length - 1])

                ctx.beginPath()
                ctx.arc(lx, ly, 3, 0, Math.PI * 2)
                ctx.fillStyle = mainColor
                ctx.fill()

                ctx.beginPath()
                ctx.arc(lx, ly, 6, 0, Math.PI * 2)
                ctx.strokeStyle = glowColor + "0.4)"
                ctx.lineWidth = 1
                ctx.stroke()
            }

            const last = slice[slice.length - 1]
            const first = slice[0]

            const pct = (((last - first) / first) * 100).toFixed(2)

            priceRef.current.textContent =
                "$" + Math.round(last).toLocaleString()

            pctRef.current.textContent =
                (pct >= 0 ? "+" : "") + pct + "%"

            pctRef.current.style.color =
                pct >= 0 ? "#10b981" : "#f43f5e"

            pctRef.current.style.background =
                pct >= 0
                    ? "rgba(16,185,129,0.12)"
                    : "rgba(244,63,94,0.12)"
        }

        const prog = { v: 0 }

        gsap.to(prog, {
            v: 1,
            duration: 2.4,
            ease: "power2.out",
            onUpdate: () => drawChart(prog.v),
        })

        function addTick() {
            data.push(
                data[data.length - 1] +
                (Math.random() - 0.47) * 320 +
                Math.sin(currentTick * 0.2) * 80
            )

            currentTick++

            if (data.length > POINTS) data.shift()

            drawChart(1)
        }

        const interval = setInterval(addTick, 1200)

        canvas.addEventListener("mousemove", (e) => {
            const rect = canvas.getBoundingClientRect()

            const mx = e.clientX - rect.left

            const idx = Math.round((mx / W) * (data.length - 1))

            const safe = Math.max(
                0,
                Math.min(data.length - 1, idx)
            )

            tooltipRef.current.textContent =
                "$" + Math.round(data[safe]).toLocaleString()

            tooltipRef.current.style.display = "block"
            tooltipRef.current.style.left =
                Math.min(mx + 8, W - 90) + "px"
        })

        canvas.addEventListener("mouseleave", () => {
            tooltipRef.current.style.display = "none"
        })

        return () => {
            clearInterval(interval)
            window.removeEventListener("resize", resize)
        }
    }, [])

    return (
        <div
            style={{
                background: "#100c00",
                border: "1px solid rgba(71,85,105,0.4)",
                borderRadius: 12,
                padding: "1rem",
                fontFamily: "'DM Sans', sans-serif",
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "0.75rem",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                    }}
                >
                    <span
                        style={{
                            fontSize: 13,
                            color: "rgba(100,116,139,1)",
                        }}
                    >
                        BTC/USDT
                    </span>

                    <span
                        ref={priceRef}
                        style={{
                            fontSize: 15,
                            fontWeight: 600,
                            color: "#f59e0b",
                        }}
                    >
                        $68,420
                    </span>

                    <span
                        ref={pctRef}
                        style={{
                            fontSize: 11,
                            color: "#10b981",
                            background: "rgba(16,185,129,0.12)",
                            padding: "2px 6px",
                            borderRadius: 4,
                        }}
                    >
                        +2.4%
                    </span>
                </div>

                <div style={{ display: "flex", gap: 6 }}>
                    {["1m", "5m", "1h"].map((tf, i) => (
                        <span
                            key={tf}
                            style={{
                                fontSize: 10,
                                padding: "2px 8px",
                                borderRadius: 4,
                                cursor: "pointer",
                                color:
                                    i === 0
                                        ? "#f59e0b"
                                        : "rgba(100,116,139,1)",
                                border:
                                    i === 0
                                        ? "0.5px solid rgba(234,179,8,0.35)"
                                        : "0.5px solid transparent",
                                background:
                                    i === 0
                                        ? "rgba(234,179,8,0.08)"
                                        : "transparent",
                                userSelect: "none",
                            }}
                        >
                            {tf}
                        </span>
                    ))}
                </div>
            </div>

            <div style={{ position: "relative", height: 160 }}>
                <canvas
                    ref={canvasRef}
                    style={{
                        width: "100%",
                        height: "100%",
                    }}
                />

                <div
                    ref={tooltipRef}
                    style={{
                        position: "absolute",
                        display: "none",
                        top: 4,
                        background: "rgba(0,0,0,0.75)",
                        border: "0.5px solid rgba(234,179,8,0.3)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        fontSize: 11,
                        color: "#fde68a",
                        pointerEvents: "none",
                        whiteSpace: "nowrap",
                    }}
                />
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: 6,
                }}
            >
                <span style={{ fontSize: 10, color: "rgba(100,116,139,0.7)" }}>
                    00:00
                </span>

                <span style={{ fontSize: 10, color: "rgba(100,116,139,0.7)" }}>
                    06:00
                </span>

                <span style={{ fontSize: 10, color: "rgba(100,116,139,0.7)" }}>
                    12:00
                </span>

                <span style={{ fontSize: 10, color: "rgba(100,116,139,0.7)" }}>
                    18:00
                </span>

                <span style={{ fontSize: 10, color: "rgba(100,116,139,0.7)" }}>
                    Now
                </span>
            </div>
        </div>
    )
}