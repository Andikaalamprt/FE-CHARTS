import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const Icons = {
    Bolt: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.818a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clipRule="evenodd" />
        </svg>
    ),
    Target: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm0 8.625a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM6.375 12a5.625 5.625 0 1 1 11.25 0 5.625 5.625 0 0 1-11.25 0Z" clipRule="evenodd" />
        </svg>
    ),
    ChartBar: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z" />
        </svg>
    ),
    Bell: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z" clipRule="evenodd" />
        </svg>
    ),
    Brain: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
        </svg>
    ),
    Clock: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
        </svg>
    ),
    ArrowRight: () => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 1 1-1.06-1.06l6.22-6.22H3a.75.75 0 0 1 0-1.5h16.19l-6.22-6.22a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
        </svg>
    ),
}

function AnimatedCube({ size = 140 }) {
    const groupRef = useRef(null)
    const glowRef = useRef(null)
    const faceRefs = useRef([])
    const ring1Ref = useRef(null)
    const ring2Ref = useRef(null)
    const particleRefs = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(groupRef.current, { rotateY: 360, duration: 14, repeat: -1, ease: "none" })
            gsap.to(groupRef.current, { rotateX: "+=14", rotateZ: "+=7", duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(glowRef.current, { opacity: 0.9, scale: 1.25, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(ring1Ref.current, { rotate: 360, duration: 8, repeat: -1, ease: "none" })
            gsap.to(ring2Ref.current, { rotate: -360, duration: 5, repeat: -1, ease: "none" })
            faceRefs.current.forEach((face, i) => {
                if (!face) return
                gsap.to(face, { opacity: 0.92, duration: 1.5 + i * 0.25, repeat: -1, yoyo: true, delay: i * 0.35, ease: "sine.inOut" })
            })
            particleRefs.current.forEach((p, i) => {
                if (!p) return
                const angle = (i / particleRefs.current.length) * Math.PI * 2
                const r = 160 + (i % 3) * 30
                gsap.to(p, {
                    motionPath: {
                        path: [
                            { x: Math.cos(angle) * r, y: Math.sin(angle) * r * 0.4 },
                            { x: Math.cos(angle + Math.PI) * r, y: Math.sin(angle + Math.PI) * r * 0.4 },
                            { x: Math.cos(angle) * r, y: Math.sin(angle) * r * 0.4 },
                        ],
                    },
                    duration: 6 + i * 0.5,
                    repeat: -1,
                    ease: "none",
                    delay: -i * 0.6,
                })
            })
        })
        return () => ctx.revert()
    }, [])

    const half = size / 2
    const faces = [
        { transform: `translateZ(${half}px)`, gradient: "linear-gradient(135deg,rgba(234,179,8,.65) 0%,rgba(180,120,0,.45) 100%)" },
        { transform: `translateZ(-${half}px) rotateY(180deg)`, gradient: "linear-gradient(135deg,rgba(180,100,0,.45) 0%,rgba(120,70,0,.28) 100%)" },
        { transform: `translateX(-${half}px) rotateY(-90deg)`, gradient: "linear-gradient(135deg,rgba(200,130,0,.45) 0%,rgba(140,80,0,.28) 100%)" },
        { transform: `translateX(${half}px) rotateY(90deg)`, gradient: "linear-gradient(135deg,rgba(251,191,36,.55) 0%,rgba(200,140,0,.35) 100%)" },
        { transform: `translateY(-${half}px) rotateX(90deg)`, gradient: "linear-gradient(135deg,rgba(253,230,138,.7) 0%,rgba(234,179,8,.45) 100%)" },
        { transform: `translateY(${half}px) rotateX(-90deg)`, gradient: "linear-gradient(135deg,rgba(120,70,0,.32) 0%,rgba(80,40,0,.18) 100%)" },
    ]

    const particles = Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2
        const r = 160 + (i % 3) * 30
        return { x: Math.cos(angle) * r, y: Math.sin(angle) * r * 0.4, size: 2 + (i % 3) }
    })

    return (
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: size * 3.8, height: size * 3.8 }}>
            <div ref={glowRef} style={{ position: "absolute", width: size * 3, height: size * 3, borderRadius: "50%", background: "radial-gradient(circle,rgba(234,179,8,.22) 0%,transparent 70%)", filter: "blur(50px)", opacity: 0.5, pointerEvents: "none" }} />
            <div ref={ring1Ref} style={{ position: "absolute", width: size * 3, height: size * 3, borderRadius: "50%", border: "1px dashed rgba(234,179,8,.15)", pointerEvents: "none" }} />
            <div ref={ring2Ref} style={{ position: "absolute", width: size * 2.3, height: size * 2.3, borderRadius: "50%", border: "1px solid rgba(234,179,8,.08)", pointerEvents: "none" }} />
            {particles.map((p, i) => (
                <div key={i} ref={el => particleRefs.current[i] = el}
                    style={{ position: "absolute", width: p.size, height: p.size, background: i % 2 === 0 ? "rgba(234,179,8,.85)" : "rgba(251,146,60,.65)", borderRadius: "50%", transform: `translate(${p.x}px,${p.y}px)`, pointerEvents: "none" }}
                />
            ))}
            <div ref={groupRef} style={{ width: size, height: size, position: "relative", transformStyle: "preserve-3d", transform: "rotateX(20deg) rotateY(30deg)" }}>
                {faces.map((face, i) => (
                    <div key={i} ref={el => faceRefs.current[i] = el}
                        style={{ position: "absolute", width: "100%", height: "100%", transform: face.transform, background: face.gradient, border: "1px solid rgba(234,179,8,.35)", borderRadius: 10, backfaceVisibility: "visible", opacity: 0.75 }}
                    />
                ))}
            </div>
        </div>
    )
}

