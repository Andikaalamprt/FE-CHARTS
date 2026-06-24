import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const features = [
    {
        icon: (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 12h3l3-9 4 18 3-9h5" />
        ),
        gradient: "from-yellow-400 to-amber-500",
        glowColor: "rgba(234,179,8,0.35)",
        borderGlow: "rgba(234,179,8,0.25)",
        tag: "Core",
        title: "AI Signal",
        desc: "Our ML model scans 200+ on-chain indicators in real time, generating Buy/Sell/Hold signals with confidence scores before the crowd reacts.",
        path: "/aisignal"
    },
    {
        icon: (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M12 8v4l3 3m6-3a9 9 0 11-3-6.708" />
        ),
        gradient: "from-amber-400 to-orange-500",
        glowColor: "rgba(251,146,60,0.35)",
        borderGlow: "rgba(251,146,60,0.25)",
        tag: "Trade Backtesting",
        title: "Trade Backtesting",
        desc: "Simulate, analyze, and optimize trading strategies with precision using historical market data, advanced indicators, and real-time performance metrics across multiple asset classes.",
        path: "/backtest"
    },
    {
        icon: (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 4v6h6M20 20v-6h-6M5.636 18.364A9 9 0 0018.364 5.636" />
        ),
        gradient: "from-orange-400 to-red-500",
        glowColor: "rgba(249,115,22,0.35)",
        borderGlow: "rgba(249,115,22,0.25)",
        tag: "Auto",
        title: "Auto Sync",
        desc: "Automatically synchronize data, transactions, and system updates across multiple platforms in real time with secure and reliable automation.",
        path: "/autosync"
    },
    {
        icon: (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3v18h18M7 14l3-3 2 2 5-5" />
        ),
        gradient: "from-yellow-500 to-yellow-300",
        glowColor: "rgba(234,179,8,0.35)",
        borderGlow: "rgba(234,179,8,0.2)",
        tag: "AI Analytics",
        title: "AI Analytics",
        desc: "Unlock actionable insights with AI-powered analytics that transform complex data into real-time predictions, intelligent reports, and automated business decisions.",
        path: "/aianalyst"
    },
    {
        icon: (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        ),
        gradient: "from-amber-300 to-yellow-500",
        glowColor: "rgba(251,191,36,0.35)",
        borderGlow: "rgba(251,191,36,0.2)",
        tag: "Charts",
        title: "Advanced Charting",
        desc: "100+ technical indicators, multi-timeframe analysis, pattern recognition, and AI-annotated overlays for precise, data-backed entry points.",
        path: "/advchart"
    },
    {
        icon: (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        ),
        gradient: "from-orange-500 to-amber-400",
        glowColor: "rgba(249,115,22,0.35)",
        borderGlow: "rgba(249,115,22,0.2)",
        tag: "Risk",
        title: "Calculate Risk",
        desc: "Calculate trading risk instantly with advanced position sizing, stop-loss analysis, and profit/loss projections designed for smarter risk management.",
        path: "/calculate-risk"
    },
]

function Particle({ x, y, size, delay, duration }) {
    const ref = useRef(null)
    useEffect(() => {
        gsap.to(ref.current, {
            y: "-=40",
            x: `+=${Math.random() * 20 - 10}`,
            opacity: 0,
            duration,
            delay,
            repeat: -1,
            ease: "power1.inOut",
            yoyo: false,
        })
    }, [])
    return (
        <div
            ref={ref}
            className="absolute rounded-full pointer-events-none"
            style={{
                left: `${x}%`, top: `${y}%`,
                width: size, height: size,
                background: "rgba(234,179,8,0.5)",
                opacity: 0.6,
            }}
        />
    )
}

const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 20 + Math.random() * 70,
    size: `${2 + Math.random() * 3}px`,
    delay: Math.random() * 4,
    duration: 3 + Math.random() * 4,
}))

