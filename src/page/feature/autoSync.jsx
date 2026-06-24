import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)
const Icons = {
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
    Bolt: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.818a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clipRule="evenodd" />
        </svg>
    ),
    Refresh: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903h-3.183a.75.75 0 1 0 0 1.5h4.992a.75.75 0 0 0 .75-.75V4.356a.75.75 0 0 0-1.5 0v3.18l-1.9-1.9A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm15.408 3.352a.75.75 0 0 0-.919.53 7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h3.183a.75.75 0 0 0 0-1.5H2.984a.75.75 0 0 0-.75.75v4.992a.75.75 0 0 0 1.5 0v-3.18l1.9 1.9a9 9 0 0 0 15.059-4.035.75.75 0 0 0-.53-.918Z" clipRule="evenodd" />
        </svg>
    ),
    Globe: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M21.721 12.752a9.711 9.711 0 0 0-.945-5.003 12.754 12.754 0 0 1-4.339 2.708 18.991 18.991 0 0 1-.214 4.772 17.165 17.165 0 0 0 5.498-2.477ZM14.634 15.55a17.324 17.324 0 0 0 .332-4.647c-.952.227-1.945.347-2.966.347-1.021 0-2.014-.12-2.966-.347a17.515 17.515 0 0 0 .332 4.647 17.385 17.385 0 0 0 5.268 0ZM9.772 17.119a18.963 18.963 0 0 0 4.456 0A17.182 17.182 0 0 1 12 21.724a17.18 17.18 0 0 1-2.228-4.605ZM7.777 15.23a18.87 18.87 0 0 1-.214-4.774 12.753 12.753 0 0 1-4.34-2.708 9.711 9.711 0 0 0-.944 5.004 17.165 17.165 0 0 0 5.498 2.477ZM21.356 14.752a9.765 9.765 0 0 1-7.478 6.817 18.64 18.64 0 0 0 1.988-4.718 18.627 18.627 0 0 0 5.49-2.098ZM2.644 14.752c1.682.971 3.53 1.688 5.49 2.099a18.64 18.64 0 0 0 1.988 4.718 9.765 9.765 0 0 1-7.478-6.817ZM13.878 2.43a9.755 9.755 0 0 1 6.116 3.986 11.267 11.267 0 0 1-3.746 2.504 18.63 18.63 0 0 0-2.37-6.49ZM12 2.276a17.152 17.152 0 0 1 2.805 7.121c-.897.23-1.837.353-2.805.353-.968 0-1.908-.122-2.805-.353A17.151 17.151 0 0 1 12 2.276ZM10.122 2.43a18.629 18.629 0 0 0-2.37 6.49 11.266 11.266 0 0 1-3.746-2.504 9.754 9.754 0 0 1 6.116-3.985Z" />
        </svg>
    ),
    Lock: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
        </svg>
    ),
    ChartBar: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75ZM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 0 1-1.875-1.875V8.625ZM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 0 1 3 19.875v-6.75Z" />
        </svg>
    ),
    Server: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M4.08 5.227A3 3 0 0 1 6.979 3H17.02a3 3 0 0 1 2.9 2.227l2.113 7.926A5.228 5.228 0 0 0 18.75 12H5.25a5.228 5.228 0 0 0-3.284 1.153L4.08 5.227Z" />
            <path fillRule="evenodd" d="M5.25 13.5a3.75 3.75 0 1 0 0 7.5h13.5a3.75 3.75 0 1 0 0-7.5H5.25Zm10.5 4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm3.75-.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" clipRule="evenodd" />
        </svg>
    ),
    Bell: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z" clipRule="evenodd" />
        </svg>
    ),
    Check: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
            <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
        </svg>
    ),
    Wifi: () => (
        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path fillRule="evenodd" d="M1.371 8.143c5.858-5.857 15.356-5.857 21.213 0a.75.75 0 0 1-1.06 1.061c-5.272-5.272-13.82-5.272-19.092 0a.75.75 0 0 1-1.06-1.06Zm3.535 3.536c3.975-3.975 10.42-3.975 14.394 0a.75.75 0 0 1-1.06 1.06c-3.39-3.389-8.885-3.389-12.274 0a.75.75 0 0 1-1.06-1.06Zm3.536 3.536c2.09-2.09 5.477-2.09 7.567 0a.75.75 0 0 1-1.06 1.06c-1.505-1.504-3.942-1.504-5.447 0a.75.75 0 0 1-1.06-1.06Zm3.534 3.536a.75.75 0 1 1 1.06 1.06.75.75 0 0 1-1.06-1.06Z" clipRule="evenodd" />
        </svg>
    ),
}

