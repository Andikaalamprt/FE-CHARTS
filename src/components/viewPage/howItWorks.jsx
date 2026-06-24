import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import GlowOrb from "../../components/viewPage/ui/glowOrb"

gsap.registerPlugin(ScrollTrigger)

export default function HowItWorks() {
    const sectionRef = useRef(null)
    const labelRef = useRef(null)
    const headingRef = useRef(null)
    const connLineRef = useRef(null)
    const stepsRef = useRef([])
    const dotsRef = useRef([])
    const badgesRef = useRef([])
    const numsRef = useRef([])

    const steps = [
        { num: "01", title: "Connect Your Portfolio", desc: "Link wallets via read-only API or import manually. We support 500+ exchanges and all major blockchains. No private keys ever stored." },
        { num: "02", title: "Set Your Strategy", desc: "Choose your trading style — scalper, swing trader, or long-term holder. Corex Journal calibrates signal sensitivity to match your risk profile." },
        { num: "03", title: "Receive AI Signals", desc: "Get actionable signals with confidence levels, target prices, stop-loss zones, and the on-chain rationale behind each recommendation." },
        { num: "04", title: "Execute & Track", desc: "Execute via integrated brokers or your own exchange. Track P&L, performance attribution, and signal accuracy over time." },
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    once: true,
                },
            })
            tl.fromTo(labelRef.current,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
                0.3
            )
            tl.fromTo(headingRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
                0.5
            )
            if (connLineRef.current) {
                tl.fromTo(connLineRef.current,
                    { width: "0%" },
                    { width: "100%", duration: 1, ease: "power2.inOut" },
                    0.9
                )
            }
            tl.fromTo(stepsRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "power3.out" },
                1.0
            )
            badgesRef.current.forEach((badge, i) => {
                tl.fromTo(badge,
                    { rotateY: -25, scale: 0.85 },
                    { rotateY: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
                    1.0 + i * 0.15
                )
            })
            numsRef.current.forEach((num, i) => {
                tl.fromTo(num,
                    { opacity: 0, scale: 0.5 },
                    { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" },
                    1.15 + i * 0.15
                )
            })
            tl.to(dotsRef.current,
                { opacity: 1, scale: 1, duration: 0.4, stagger: 0.15, ease: "back.out(2)" },
                1.5
            )
            gsap.to(dotsRef.current, {
                boxShadow: "0 0 18px rgba(251,191,36,1)",
                scale: 1.35,
                repeat: -1,
                yoyo: true,
                duration: 1.2,
                stagger: 0.3,
                ease: "sine.inOut",
                delay: 2.2,
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            id="how-it-works"
            className="relative bg-[#080600] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
        >
            <GlowOrb className="w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-orange-700 bottom-0 left-0" />

            <div className="max-w-6xl mx-auto relative">
                <div className="text-center mb-12 sm:mb-16">
                    <span
                        ref={labelRef}
                        className="text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-amber-400 font-semibold opacity-0"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                        The Process
                    </span>
                    <h2
                        ref={headingRef}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 opacity-0"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                        From Data to{" "}
                        <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                            Decision
                        </span>
                        , in Seconds
                    </h2>
                </div>
                <div className="relative">
                    <div className="absolute top-8 left-0 right-0 h-px hidden md:block overflow-hidden">
                        <div
                            ref={connLineRef}
                            className="h-full bg-gradient-to-r from-transparent via-slate-700 to-transparent"
                            style={{ width: "0%" }}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
                        {steps.map((step, i) => (
                            <div
                                key={step.num}
                                ref={el => stepsRef.current[i] = el}
                                className="relative text-center md:text-left opacity-0"
                            >
                                <div
                                    ref={el => dotsRef.current[i] = el}
                                    className="hidden md:block absolute top-5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-400 opacity-0 z-10"
                                    style={{ boxShadow: "0 0 10px rgba(251,191,36,0.8)" }}
                                />
                                <div
                                    ref={el => badgesRef.current[i] = el}
                                    className="inline-flex w-14 sm:w-16 h-14 sm:h-16 rounded-2xl border border-slate-700 bg-[#0d0a00] items-center justify-center mb-4 sm:mb-5 relative mx-auto md:mx-0"
                                >
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-amber-600/10" />
                                    <span
                                        ref={el => numsRef.current[i] = el}
                                        className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent opacity-0"
                                        style={{ fontFamily: "'Syne', sans-serif" }}
                                    >
                                        {step.num}
                                    </span>
                                </div>

                                <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
                                    {step.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}