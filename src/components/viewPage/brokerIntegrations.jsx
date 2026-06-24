import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { BROKERS } from "../../constants/brokers"
import { BoltIcon, ChartBarIcon, FolderIcon, ReceiptPercentIcon, ClipboardDocumentListIcon, LinkIcon, Squares2X2Icon, ArrowsRightLeftIcon, } from "@heroicons/react/24/outline"

gsap.registerPlugin(ScrollTrigger)

const FEATURE_COLUMNS = [
    {
        key: "autoSync",
        label: "Auto Sync",
        icon: BoltIcon,
    },
    {
        key: "pnlTracking",
        label: "PnL Tracking",
        icon: ChartBarIcon,
    },
    {
        key: "subAccounts",
        label: "Sub-Accounts",
        icon: FolderIcon,
    },
    {
        key: "feeBreakdown",
        label: "Fee Breakdown",
        icon: ReceiptPercentIcon,
    },
    {
        key: "copyTrade",
        label: "Copy Trade",
        icon: ClipboardDocumentListIcon,
    },
    {
        key: "onChain",
        label: "On-Chain",
        icon: LinkIcon,
    },
    {
        key: "options",
        label: "Options",
        icon: Squares2X2Icon,
    },
    {
        key: "spotSupport",
        label: "Spot Support",
        icon: ArrowsRightLeftIcon,
    },
]
const TAG_GROUPS = ["All", "CEX", "DEX", "Forex", "IDX", "Platform"]

function tagMatches(tag, group) {
    if (group === "All") return true
    return tag.startsWith(group)
}

function CheckIcon({ yes }) {
    return yes ? (
        <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 22, height: 22, borderRadius: "50%",
            background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)",
        }}>
            <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                <path d="M1 4.5L4 7.5L10 1.5" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </span>
    ) : (
        <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 22, height: 22, borderRadius: "50%",
            background: "rgba(100,116,139,0.06)", border: "1px solid rgba(100,116,139,0.12)",
        }}>
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="rgba(100,116,139,0.35)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        </span>
    )
}

function PulseDot() {
    return (
        <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 8, height: 8, marginRight: 5 }}>
            <span style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                background: "#34d399", opacity: 0.5,
                animation: "ping 1.6s ease-out infinite",
            }} />
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", position: "relative" }} />
            <style>{`@keyframes ping { 0%{transform:scale(1);opacity:.5} 80%,100%{transform:scale(2.3);opacity:0} }`}</style>
        </span>
    )
}