function PlatformNode({ label, icon, x, y, color, nodeRef, delay = 0 }) {
    return (
        <div ref={nodeRef} className="absolute flex flex-col items-center gap-1.5"
            style={{ left: x, top: y, transform: "translate(-50%,-50%)", opacity: 0 }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center relative"
                style={{ background: `rgba(${color},.12)`, border: `1px solid rgba(${color},.3)`, color: `rgb(${color})` }}>
                <div className="absolute inset-0 rounded-2xl animate-ping-slow"
                    style={{ background: `rgba(${color},.06)`, border: `1px solid rgba(${color},.15)` }} />
                {icon}
            </div>
            <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap"
                style={{ fontFamily: "'DM Sans',sans-serif", letterSpacing: "0.05em" }}>{label}</span>
        </div>
    )
}

function SyncOrb({ orbRef }) {
    return (
        <div ref={orbRef} className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: 0, zIndex: 10 }}>
            <div className="relative flex items-center justify-center w-20 h-20">
                <div className="absolute w-20 h-20 rounded-full border animate-spin-slow" style={{ borderColor: "rgba(234,179,8,.2)", borderTopColor: "rgba(234,179,8,.7)" }} />
                <div className="absolute w-14 h-14 rounded-full border animate-spin-reverse" style={{ borderColor: "rgba(234,179,8,.1)", borderBottomColor: "rgba(251,146,60,.6)" }} />
                <div className="absolute w-20 h-20 rounded-full" style={{ background: "radial-gradient(circle,rgba(234,179,8,.25) 0%,transparent 70%)", filter: "blur(8px)" }} />
                <div className="w-10 h-10 rounded-full flex items-center justify-center relative z-10"
                    style={{ background: "linear-gradient(135deg,rgba(234,179,8,.9),rgba(217,119,6,.8))", boxShadow: "0 0 20px rgba(234,179,8,.4)" }}>
                    <Icons.Refresh />
                </div>
            </div>
        </div>
    )
}

function useDataPackets(svgRef, pathIds, active) {
    useEffect(() => {
        if (!active || !svgRef.current) return
        const packets = []
        pathIds.forEach((id, i) => {
            const path = svgRef.current.querySelector(`#${id}`)
            if (!path) return
            const len = path.getTotalLength()
            const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle")
            dot.setAttribute("r", "3")
            dot.setAttribute("fill", i % 2 === 0 ? "#eab308" : "#f97316")
            dot.setAttribute("opacity", "0.9")
            svgRef.current.appendChild(dot)
            packets.push(dot)
            const animate = () => {
                const dur = 1.8 + Math.random() * 1.2
                const dl = Math.random() * 2
                gsap.fromTo({ t: 0 }, { t: 0 }, {
                    t: 1, duration: dur, delay: dl, ease: "power1.inOut",
                    onUpdate: function () {
                        const pt = path.getPointAtLength(this.targets()[0].t * len)
                        dot.setAttribute("cx", pt.x)
                        dot.setAttribute("cy", pt.y)
                    },
                    onStart: () => gsap.set(dot, { opacity: 1 }),
                    onComplete: animate,
                })
            }
            animate()
        })
        return () => packets.forEach(d => d.parentNode?.removeChild(d))
    }, [active])
}