function LiveSignalBadge({ type, pair, conf }) {
    const c = {
        BUY: { color: "#10b981", bg: "rgba(16,185,129,.1)", border: "rgba(16,185,129,.25)" },
        SELL: { color: "#f43f5e", bg: "rgba(244,63,94,.1)", border: "rgba(244,63,94,.25)" },
        HOLD: { color: "#f59e0b", bg: "rgba(245,158,11,.1)", border: "rgba(245,158,11,.25)" },
    }[type]
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,.5)", border: `1px solid ${c.border}`, borderRadius: 10, padding: "8px 14px", backdropFilter: "blur(12px)" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: c.color, boxShadow: `0 0 6px ${c.color}` }} />
            <span style={{ fontSize: 12, color: "#cbd5e1", fontFamily: "'DM Sans',sans-serif" }}>{pair}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: c.color, background: c.bg, padding: "2px 7px", borderRadius: 5, fontFamily: "'DM Sans',sans-serif" }}>{type}</span>
            <span style={{ fontSize: 11, color: "rgba(100,116,139,1)", fontFamily: "'DM Sans',sans-serif" }}>{conf}%</span>
        </div>
    )
}

function FeatureCard({ icon: Icon, title, desc, accent, cardRef, isCenter }) {
    return (
        <div
            ref={cardRef}
            style={{
                background: isCenter
                    ? "linear-gradient(135deg,rgba(30,22,0,.98) 0%,rgba(20,14,0,.98) 100%)"
                    : "rgba(12,10,2,.95)",
                border: isCenter
                    ? "1px solid rgba(234,179,8,.4)"
                    : "1px solid rgba(255,255,255,.08)",
                borderRadius: 20,
                padding: isCenter ? "32px 28px" : "28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                position: "relative",
                overflow: "hidden",
                backdropFilter: "blur(20px)",
                cursor: "default",
            }}
        >
            {isCenter && (
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 0%,rgba(234,179,8,.1) 0%,transparent 65%)", pointerEvents: "none" }} />
            )}
            <div style={{
                width: 46, height: 46, borderRadius: 13,
                background: `rgba(${accent},.13)`,
                border: `1px solid rgba(${accent},.28)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: `rgba(${accent},1)`, flexShrink: 0
            }}>
                <Icon />
            </div>
            <div>
                <p style={{ margin: "0 0 7px", fontSize: isCenter ? 17 : 15, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.015em" }}>{title}</p>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: "rgba(148,163,184,.85)", fontFamily: "'DM Sans',sans-serif" }}>{desc}</p>
            </div>
        </div>
    )
}

export default function AISignalPage() {
    const pageRef = useRef(null)

    const heroBadgeRef = useRef(null)
    const heroTitleRef = useRef(null)
    const heroSubRef = useRef(null)
    const heroCtaRef = useRef(null)
    const heroCubeRef = useRef(null)
    const signalBadgesRef = useRef(null)
    const orb1Ref = useRef(null)
    const orb2Ref = useRef(null)

    const sectionLabelRef = useRef(null)
    const sectionTitleRef = useRef(null)
    const sectionDescRef = useRef(null)

    const cardsOverlayRef = useRef(null)
    const cardRefs = useRef([])
    const metricsRef = useRef(null)
    const metricItemRefs = useRef([])

    const features = [
        { icon: Icons.Bolt, title: "Real-Time Scanning", desc: "Sub-2s latency across 200+ on-chain metrics. 47+ blockchains monitored simultaneously, 24/7.", accent: "234,179,8", isCenter: false },
        { icon: Icons.Target, title: "Confidence Scoring", desc: "Every signal ships with a precision confidence score — know exactly how strong each opportunity is.", accent: "234,179,8", isCenter: true },
        { icon: Icons.ChartBar, title: "Pattern Detection", desc: "ML models trained on millions of historical trades surface hidden patterns before they play out.", accent: "234,179,8", isCenter: false },
        { icon: Icons.Bell, title: "Instant Alerts", desc: "Push, email, or webhook — get notified the moment a high-confidence signal fires on your watchlist.", accent: "234,179,8", isCenter: false },
        { icon: Icons.Brain, title: "AI Reasoning", desc: "Each signal explains why — whale movement, social sentiment, exchange flows, network activity.", accent: "234,179,8", isCenter: true },
        { icon: Icons.Clock, title: "Signal History", desc: "Full backtested accuracy logs. See the model's track record before trusting it with real capital.", accent: "234,179,8", isCenter: false },
    ]

    const metrics = [
        { val: "200+", label: "On-chain indicators" },
        { val: "83%", label: "Avg signal accuracy" },
        { val: "<2s", label: "Signal latency" },
        { val: "47+", label: "Blockchains covered" },
        { val: "50M+", label: "Social data points" },
        { val: "24/7", label: "Live monitoring" },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orb1Ref.current, { y: -50, x: 30, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(orb2Ref.current, { y: 40, x: -20, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.5 })
            const heroTl = gsap.timeline({ delay: 0.1 })
            heroTl
                .fromTo(heroBadgeRef.current,
                    { opacity: 0, y: -16, filter: "blur(6px)" },
                    { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: "power3.out" }
                )
                .fromTo(heroTitleRef.current,
                    { opacity: 0, y: 40, skewX: -2 },
                    { opacity: 1, y: 0, skewX: 0, duration: 0.9, ease: "power4.out" }, "-=0.3"
                )
                .fromTo(heroSubRef.current,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, "-=0.5"
                )
                .fromTo(heroCtaRef.current,
                    { opacity: 0, y: 16, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(1.4)" }, "-=0.3"
                )
                .fromTo(heroCubeRef.current,
                    { opacity: 0, scale: 0.7 },
                    { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }, 0.1
                )
                .fromTo(signalBadgesRef.current?.children ?? [],
                    { opacity: 0, y: 12, scale: 0.9 },
                    { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.45, ease: "back.out(1.3)" }, 0.9
                )
            const cta = heroCtaRef.current

            if (cta) {
                cta.addEventListener("mouseenter", () =>
                    gsap.to(cta, { scale: 1.05, duration: 0.25, ease: "power2.out" })
                )

                cta.addEventListener("mouseleave", () =>
                    gsap.to(cta, { scale: 1, duration: 0.3, ease: "power2.inOut" })
                )
            }
            gsap.set(cardsOverlayRef.current, { y: "100vh" })

            ScrollTrigger.create({
                trigger: pageRef.current,
                start: "top top",
                end: "+=120%",
                scrub: 1,
                onUpdate: self => {
                    const p = self.progress
                    const slideProgress = gsap.utils.clamp(0, 1, (p - 0.1) / 0.55)
                    gsap.set(cardsOverlayRef.current, {
                        y: `${(1 - slideProgress) * 100}vh`,
                    })
                    const cubeProgress = gsap.utils.clamp(0, 1, (p - 0.25) / 0.35)
                    gsap.set(heroCubeRef.current, {
                        opacity: 1 - cubeProgress,
                        scale: 1 - cubeProgress * 0.3,
                    })
                }
            })

            ScrollTrigger.create({
                trigger: cardsOverlayRef.current,
                start: "top 80%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(cardRefs.current,
                        { opacity: 0, y: 40, scale: 0.94 },
                        {
                            opacity: 1, y: 0, scale: 1,
                            stagger: { amount: 0.5, from: "center" },
                            duration: 0.6,
                            ease: "back.out(1.4)",
                        }
                    )
                    gsap.fromTo(
                        [sectionLabelRef.current, sectionTitleRef.current, sectionDescRef.current],
                        { opacity: 0, y: 24 },
                        { opacity: 1, y: 0, stagger: 0.12, duration: 0.65, ease: "power3.out" }
                    )
                }
            })

            cardRefs.current.forEach(card => {
                if (!card) return
                card.addEventListener("mouseenter", () =>
                    gsap.to(card, { y: -6, scale: 1.02, borderColor: "rgba(234,179,8,.35)", duration: 0.25, ease: "power2.out" })
                )
                card.addEventListener("mouseleave", () =>
                    gsap.to(card, { y: 0, scale: 1, borderColor: "rgba(255,255,255,.08)", duration: 0.3, ease: "power2.inOut" })
                )
            })

            ScrollTrigger.create({
                trigger: metricsRef.current,
                start: "top 82%",
                once: true,
                onEnter: () => {
                    gsap.fromTo(metricItemRefs.current,
                        { opacity: 0, y: 24, scale: 0.92 },
                        { opacity: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.5, ease: "back.out(1.5)" }
                    )
                }
            })

        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef} style={{ background: "#080600", fontFamily: "'DM Sans',sans-serif" }}>
            <section style={{
                position: "sticky",
                top: 0,
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                padding: "80px 24px 60px",
                zIndex: 0,
            }}>
                <div ref={orb1Ref} style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", top: "-25%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(234,179,8,.15) 0%,transparent 65%)", filter: "blur(90px)", pointerEvents: "none" }} />
                <div ref={orb2Ref} style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", bottom: "5%", right: "-10%", background: "radial-gradient(circle,rgba(251,146,60,.1) 0%,transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
                <div style={{ position: "absolute", inset: 0, opacity: 0.025, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

                <div ref={heroCubeRef} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 0, opacity: 0, pointerEvents: "none" }}>
                    <AnimatedCube size={140} />
                </div>

                <div ref={heroBadgeRef} style={{ position: "relative", zIndex: 1, display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid rgba(234,179,8,.25)", borderRadius: 999, padding: "7px 16px", background: "rgba(234,179,8,.06)", marginBottom: 32, opacity: 0 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#eab308" }} className="pulse-dot" />
                    <span style={{ fontSize: 10, color: "#fde68a", letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 600 }}>AI Signal Intelligence</span>
                </div>

                <h1 ref={heroTitleRef} style={{ position: "relative", zIndex: 1, textAlign: "center", margin: "0 0 20px", fontFamily: "'Syne',sans-serif", opacity: 0 }}>
                    <span style={{ display: "block", fontSize: "clamp(44px,7vw,88px)", fontWeight: 800, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.02em" }}>Read the Market.</span>
                    <span style={{ display: "block", fontSize: "clamp(44px,7vw,88px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.02em", backgroundImage: "linear-gradient(135deg,#fde68a 0%,#f59e0b 45%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Before It Moves.</span>
                </h1>

                <p ref={heroSubRef} style={{ position: "relative", zIndex: 1, textAlign: "center", fontSize: "clamp(15px,2vw,18px)", color: "rgba(148,163,184,1)", maxWidth: 520, margin: "0 0 36px", lineHeight: 1.75, opacity: 0 }}>
                    ML model scans <strong style={{ color: "#fde68a" }}>200+ on-chain indicators</strong> in real time, generating Buy/Sell/Hold signals with confidence scores — before the crowd reacts.
                </p>

                <div ref={signalBadgesRef} style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                    <LiveSignalBadge type="BUY" pair="BTC/USDT" conf={87} />
                    <LiveSignalBadge type="SELL" pair="ETH/USDT" conf={74} />
                    <LiveSignalBadge type="BUY" pair="ARB/USDT" conf={91} />
                    <LiveSignalBadge type="HOLD" pair="SOL/USDT" conf={61} />
                </div>

                <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.4, zIndex: 1 }}>
                    <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,rgba(234,179,8,.6),transparent)" }} />
                </div>
            </section>

            <div
                style={{
                    position: "relative",
                    zIndex: 10,
                    minHeight: "220vh",
                }}
            >
                <div
                    ref={cardsOverlayRef}
                    style={{
                        background: "#080600",
                        minHeight: "100vh",
                        paddingTop: 80,
                        paddingBottom: 60,
                        paddingLeft: 24,
                        paddingRight: 24,
                        position: "sticky",
                        top: 0,
                        overflow: "hidden",
                    }}
                >
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to bottom,transparent,#080600)", pointerEvents: "none", zIndex: 1 }} />

                    <div style={{ position: "absolute", inset: 0, opacity: 0.018, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
                    <div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", top: "5%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(234,179,8,.07) 0%,transparent 65%)", filter: "blur(80px)", pointerEvents: "none" }} />

                    <div style={{ maxWidth: 1080, margin: "0 auto", position: "relative", zIndex: 2 }}>
                        <p ref={sectionLabelRef} style={{ textAlign: "center", fontSize: 11, color: "#f59e0b", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 14px", opacity: 0 }}>
                            AI Signal Engine
                        </p>
                        <h2 ref={sectionTitleRef} style={{ textAlign: "center", fontSize: "clamp(32px,5vw,56px)", fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", margin: "0 0 16px", letterSpacing: "-0.02em", lineHeight: 1.1, opacity: 0 }}>
                            Meet Your Signal Engine
                        </h2>
                        <p ref={sectionDescRef} style={{ textAlign: "center", fontSize: 16, color: "rgba(148,163,184,.85)", maxWidth: 460, margin: "0 auto 60px", lineHeight: 1.75, opacity: 0 }}>
                            A tireless data detective scanning every chain — surfacing patterns that elevate your edge.
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 14 }}>
                            {features.slice(0, 3).map((f, i) => (
                                <FeatureCard key={i} {...f} isCenter={i === 1} cardRef={el => cardRefs.current[i] = el} />
                            ))}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
                            {features.slice(3).map((f, i) => (
                                <FeatureCard key={i + 3} {...f} isCenter={i === 1} cardRef={el => cardRefs.current[i + 3] = el} />
                            ))}
                        </div>
                    </div>
                </div>
                <section ref={metricsRef} style={{ padding: "72px 24px", background: "rgba(234,179,8,.03)", borderTop: "1px solid rgba(234,179,8,.1)", borderBottom: "1px solid rgba(234,179,8,.1)" }}>
                    <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 2 }}>
                        {metrics.map((m, i) => (
                            <div key={i} ref={el => metricItemRefs.current[i] = el}
                                style={{ textAlign: "center", padding: "20px 12px", borderRight: i < metrics.length - 1 ? "1px solid rgba(234,179,8,.1)" : "none", opacity: 0 }}>
                                <p style={{ margin: "0 0 6px", fontSize: "clamp(28px,3vw,38px)", fontWeight: 800, color: "#fde68a", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>{m.val}</p>
                                <p style={{ margin: 0, fontSize: 11, color: "rgba(100,116,139,1)", textTransform: "uppercase", letterSpacing: "0.14em" }}>{m.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section style={{ padding: "110px 24px", textAlign: "center", background: "#080600", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(234,179,8,.08) 0%,transparent 65%)", filter: "blur(70px)", pointerEvents: "none" }} />
                    <p style={{ fontSize: 11, color: "#f59e0b", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 600, margin: "0 0 16px", position: "relative" }}>Get Started</p>
                    <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", margin: "0 0 18px", letterSpacing: "-0.02em", position: "relative" }}>
                        Start Analyzing
                    </h2>
                    <p style={{ fontSize: 16, color: "rgba(148,163,184,.8)", maxWidth: 420, margin: "0 auto 36px", lineHeight: 1.75, position: "relative" }}>
                        Join 12,000+ traders already using Corex Journal to get ahead of the market.
                    </p>
                    <div
                        ref={heroCtaRef}
                        className="relative flex items-center justify-center gap-3 flex-wrap"
                        style={{ opacity: 0 }}
                    >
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
                            <Icons.Brain />
                            Start Analyzing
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
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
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
            </div>

            <style>{`
        @keyframes pulse-dot {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:.4; transform:scale(1.3); }
        }
        .pulse-dot { animation: pulse-dot 1.8s ease-in-out infinite; }
        @media (max-width: 768px) {
          [style*="repeat(3,1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    )
}