function FeatureScore({ broker }) {
    const count = Object.values(broker.features).filter(Boolean).length
    const total = FEATURE_COLUMNS.length
    const pct = Math.round((count / total) * 100)
    const color = pct >= 80 ? "#f59e0b" : pct >= 50 ? "#94a3b8" : "#475569"
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 64 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 9, color: "rgba(148,163,184,0.5)", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.1em", textTransform: "uppercase" }}>Coverage</span>
                <span style={{ fontSize: 10, fontWeight: 700, color, fontFamily: "'Syne', sans-serif" }}>{pct}%</span>
            </div>
            <div style={{ height: 3, background: "rgba(148,163,184,0.08)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})`, borderRadius: 2, transition: "width 0.6s ease" }} />
            </div>
        </div>
    )
}

export function BrokerIntegrations() {
    const sectionRef = useRef(null)
    const headerRef = useRef(null)
    const tableRef = useRef(null)
    const orbRef = useRef(null)
    const [activeGroup, setActiveGroup] = useState("All")
    const [hoveredRow, setHoveredRow] = useState(null)
    const [sortKey, setSortKey] = useState(null)
    const [sortDir, setSortDir] = useState(1)

    const filtered = BROKERS.filter(b => tagMatches(b.tag, activeGroup))

    const sorted = sortKey
        ? [...filtered].sort((a, b) => {
            const av = a.features[sortKey] ? 1 : 0
            const bv = b.features[sortKey] ? 1 : 0
            return (bv - av) * sortDir
        })
        : filtered

    const handleColSort = (key) => {
        if (sortKey === key) setSortDir(d => d * -1)
        else { setSortKey(key); setSortDir(-1) }
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(orbRef.current, { y: -28, x: 12, duration: 5.5, repeat: -1, yoyo: true, ease: "sine.inOut" })

            gsap.fromTo(headerRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
                    scrollTrigger: { trigger: headerRef.current, start: "top 85%", toggleActions: "play none none none" }
                }
            )
            gsap.fromTo(tableRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.15,
                    scrollTrigger: { trigger: tableRef.current, start: "top 88%", toggleActions: "play none none none" }
                }
            )
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            style={{
                position: "relative", overflow: "hidden",
                background: "#080600", padding: "96px 24px",
                fontFamily: "'DM Sans', sans-serif",
            }}
        >
            <div ref={orbRef} style={{
                position: "absolute", width: 480, height: 480,
                bottom: -80, right: -80, borderRadius: "50%", pointerEvents: "none",
                background: "radial-gradient(circle, rgba(217,119,6,0.2) 0%, transparent 70%)",
                filter: "blur(60px)",
            }} />
            <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                backgroundImage: "radial-gradient(circle, rgba(234,179,8,0.06) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
                maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
            }} />

            <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
                <div ref={headerRef} style={{ marginBottom: 48, opacity: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                        <div style={{ height: 1, width: 36, background: "linear-gradient(90deg, transparent, rgba(234,179,8,0.6))" }} />
                        <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.25em", color: "#facc15", fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>
                            Integrations
                        </span>
                        <div style={{ height: 1, width: 36, background: "linear-gradient(90deg, rgba(234,179,8,0.6), transparent)" }} />
                    </div>

                    <h2 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 700, color: "#fff", marginBottom: 12, lineHeight: 1.15, fontFamily: "'Syne', sans-serif" }}>
                        Integration with Top{" "}
                        <span style={{ backgroundImage: "linear-gradient(135deg, #fde68a 0%, #f59e0b 50%, #d97706 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                            Brokers & Platforms
                        </span>
                    </h2>

                    <p style={{ color: "rgba(148,163,184,0.75)", fontSize: 15, maxWidth: 520, lineHeight: 1.7 }}>
                        Connect your brokerage in seconds. Corex Journal syncs positions, PnL, and order history — no manual entry, ever.
                    </p>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
                    {TAG_GROUPS.map(g => (
                        <button
                            key={g}
                            onClick={() => setActiveGroup(g)}
                            style={{
                                padding: "6px 16px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                                fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em",
                                cursor: "pointer", transition: "all 0.25s ease",
                                border: activeGroup === g ? "1px solid rgba(234,179,8,0.5)" : "1px solid rgba(148,163,184,0.1)",
                                background: activeGroup === g ? "rgba(234,179,8,0.1)" : "rgba(255,255,255,0.02)",
                                color: activeGroup === g ? "#fbbf24" : "rgba(148,163,184,0.6)",
                            }}
                        >
                            {g}
                        </button>
                    ))}
                    <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(148,163,184,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
                        {sorted.length} brokers live
                    </span>
                </div>
                <div ref={tableRef} style={{
                    borderRadius: 20, overflow: "hidden", opacity: 0,
                    border: "1px solid rgba(148,163,184,0.08)",
                    boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
                }}>
                    <div className="hide-scrollbar" style={{overflowX: "auto",}}>
                        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 820 }}>
                            <thead>
                                <tr style={{ background: "linear-gradient(180deg, rgba(18,13,0,0.98) 0%, rgba(12,9,0,0.99) 100%)" }}>
                                    <th style={{
                                        padding: "16px 20px", textAlign: "left", fontSize: 9,
                                        textTransform: "uppercase", letterSpacing: "0.2em",
                                        color: "rgba(148,163,184,0.45)", fontWeight: 700,
                                        fontFamily: "'DM Sans', sans-serif",
                                        borderBottom: "1px solid rgba(234,179,8,0.08)",
                                        position: "sticky", left: 0,
                                        background: "rgba(12,9,0,0.99)",
                                        whiteSpace: "nowrap", minWidth: 200,
                                    }}>
                                        Broker / Platform
                                    </th>
                                    {FEATURE_COLUMNS.map(col => (
                                        <th
                                            key={col.key}
                                            onClick={() => handleColSort(col.key)}
                                            style={{
                                                padding: "14px 12px", textAlign: "center", fontSize: 9,
                                                textTransform: "uppercase", letterSpacing: "0.15em",
                                                color: sortKey === col.key ? "#fbbf24" : "rgba(148,163,184,0.45)",
                                                fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
                                                borderBottom: "1px solid rgba(234,179,8,0.08)",
                                                cursor: "pointer", userSelect: "none",
                                                whiteSpace: "nowrap",
                                                transition: "color 0.2s",
                                            }}
                                        >
                                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                                                <col.icon
                                                    style={{
                                                        width: 16,
                                                        height: 16,
                                                        strokeWidth: 1.8,
                                                    }}
                                                />
                                                <span>{col.label}</span>
                                                {sortKey === col.key && (
                                                    <span style={{ fontSize: 8, color: "#fbbf24" }}>{sortDir < 0 ? "▼" : "▲"}</span>
                                                )}
                                            </div>
                                        </th>
                                    ))}
                                    <th style={{
                                        padding: "14px 20px", textAlign: "right", fontSize: 9,
                                        textTransform: "uppercase", letterSpacing: "0.2em",
                                        color: "rgba(148,163,184,0.45)", fontWeight: 700,
                                        fontFamily: "'DM Sans', sans-serif",
                                        borderBottom: "1px solid rgba(234,179,8,0.08)",
                                        whiteSpace: "nowrap", minWidth: 100,
                                    }}>
                                        Coverage
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sorted.map((broker, i) => {
                                    const isHovered = hoveredRow === broker.name
                                    const isEven = i % 2 === 0
                                    return (
                                        <tr
                                            key={broker.name}
                                            onMouseEnter={() => setHoveredRow(broker.name)}
                                            onMouseLeave={() => setHoveredRow(null)}
                                            style={{
                                                background: isHovered
                                                    ? "linear-gradient(90deg, rgba(234,179,8,0.04) 0%, rgba(18,13,0,0.98) 100%)"
                                                    : isEven
                                                        ? "rgba(10,8,0,0.97)"
                                                        : "rgba(14,11,0,0.97)",
                                                transition: "background 0.25s ease",
                                                borderBottom: "1px solid rgba(148,163,184,0.04)",
                                            }}
                                        >
                                            <td style={{
                                                padding: "14px 20px",
                                                position: "sticky", left: 0,
                                                background: isHovered ? "rgba(20,15,0,0.99)" : isEven ? "rgba(10,8,0,0.99)" : "rgba(14,11,0,0.99)",
                                                transition: "background 0.25s ease",
                                                borderRight: "1px solid rgba(234,179,8,0.06)",
                                            }}>
                                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                                    <div style={{
                                                        width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                                                        display: "flex", alignItems: "center", justifyContent: "center",
                                                        fontSize: 10, fontWeight: 800, color: "#fbbf24",
                                                        fontFamily: "'Syne', sans-serif",
                                                        background: isHovered ? "rgba(234,179,8,0.15)" : "rgba(234,179,8,0.05)",
                                                        border: `1px solid ${isHovered ? "rgba(234,179,8,0.35)" : "rgba(234,179,8,0.12)"}`,
                                                        transition: "all 0.25s ease",
                                                    }}>
                                                        {broker.abbr}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontSize: 13, fontWeight: 700, color: isHovered ? "#f8fafc" : "#cbd5e1", fontFamily: "'Syne', sans-serif", whiteSpace: "nowrap" }}>
                                                            {broker.name}
                                                        </div>
                                                        <div style={{
                                                            fontSize: 9, marginTop: 3, display: "inline-block",
                                                            padding: "2px 8px", borderRadius: 4,
                                                            color: "rgba(234,179,8,0.55)", fontFamily: "'DM Sans', sans-serif",
                                                            letterSpacing: "0.1em", textTransform: "uppercase",
                                                            border: "1px solid rgba(234,179,8,0.1)",
                                                            background: "rgba(234,179,8,0.04)",
                                                        }}>
                                                            {broker.tag}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            {FEATURE_COLUMNS.map(col => (
                                                <td key={col.key} style={{ padding: "14px 12px", textAlign: "center" }}>
                                                    <CheckIcon yes={broker.features[col.key]} />
                                                </td>
                                            ))}
                                            <td style={{ padding: "14px 20px" }}>
                                                <FeatureScore broker={broker} />
                                            </td>

                                        </tr>
                                    )
                                })}
                            </tbody>

                        </table>
                    </div>
                    <div style={{
                        padding: "14px 20px",
                        background: "rgba(8,6,0,0.98)",
                        borderTop: "1px solid rgba(234,179,8,0.06)",
                        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(148,163,184,0.45)", fontFamily: "'DM Sans', sans-serif" }}>
                                <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none"><path d="M1 3.5L3 5.5L8 1.5" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </span>
                                Supported
                            </span>
                            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(148,163,184,0.45)", fontFamily: "'DM Sans', sans-serif" }}>
                                <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(100,116,139,0.06)", border: "1px solid rgba(100,116,139,0.12)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="7" height="7" viewBox="0 0 7 7" fill="none"><path d="M1 1L6 6M6 1L1 6" stroke="rgba(100,116,139,0.35)" strokeWidth="1.3" strokeLinecap="round" /></svg>
                                </span>
                                Not available
                            </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <PulseDot />
                            <span style={{ fontSize: 11, color: "#34d399", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                                All integrations live
                            </span>
                        </div>
                    </div>
                </div>
                <div style={{ marginTop: 24, textAlign: "center" }}>
                    <p style={{ fontSize: 13, color: "rgba(148,163,184,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
                        Don't see your broker?{" "}
                        <span style={{ color: "#fbbf24", cursor: "pointer", textDecoration: "underline", textDecorationStyle: "dotted", textUnderlineOffset: 3 }}>
                            Request an integration →
                        </span>
                    </p>
                </div>

            </div>
        </section>
    )
}