function SyncRow({ platform, status, time, bytes, rowRef }) {
    const colors = { synced: "#10b981", syncing: "#f59e0b", queued: "#64748b" }
    const labels = { synced: "Synced", syncing: "Syncing…", queued: "Queued" }
    const c = colors[status]
    return (
        <div ref={rowRef} className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200"
            style={{ border: "1px solid rgba(255,255,255,.05)", background: "rgba(255,255,255,.02)", opacity: 0 }}>
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: c, boxShadow: status === "syncing" ? `0 0 8px ${c}` : "none" }}>
                {status === "syncing" && <div className="w-2 h-2 rounded-full animate-ping" style={{ background: c, opacity: 0.5 }} />}
            </div>
            <span className="flex-1 text-[13px] font-semibold text-slate-200" style={{ fontFamily: "'Syne',sans-serif" }}>{platform}</span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md" style={{ color: c, background: `rgba(${c === "#10b981" ? "16,185,129" : c === "#f59e0b" ? "245,158,11" : "100,116,139"},.1)`, fontFamily: "'DM Sans',sans-serif" }}>
                {labels[status]}
            </span>
            <span className="text-[11px] text-slate-500 tabular-nums" style={{ fontFamily: "'DM Sans',sans-serif" }}>{bytes}</span>
            <span className="text-[11px] text-slate-600 tabular-nums" style={{ fontFamily: "'DM Sans',sans-serif" }}>{time}</span>
        </div>
    )
}