export default function Features() {
    const sectionRef = useRef(null)
    const headerRef = useRef(null)
    const badgeRef = useRef(null)
    const h2Ref = useRef(null)
    const subRef = useRef(null)
    const lineRef = useRef(null)
    const cardRefs = useRef([])
    const iconRefs = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            })

            tl.fromTo(badgeRef.current,
                { opacity: 0, y: 12, letterSpacing: "0.5em" },
                { opacity: 1, y: 0, letterSpacing: "0.3em", duration: 0.7, ease: "power3.out" }
            )
                .fromTo(lineRef.current,
                    { scaleX: 0 },
                    { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
                    "-=0.3"
                )
                .fromTo(h2Ref.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                    "-=0.4"
                )
                .fromTo(subRef.current,
                    { opacity: 0, y: 16 },
                    { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
                    "-=0.5"
                )

            cardRefs.current.forEach((card, i) => {
                if (!card) return
                const col = i % 3
                const xOffset = col === 0 ? -40 : col === 2 ? 40 : 0

                gsap.fromTo(card,
                    { opacity: 0, y: 60, x: xOffset, scale: 0.92 },
                    {
                        opacity: 1, y: 0, x: 0, scale: 1,
                        duration: 0.75,
                        delay: (i % 3) * 0.12,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play none none none",
                        },
                    }
                )

                if (iconRefs.current[i]) {
                    gsap.fromTo(iconRefs.current[i],
                        { scale: 0, rotation: -15 },
                        {
                            scale: 1, rotation: 0,
                            duration: 0.5,
                            ease: "back.out(1.7)",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 82%",
                                toggleActions: "play none none none",
                            },
                        }
                    )
                }

                const enterHandler = () => {
                    gsap.to(card, {
                        borderColor: features[i].borderGlow,
                        boxShadow: `0 0 40px ${features[i].glowColor}, 0 20px 40px rgba(0,0,0,0.4)`,
                        y: -6,
                        duration: 0.35,
                        ease: "power2.out",
                    })
                    if (iconRefs.current[i]) {
                        gsap.to(iconRefs.current[i], {
                            scale: 1.12,
                            rotation: 5,
                            duration: 0.3,
                            ease: "power2.out",
                        })
                    }
                }

                const leaveHandler = () => {
                    gsap.to(card, {
                        borderColor: "rgba(148,163,184,0.15)",
                        boxShadow: "none",
                        y: 0,
                        duration: 0.4,
                        ease: "power2.inOut",
                    })
                    if (iconRefs.current[i]) {
                        gsap.to(iconRefs.current[i], {
                            scale: 1,
                            rotation: 0,
                            duration: 0.35,
                            ease: "power2.inOut",
                        })
                    }
                }

                card.addEventListener("mouseenter", enterHandler)
                card.addEventListener("mouseleave", leaveHandler)
            })

            gsap.to(".features-orb", {
                yPercent: -25,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5,
                },
            })

        }, sectionRef)

        return () => ctx.revert()
    }, [])
    const handleCardClick = (path) => {
        window.location.href = path
    }

    return (
        <section
            ref={sectionRef}
            id="features"
            className="relative bg-[#090700] py-24 sm:py-36 px-4 sm:px-6 overflow-hidden"
        >
            <div className="features-orb absolute w-[600px] h-[600px] rounded-full -top-32 right-[-100px] opacity-[0.12] blur-[130px] bg-yellow-500 pointer-events-none" />
            <div className="features-orb absolute w-[400px] h-[400px] rounded-full bottom-0 left-[-80px] opacity-[0.08] blur-[100px] bg-amber-400 pointer-events-none" />

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map(p => <Particle key={p.id} {...p} />)}
            </div>

            <div
                className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(234,179,8,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(234,179,8,0.3) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="max-w-7xl mx-auto relative">
                <div ref={headerRef} className="text-center mb-16 sm:mb-24">
                    <div className="flex items-center justify-center gap-4 mb-5">
                        <div
                            ref={lineRef}
                            className="h-px w-16 origin-left"
                            style={{ background: "linear-gradient(90deg, transparent, rgba(234,179,8,0.7))" }}
                        />
                        <span
                            ref={badgeRef}
                            className="text-[10px] uppercase text-yellow-400 font-semibold"
                            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.3em", opacity: 0 }}
                        >
                            What We Offer
                        </span>
                        <div
                            className="h-px w-16"
                            style={{ background: "linear-gradient(90deg, rgba(234,179,8,0.7), transparent)" }}
                        />
                    </div>

                    <h2
                        ref={h2Ref}
                        className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-3 mb-6 leading-[1.1]"
                        style={{ fontFamily: "'Syne', sans-serif", opacity: 0 }}
                    >
                        Everything You Need to
                        <br />
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: "linear-gradient(135deg, #fde68a 0%, #f59e0b 50%, #d97706 100%)" }}
                        >
                            Trade Smarter
                        </span>
                    </h2>

                    <p
                        ref={subRef}
                        className="text-slate-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed"
                        style={{ fontFamily: "'DM Sans', sans-serif", opacity: 0 }}
                    >
                        Six powerful modules built for the serious crypto analyst — from on-chain data to AI-driven signals.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {features.map((f, i) => (
                        <div
                            key={f.path}
                            ref={el => cardRefs.current[i] = el}
                            onClick={() => handleCardClick(f.path)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === "Enter" && handleCardClick(f.path)}
                            className="group relative rounded-2xl p-6 sm:p-8 overflow-hidden cursor-pointer transition-all duration-300"
                            style={{
                                background: "linear-gradient(135deg, rgba(20,15,0,0.95) 0%, rgba(13,10,0,0.98) 100%)",
                                border: "1px solid rgba(148,163,184,0.15)",
                                opacity: 0,
                            }}
                        >
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, transparent 60%)" }}
                            />
                            <div
                                ref={el => iconRefs.current[i] = el}
                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5 shadow-lg`}
                                style={{ boxShadow: `0 8px 24px ${f.glowColor}` }}
                            >
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {f.icon}
                                </svg>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                                <span
                                    className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border"
                                    style={{
                                        fontFamily: "'DM Sans', sans-serif",
                                        color: "rgba(234,179,8,0.7)",
                                        borderColor: "rgba(234,179,8,0.2)",
                                        background: "rgba(234,179,8,0.05)",
                                    }}
                                >
                                    {f.tag}
                                </span>
                            </div>
                            <h3
                                className="text-lg sm:text-xl font-bold text-slate-100 mb-3"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                {f.title}
                            </h3>
                            <p
                                className="text-sm text-slate-400 leading-relaxed"
                                style={{ fontFamily: "'DM Sans', sans-serif" }}
                            >
                                {f.desc}
                            </p>
                            <div
                                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: `linear-gradient(90deg, transparent, ${f.glowColor}, transparent)` }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}