function FeatureCard({ icon: Icon, title, desc, isCenter, cardRef }) {
    return (
        <div ref={cardRef}
            className="relative flex flex-col gap-4 rounded-2xl p-6 overflow-hidden cursor-default"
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

export default function AutoSyncPage() {
    const pageRef = useRef(null)
    const heroLabelRef = useRef(null)
    const heroTitleRef = useRef(null)
    const heroSubRef = useRef(null)
    const heroCtaRef = useRef(null)
    const heroBadgeRowRef = useRef(null)
    const orb1Ref = useRef(null)
    const orb2Ref = useRef(null)
    const vizContainerRef = useRef(null)
    const orbRef = useRef(null)
    const svgRef = useRef(null)
    const nodeRefs = useRef([])
    const sectionLabelRef = useRef(null)
    const sectionTitleRef = useRef(null)
    const cardRefs = useRef([])
    const rowRefs = useRef([])
    const metricsRef = useRef(null)
    const metricItemRefs = useRef([])
    const statsLabelRef = useRef(null)
    const statsTitleRef = useRef(null)
    const pipelineRef = useRef(null)
    const pipelineItemRefs = useRef([])

    const [packetsActive, setPacketsActive] = useState(false)

    const features = [
        { icon: Icons.Bolt, title: "Real-Time Sync", desc: "Sub-second data propagation across all connected platforms. Changes reflect instantly — no stale data, ever.", isCenter: false },
        { icon: Icons.Lock, title: "End-to-End Encryption", desc: "Every sync is wrapped in AES-256 encryption with mTLS transport. Your data is safe in flight and at rest.", isCenter: true },
        { icon: Icons.Globe, title: "Multi-Platform Bridge", desc: "Connect crypto exchanges, brokers, CRMs, ERPs, and databases. One hub that speaks every API dialect.", isCenter: false },
        { icon: Icons.ChartBar, title: "Audit & Analytics", desc: "Full sync history with per-record change tracking. Drill into what changed, when, and why — down to the millisecond.", isCenter: false },
        { icon: Icons.Server, title: "Conflict Resolution", desc: "Smart merge strategies handle simultaneous writes gracefully. Choose last-write-wins, field-level, or custom logic.", isCenter: true },
        { icon: Icons.Bell, title: "Instant Alerts", desc: "Get notified the moment a sync fails, slows, or detects anomalous data. Fix issues before users notice them.", isCenter: false },
    ]

    const syncRows = [
        { platform: "Binance API", status: "synced", time: "0.3s ago", bytes: "14.2 KB" },
        { platform: "Bybit Exchange", status: "syncing", time: "live", bytes: "8.7 KB" },
        { platform: "Database", status: "synced", time: "1.1s ago", bytes: "52.0 KB" },
        { platform: "Corex Journal", status: "synced", time: "0.8s ago", bytes: "2.3 KB" },
        { platform: "TradingView", status: "queued", time: "—", bytes: "—" },
        { platform: "Stripe Payments", status: "syncing", time: "live", bytes: "3.1 KB" },
    ]

    const metrics = [
        { val: "99.99%", label: "Uptime SLA" },
        { val: "<50ms", label: "Avg Sync Latency" },
        { val: "47+", label: "Integrations" },
        { val: "2B+", label: "Records Synced" },
        { val: "AES-256", label: "Encryption" },
        { val: "24/7", label: "Live Monitoring" },
    ]

    const pipeline = [
        { n: "01", title: "Connect Sources", desc: "Authorize any platform with OAuth2 or API keys. We handle token refresh and rate limits automatically." },
        { n: "02", title: "Map Data Fields", desc: "Drag-and-drop field mapper with type coercion, custom transforms, and formula support." },
        { n: "03", title: "Set Sync Rules", desc: "Define frequency (real-time, interval, or webhook), conflict strategy, and filtering conditions." },
        { n: "04", title: "Validate & Test", desc: "Dry-run the sync pipeline against a snapshot. Review diffs before writing to production." },
        { n: "05", title: "Go Live & Monitor", desc: "Activate the sync. Monitor latency, record counts, and error rates from a unified dashboard." },
    ]

    const nodes = [
        { label: "Binance", icon: <Icons.Bolt />, x: "50%", y: "8%", color: "234,179,8", id: "n0" },
        { label: "Database", icon: <Icons.Server />, x: "88%", y: "30%", color: "16,185,129", id: "n1" },
        { label: "TradingView", icon: <Icons.ChartBar />, x: "80%", y: "72%", color: "251,146,60", id: "n2" },
        { label: "Stripe", icon: <Icons.Lock />, x: "20%", y: "72%", color: "139,92,246", id: "n3" },
        { label: "CRM", icon: <Icons.Globe />, x: "12%", y: "30%", color: "244,63,94", id: "n4" },
    ]

    useDataPackets(svgRef, ["path0", "path1", "path2", "path3", "path4"], packetsActive)

    useEffect(() => {
        const ctx = gsap.context(() => {

            gsap.to(orb1Ref.current, { y: -55, x: 28, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" })
            gsap.to(orb2Ref.current, { y: 38, x: -24, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2.5 })

            const tl = gsap.timeline({ delay: 0.15 })
            tl.fromTo(heroLabelRef.current, { opacity: 0, y: -14, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out" })
                .fromTo(heroTitleRef.current, { opacity: 0, y: 44, skewX: -2 }, { opacity: 1, y: 0, skewX: 0, duration: 0.9, ease: "power4.out" }, "-=0.25")
                .fromTo(heroSubRef.current, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, "-=0.5")
                .fromTo(heroCtaRef.current, { opacity: 0, y: 16, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, "-=0.35")
                .fromTo(heroBadgeRowRef.current?.children ?? [], { opacity: 0, y: 10, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, stagger: 0.09, duration: 0.4, ease: "back.out(1.3)" }, "-=0.2")
            ScrollTrigger.create({
                trigger: vizContainerRef.current, start: "top 80%", once: true,
                onEnter: () => {
                    gsap.to(orbRef.current, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)" })
                    gsap.set(orbRef.current, { scale: 0 })

                    nodeRefs.current.forEach((n, i) => {
                        if (!n) return
                        gsap.to(n, { opacity: 1, scale: 1, duration: 0.5, delay: 0.2 + i * 0.1, ease: "back.out(1.5)" })
                        gsap.set(n, { scale: 0.6 })
                    })

                    const paths = svgRef.current?.querySelectorAll("path[id^='path']")
                    paths?.forEach((p, i) => {
                        const len = p.getTotalLength()
                        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
                        gsap.to(p, { strokeDashoffset: 0, duration: 1.0, delay: 0.3 + i * 0.1, ease: "power2.inOut" })
                    })
                    setTimeout(() => setPacketsActive(true), 1500)
                }
            })

            const cta = heroCtaRef.current?.querySelector("button")
            if (cta) {
                cta.addEventListener("mouseenter", () => gsap.to(cta, { scale: 1.05, duration: 0.22, ease: "power2.out" }))
                cta.addEventListener("mouseleave", () => gsap.to(cta, { scale: 1, duration: 0.28, ease: "power2.inOut" }))
            }

            ScrollTrigger.create({
                trigger: sectionLabelRef.current, start: "top 85%", once: true,
                onEnter: () => {
                    gsap.timeline()
                        .fromTo(sectionLabelRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" })
                        .fromTo(sectionTitleRef.current, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.7, ease: "power4.out" }, "-=0.35")
                }
            })

            ScrollTrigger.create({
                trigger: cardRefs.current[0], start: "top 83%", once: true,
                onEnter: () => {
                    gsap.fromTo(cardRefs.current,
                        { opacity: 0, y: 44, scale: 0.93 },
                        { opacity: 1, y: 0, scale: 1, stagger: { amount: 0.5, from: "center" }, duration: 0.6, ease: "back.out(1.4)" }
                    )
                }
            })

            cardRefs.current.forEach(c => {
                if (!c) return
                c.addEventListener("mouseenter", () => gsap.to(c, { y: -5, scale: 1.02, duration: 0.22, ease: "power2.out" }))
                c.addEventListener("mouseleave", () => gsap.to(c, { y: 0, scale: 1, duration: 0.28, ease: "power2.inOut" }))
            })

            ScrollTrigger.create({
                trigger: rowRefs.current[0], start: "top 85%", once: true,
                onEnter: () => {
                    gsap.fromTo(rowRefs.current,
                        { opacity: 0, x: -20 },
                        { opacity: 1, x: 0, stagger: 0.07, duration: 0.5, ease: "power3.out" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: metricsRef.current, start: "top 84%", once: true,
                onEnter: () => {
                    gsap.fromTo(metricItemRefs.current,
                        { opacity: 0, y: 22, scale: 0.93 },
                        { opacity: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.5, ease: "back.out(1.5)" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: statsLabelRef.current, start: "top 85%", once: true,
                onEnter: () => {
                    gsap.fromTo([statsLabelRef.current, statsTitleRef.current],
                        { opacity: 0, y: 22 },
                        { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }
                    )
                }
            })

            ScrollTrigger.create({
                trigger: pipelineRef.current, start: "top 83%", once: true,
                onEnter: () => {
                    gsap.fromTo(pipelineItemRefs.current,
                        { opacity: 0, x: -28 },
                        { opacity: 1, x: 0, stagger: 0.1, duration: 0.55, ease: "power3.out" }
                    )
                }
            })

        }, pageRef)

        return () => ctx.revert()
    }, [])

    const cx = 200, cy = 160
    const nodePositions = [
        { x: 200, y: 26 },
        { x: 352, y: 96 },
        { x: 320, y: 230 },
        { x: 80, y: 230 },
        { x: 48, y: 96 },
    ]

    return (
        <div ref={pageRef} className="min-h-screen" style={{ background: "#080600", fontFamily: "'DM Sans',sans-serif" }}>

            <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-16">

                <div ref={orb1Ref} className="absolute pointer-events-none" style={{ width: 900, height: 900, borderRadius: "50%", top: "-28%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle,rgba(234,179,8,.13) 0%,transparent 65%)", filter: "blur(90px)" }} />
                <div ref={orb2Ref} className="absolute pointer-events-none" style={{ width: 520, height: 520, borderRadius: "50%", bottom: "8%", right: "-8%", background: "radial-gradient(circle,rgba(251,146,60,.09) 0%,transparent 70%)", filter: "blur(60px)" }} />

                <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.024, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

                <div ref={heroLabelRef} className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8" style={{ border: "1px solid rgba(234,179,8,.25)", background: "rgba(234,179,8,.06)", opacity: 0 }}>
                    <div className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "#eab308" }} />
                    <span className="text-[10px] text-yellow-200 font-semibold tracking-[.22em] uppercase" style={{ fontFamily: "'DM Sans',sans-serif" }}>Auto Sync Engine</span>
                </div>

                <h1 ref={heroTitleRef} className="relative z-10 text-center mb-5" style={{ fontFamily: "'Syne',sans-serif", opacity: 0 }}>
                    <span className="block font-extrabold text-white" style={{ fontSize: "clamp(40px,6.5vw,82px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}>Sync Everything.</span>
                    <span className="block font-extrabold" style={{ fontSize: "clamp(40px,6.5vw,82px)", lineHeight: 1.08, letterSpacing: "-0.025em", backgroundImage: "linear-gradient(135deg,#fde68a 0%,#f59e0b 45%,#f97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Miss Nothing.</span>
                </h1>

                <p ref={heroSubRef} className="relative z-10 text-center max-w-[560px] mb-10" style={{ fontSize: "clamp(15px,1.8vw,18px)", color: "rgba(148,163,184,1)", lineHeight: 1.78, opacity: 0 }}>
                    Automatically synchronize data, transactions, and system updates across multiple platforms in <strong style={{ color: "#fde68a" }}>real time</strong> with secure and reliable automation.
                </p>

                <div ref={heroCtaRef} className="relative z-10 flex items-center gap-3 mb-14" style={{ opacity: 0 }}>
                </div>

                <div ref={heroBadgeRowRef} className="relative z-10 flex flex-wrap gap-2.5 justify-center mb-16" style={{ opacity: 0 }}>
                    {[
                        { txt: "99.99% Uptime", up: true },
                        { txt: "<50ms Latency", up: true },
                        { txt: "AES-256 Encrypted", up: true },
                        { txt: "47+ Integrations", up: true },
                    ].map((b, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                            style={{ border: "1px solid rgba(255,255,255,.06)", background: "rgba(255,255,255,.03)" }}>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span className="text-[11px] text-slate-400 font-medium" style={{ fontFamily: "'DM Sans',sans-serif" }}>{b.txt}</span>
                        </div>
                    ))}
                </div>

                <div ref={vizContainerRef} className="relative z-10 w-full max-w-3xl rounded-3xl overflow-hidden"
                    style={{ border: "1px solid rgba(234,179,8,.15)", background: "rgba(8,6,0,.85)", backdropFilter: "blur(24px)" }}>

                    <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "rgba(234,179,8,.1)" }}>
                        <div className="flex items-center gap-3">
                            <div className="flex gap-1.5">
                                {["#f43f5e", "#f59e0b", "#10b981"].map((c, i) => <div key={i} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />)}
                            </div>
                            <span className="text-[12px] text-slate-400 font-medium" style={{ fontFamily: "'DM Sans',sans-serif" }}>Auto Sync · Live Dashboard</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[11px] text-emerald-400 font-semibold" style={{ fontFamily: "'DM Sans',sans-serif" }}>6 platforms active</span>
                        </div>
                    </div>

                    <div className="relative" style={{ height: 320 }}>
                        <svg ref={svgRef} className="absolute inset-0 w-full h-full" viewBox="0 0 400 320" preserveAspectRatio="none">
                            {nodePositions.map((np, i) => (
                                <path key={i} id={`path${i}`}
                                    d={`M${cx},${cy} L${np.x},${np.y}`}
                                    fill="none"
                                    stroke={i % 2 === 0 ? "rgba(234,179,8,.35)" : "rgba(251,146,60,.25)"}
                                    strokeWidth="1.5"
                                    strokeDasharray="5 4"
                                />
                            ))}
                        </svg>

                        <SyncOrb orbRef={orbRef} />

                        {nodes.map((n, i) => (
                            <PlatformNode key={n.id} {...n} nodeRef={el => nodeRefs.current[i] = el} delay={i * 0.1} />
                        ))}
                    </div>

                    <div className="grid grid-cols-3 border-t" style={{ borderColor: "rgba(234,179,8,.08)" }}>
                        {[
                            { l: "Records Synced", v: "2.4B+" },
                            { l: "Data Transferred", v: "18.3 TB" },
                            { l: "Conflicts Resolved", v: "1,204" },
                        ].map((s, i) => (
                            <div key={i} className="px-5 py-4 text-center" style={{ borderRight: i < 2 ? "1px solid rgba(234,179,8,.06)" : "none" }}>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5" style={{ fontFamily: "'DM Sans',sans-serif" }}>{s.l}</p>
                                <p className="text-[16px] font-bold text-slate-200" style={{ fontFamily: "'Syne',sans-serif" }}>{s.v}</p>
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
                        <div key={i} ref={el => metricItemRefs.current[i] = el} className="text-center py-4 px-3"
                            style={{ borderRight: i < metrics.length - 1 ? "1px solid rgba(234,179,8,.1)" : "none", opacity: 0 }}>
                            <p className="font-extrabold mb-1.5 text-yellow-200" style={{ fontSize: "clamp(20px,2.2vw,30px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>{m.val}</p>
                            <p className="text-[11px] uppercase tracking-widest text-slate-500" style={{ fontFamily: "'DM Sans',sans-serif" }}>{m.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="relative py-28 px-6" style={{ background: "#080600" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.018, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
                <div className="max-w-5xl mx-auto">
                    <p ref={sectionLabelRef} className="text-center text-[11px] font-semibold uppercase tracking-[.25em] mb-3.5" style={{ color: "#f59e0b", opacity: 0, fontFamily: "'DM Sans',sans-serif" }}>
                        Core Capabilities
                    </p>
                    <h2 ref={sectionTitleRef} className="text-center font-extrabold text-white mb-20 leading-tight" style={{ fontSize: "clamp(28px,4vw,50px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", opacity: 0 }}>
                        Built for Reliability.<br />Designed for Scale.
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
                    <div className="grid grid-cols-2 gap-12 items-start">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[.22em] mb-2" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Live Status</p>
                            <h3 className="font-extrabold text-white mb-6 leading-tight" style={{ fontSize: "clamp(22px,3vw,34px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>
                                Every Platform,<br />Accounted For
                            </h3>
                            <div className="grid mb-2 px-4 text-[10px] text-slate-600 uppercase tracking-widest"
                                style={{ gridTemplateColumns: "1fr 90px 72px 56px", fontFamily: "'DM Sans',sans-serif" }}>
                                <span>Platform</span><span>Status</span><span>Size</span><span>Time</span>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                {syncRows.map((r, i) => (
                                    <SyncRow key={i} {...r} rowRef={el => rowRefs.current[i] = el} />
                                ))}
                            </div>
                        </div>

                        <div>
                            <p ref={statsLabelRef} className="text-[11px] font-semibold uppercase tracking-[.22em] mb-2" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif", opacity: 0 }}>How It Works</p>
                            <h3 ref={statsTitleRef} className="font-extrabold text-white mb-6 leading-tight" style={{ fontSize: "clamp(22px,3vw,34px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em", opacity: 0 }}>
                                From Connect<br />to Always-On Sync
                            </h3>

                            <div ref={pipelineRef} className="flex flex-col gap-0">
                                {pipeline.map((step, i) => (
                                    <div key={i} ref={el => pipelineItemRefs.current[i] = el} className="flex gap-4 relative" style={{ opacity: 0 }}>
                                        {i < pipeline.length - 1 && (
                                            <div className="absolute left-[19px] top-[38px] w-px" style={{ height: "calc(100% - 8px)", background: "linear-gradient(to bottom,rgba(234,179,8,.25),rgba(234,179,8,.04))" }} />
                                        )}
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold text-[11px] mt-1 relative z-10"
                                            style={{ background: "rgba(234,179,8,.1)", border: "1px solid rgba(234,179,8,.25)", color: "#fbbf24", fontFamily: "'Syne',sans-serif" }}>
                                            {step.n}
                                        </div>
                                        <div className="pb-6">
                                            <p className="text-[14px] font-bold text-slate-100 mb-1" style={{ fontFamily: "'Syne',sans-serif" }}>{step.title}</p>
                                            <p className="text-[12px] text-slate-500 leading-relaxed" style={{ fontFamily: "'DM Sans',sans-serif" }}>{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="py-24 px-6 relative overflow-hidden" style={{ background: "#080600" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.018, backgroundImage: "linear-gradient(rgba(234,179,8,1) 1px,transparent 1px),linear-gradient(90deg,rgba(234,179,8,1) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
                <div className="absolute pointer-events-none" style={{ width: 700, height: 700, borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(234,179,8,.06) 0%,transparent 65%)", filter: "blur(80px)" }} />

                <div className="max-w-5xl mx-auto">
                    <div className="rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(234,179,8,.18)", background: "linear-gradient(135deg,rgba(20,14,0,.98),rgba(12,8,0,.98))" }}>
                        <div className="p-12 grid grid-cols-2 gap-12 items-center">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[.22em] mb-3" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Enterprise Security</p>
                                <h2 className="font-extrabold text-white mb-5 leading-tight" style={{ fontSize: "clamp(24px,3.5vw,42px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>
                                    Your Data Never<br />Leaves Your Control
                                </h2>
                                <p className="text-slate-400 text-[15px] leading-relaxed mb-8" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                                    Every sync is encrypted end-to-end. Mutual TLS between services. Role-based access controls. SOC 2 Type II compliant with full audit logs you can export any time.
                                </p>
                                <div className="flex flex-col gap-2.5">
                                    {[
                                        "AES-256 encryption at rest & in transit",
                                        "SOC 2 Type II certified infrastructure",
                                        "Zero-knowledge architecture — we can't read your data",
                                        "GDPR & CCPA compliant by design",
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-2.5">
                                            <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                                                style={{ background: "rgba(16,185,129,.15)", border: "1px solid rgba(16,185,129,.3)", color: "#10b981" }}>
                                                <Icons.Check />
                                            </div>
                                            <span className="text-[13px] text-slate-300" style={{ fontFamily: "'DM Sans',sans-serif" }}>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-center">
                                <div className="relative w-56 h-56">
                                    <div className="absolute inset-0 rounded-full border border-dashed animate-spin-very-slow" style={{ borderColor: "rgba(234,179,8,.2)" }} />
                                    <div className="absolute inset-8 rounded-full border" style={{ borderColor: "rgba(234,179,8,.1)", background: "rgba(234,179,8,.03)" }} />
                                    <div className="absolute inset-16 rounded-full" style={{ background: "radial-gradient(circle,rgba(234,179,8,.2) 0%,transparent 70%)", filter: "blur(10px)" }} />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
                                            style={{ background: "linear-gradient(135deg,rgba(234,179,8,.15),rgba(234,179,8,.05))", border: "1px solid rgba(234,179,8,.3)", color: "#eab308" }}>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="36" height="36">
                                                <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.705-3.079Z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    </div>
                                    {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                                        <div key={i} className="absolute w-2 h-2 rounded-full" style={{
                                            top: "50%", left: "50%",
                                            background: i % 2 === 0 ? "#eab308" : "#10b981",
                                            transform: `rotate(${deg}deg) translateX(90px) translateY(-50%)`,
                                            opacity: 0.7,
                                            boxShadow: `0 0 6px ${i % 2 === 0 ? "#eab308" : "#10b981"}`,
                                        }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-28 px-6 text-center relative overflow-hidden" style={{ background: "rgba(5,4,0,.8)", borderTop: "1px solid rgba(234,179,8,.08)" }}>
                <div className="absolute pointer-events-none" style={{ width: 700, height: 700, borderRadius: "50%", top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(234,179,8,.08) 0%,transparent 65%)", filter: "blur(80px)" }} />
                <p className="text-[11px] font-semibold uppercase tracking-[.25em] mb-4 relative" style={{ color: "#f59e0b", fontFamily: "'DM Sans',sans-serif" }}>Get Started</p>
                <h2 className="font-extrabold text-white mb-5 relative leading-tight" style={{ fontSize: "clamp(28px,4.5vw,52px)", fontFamily: "'Syne',sans-serif", letterSpacing: "-0.025em" }}>
                    Stop Babysitting Your Data.<br />Let Auto Sync Handle It.
                </h2>
                <p className="text-slate-400 text-[16px] max-w-md mx-auto mb-10 relative leading-relaxed" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                    Join 12,000+ traders and teams already using Corex Journal to keep every platform in perfect sync — automatically.
                </p>
                <div className="relative flex items-center justify-center gap-3">
                    <button className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl font-bold text-white text-[15px]"
                        style={{ background: "linear-gradient(135deg,#eab308,#d97706)", border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                        <Icons.Wifi /> Enable Auto Sync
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

        @keyframes spin-slow    { to { transform: rotate(360deg); } }
        @keyframes spin-reverse { to { transform: rotate(-360deg); } }
        @keyframes spin-very-slow { to { transform: rotate(360deg); } }
        @keyframes ping-slow    { 0%,100% { opacity:.6; transform:scale(1); } 50% { opacity:0; transform:scale(1.4); } }

        .animate-spin-slow       { animation: spin-slow 3s linear infinite; }
        .animate-spin-reverse    { animation: spin-reverse 2.2s linear infinite; }
        .animate-spin-very-slow  { animation: spin-very-slow 18s linear infinite; }
        .animate-ping-slow       { animation: ping-slow 2.5s ease-in-out infinite; }

        @media (max-width: 900px) {
          .grid-cols-3 { grid-template-columns: 1fr !important; }
          .grid-cols-2 { grid-template-columns: 1fr !important; }
          .grid-cols-6 { grid-template-columns: repeat(3,1fr) !important; }
        }
      `}</style>
        </div>
    )
}