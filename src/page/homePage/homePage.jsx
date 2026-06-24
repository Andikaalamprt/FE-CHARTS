import { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import API_URL from "../../service/apiUrl"

const Icon = ({ d, size = 20, className = "", style }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        style={style}
    >
        <path d={d} />
    </svg>
)

const icons = {
    grid: "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
    chart: "M18 20V10M12 20V4M6 20v-6",
    activity: "M22 12h-4l-3 9L9 3l-3 9H2",
    message: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
    swap: "M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4",
    plus: "M12 5v14M5 12h14",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 0v3m0-12V3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M3 12H0m21 0h-3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12",
    transfer: "M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    goal: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0 0V12m0 0L8 8m4 4l4-4",
    calendar: "M3 4h18v18H3V4zm0 6h18M8 2v4M16 2v4",
    eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zm11 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    arrowRight: "M5 12h14M12 5l7 7-7 7",
    star: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z",
    trendUp: "M23 6l-9.5 9.5-5-5L1 18",
    wallet: "M21 12V7a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2m0-4h-6a2 2 0 0 0 0 4h6",
}

function AnimatedBarChart() {
    const rawData = [12, 18, 14, 22, 16, 25, 20, 18, 24, 22, 19, 23, 17, 21, 16, 20, 24, 18, 22]
    const [animated, setAnimated] = useState(false)
    const [liveData, setLiveData] = useState(rawData)
    const [tooltip, setTooltip] = useState(null)
    const [hoveredIdx, setHoveredIdx] = useState(null)
    const max = Math.max(...liveData)
    const labels = ["Sep 9", "Sep 13", "Sep 17", "Sep 21", "Sep 25", "Sep 27"]

    useEffect(() => {
        const t = setTimeout(() => setAnimated(true), 100)
        return () => clearTimeout(t)
    }, [])

    useEffect(() => {
        const interval = setInterval(() => {
            setLiveData(prev => {
                const next = [...prev]
                const idx = Math.floor(Math.random() * next.length)
                const delta = (Math.random() - 0.5) * 3
                next[idx] = Math.max(8, Math.min(28, next[idx] + delta))
                return next
            })
        }, 1800)
        return () => clearInterval(interval)
    }, [])

    const isHighlight = (i) => i >= 11 && i <= 14

    return (
        <div className="w-full select-none">
            <div className="flex items-end gap-[3px] h-24 relative">
                {liveData.map((value, index) => {
                    const pct = (value / max) * 100
                    const hl = isHighlight(index)
                    const hovered = hoveredIdx === index
                    return (
                        <div
                            key={index}
                            className="flex-1 flex flex-col justify-end relative group"
                            onMouseEnter={() => { setHoveredIdx(index); setTooltip({ index, value }) }}
                            onMouseLeave={() => { setHoveredIdx(null); setTooltip(null) }}
                        >
                            {hovered && (
                                <div
                                    className="absolute bottom-full mb-2 left-1/2 z-20 whitespace-nowrap rounded-lg px-2 py-1 text-[9px] font-semibold shadow-xl pointer-events-none"
                                    style={{
                                        transform: "translateX(-50%)",
                                        background: "#1e1600",
                                        color: "#f59e0b",
                                        border: "1px solid #f59e0b30",
                                    }}
                                >
                                    ${(value * 1000).toLocaleString()}
                                </div>
                            )}

                            <div
                                style={{
                                    height: animated ? `${pct}%` : "0%",
                                    transition: "height 0.7s cubic-bezier(0.34,1.56,0.64,1)",
                                    background: hl
                                        ? "linear-gradient(to top, #f59e0b, #fde68a)"
                                        : hovered
                                            ? "linear-gradient(to top, #3d3000, #f59e0b44)"
                                            : "linear-gradient(to top, #1e1600, #2e2200)",
                                    minHeight: 4,
                                    borderRadius: "3px 3px 1px 1px",
                                    boxShadow: hl ? "0 0 8px #f59e0b55" : "none",
                                    cursor: "pointer",
                                    transitionDelay: `${index * 0.03}s`,
                                }}
                            />
                        </div>
                    )
                })}
                {[25, 50, 75, 100].map(pct => (
                    <div
                        key={pct}
                        className="absolute left-0 right-0 pointer-events-none"
                        style={{
                            bottom: `${pct}%`,
                            borderTop: "1px dashed #1e1600",
                        }}
                    />
                ))}
            </div>
            <div className="flex justify-between mt-2 px-0.5">
                {labels.map(l => (
                    <span key={l} className="text-[8px]" style={{ color: "#4a3a00" }}>{l}</span>
                ))}
            </div>
        </div>
    )
}

function Sparkline({ color = "#f59e0b", up = true }) {
    const pts = up
        ? [20, 18, 22, 17, 24, 20, 26, 22, 28]
        : [20, 22, 19, 24, 18, 22, 16, 20, 14]
    const max = Math.max(...pts), min = Math.min(...pts)
    const range = max - min || 1
    const w = 64, h = 28
    const coords = pts.map((v, i) => [
        (i / (pts.length - 1)) * w,
        h - ((v - min) / range) * (h - 4) - 2
    ])
    const d = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ")

    return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
            <path d={d} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function DonutRing({ pct = 72, color = "#f59e0b", size = 44 }) {
    const r = 16, c = 2 * Math.PI * r
    const [filled, setFilled] = useState(0)
    useEffect(() => {
        const t = setTimeout(() => setFilled(pct), 300)
        return () => clearTimeout(t)
    }, [pct])
    return (
        <svg width={size} height={size} viewBox="0 0 40 40">
            <circle cx="20" cy="20" r={r} fill="none" stroke="#1e1600" strokeWidth="4" />
            <circle
                cx="20" cy="20" r={r} fill="none"
                stroke={color} strokeWidth="4"
                strokeDasharray={`${(filled / 100) * c} ${c}`}
                strokeLinecap="round"
                transform="rotate(-90 20 20)"
                style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.34,1.56,0.64,1)" }}
            />
            <text x="20" y="23" textAnchor="middle" fontSize="7" fill={color} fontWeight="700">{pct}%</text>
        </svg>
    )
}

function StatCard({ icon, label, value, color, sparkUp }) {
    return (
        <div className="rounded-2xl border p-4 flex items-center justify-between transition-all duration-300 hover:scale-[1.02] cursor-default group"
            style={{ background: "#0d0b00", borderColor: "#1e1600" }}
        >
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                    style={{ backgroundColor: color + "18" }}>
                    <Icon d={icon} size={16} style={{ color }} />
                </div>
                <div>
                    <p className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: "#4a3a00" }}>{label}</p>
                    <p className="text-white font-bold text-base tracking-tight">{value}</p>
                </div>
            </div>
            <Sparkline color={color} up={sparkUp} />
        </div>
    )
}

function HomePage() {
    const [plans, setPlans] = useState([])
    const [selectedPlan, setSelectedPlan] = useState("")
    const [activeTab, setActiveTab] = useState("history")
    const [summaryTab, setSummaryTab] = useState("activity")
    const [user, setUser] = useState(null)
    const [watchlists, setWatchlists] = useState([])
    const [watchlistLoading, setWatchlistLoading] = useState(false)
    const navigate = useNavigate()

    const name = user?.username || user?.email || "User"
    const role = user?.role || "free"
    const [rightContentOpen, setRightContentOpen] = useState(true)

    useEffect(() => {
        const saved = localStorage.getItem("rightContentOpen")
        if (saved !== null) setRightContentOpen(saved === "true")
        const handleToggle = (e) => setRightContentOpen(Boolean(e.detail?.open))
        window.addEventListener("right-content-toggle", handleToggle)
        return () => window.removeEventListener("right-content-toggle", handleToggle)
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("token")
        const savedUser = localStorage.getItem("user")
        if (!token) { navigate("/login", { replace: true }); return }
        try {
            const payload = JSON.parse(atob(token.split(".")[1]))
            const userData = savedUser ? JSON.parse(savedUser) : {}
            setUser({ ...payload, ...userData })
        } catch {
            localStorage.removeItem("token")
            localStorage.removeItem("user")
            navigate("/login", { replace: true })
        }
    }, [navigate])

    useEffect(() => {
        const getPlans = async () => {
            try {
                const res = await axios.get(`${API_URL}/membership/plans`)
                const activePlans = res.data?.data?.plans || []
                setPlans(activePlans.filter(p => p.slug !== role))
            } catch (err) { console.log("GET PLANS ERROR:", err) }
        }
        getPlans()
    }, [role])

    useEffect(() => {
        const getWatchlists = async () => {
            try {
                setWatchlistLoading(true)
                const token = localStorage.getItem("token")
                const res = await axios.get(`${API_URL}/watchlists`, {
                    headers: { Accept: "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
                })
                setWatchlists(readWatchlists(res.data))
            } catch (err) { console.log("GET WATCHLISTS ERROR:", err) }
            finally { setWatchlistLoading(false) }
        }
        getWatchlists()
    }, [])

    const handleUpgrade = () => {
        if (!selectedPlan) return
        const plan = plans.find(item => item.id === selectedPlan)
        if (!plan) return
        navigate(`/payment/${plan.id}/${plan.slug}`)
    }

    const transactions = [
        {
            date: "13 Mei, 2026",
            items: Array(9).fill(null).map((_, i) => ({
                icon: icons.swap, label: "example", tag: "Personal",
                color: "#f59e0b", amount: "-$example", neg: true,
                time: "13 Mei, 2026 at 10:00 AM"
            })),
        },
    ]

    return (
        <main
            className={`ml-16 min-h-screen p-6 overflow-x-hidden transition-all duration-500 ${rightContentOpen ? "mr-72" : "mr-0"}`}
            style={{ background: "#080600" }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

                * { font-family: 'Inter', sans-serif; }

                .tx-scroll::-webkit-scrollbar { width: 3px; }
                .tx-scroll::-webkit-scrollbar-track { background: transparent; margin: 8px 0; }
                .tx-scroll::-webkit-scrollbar-thumb { background: #2a2010; border-radius: 99px; }
                .tx-scroll::-webkit-scrollbar-thumb:hover { background: #f59e0b; }
                .tx-scroll { scrollbar-width: thin; scrollbar-color: #2a2010 transparent; }

                .card-hover {
                    transition: border-color 0.2s, box-shadow 0.2s;
                }
                .card-hover:hover {
                    border-color: #f59e0b30 !important;
                    box-shadow: 0 0 0 1px #f59e0b10, 0 8px 32px #f59e0b08;
                }

                .tab-active {
                    background: linear-gradient(135deg, #1e1600, #2a1e00);
                    box-shadow: 0 1px 0 #f59e0b40;
                }

                .glow-dot {
                    animation: blink 2s ease-in-out infinite;
                }
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                }

                .shine {
                    position: relative;
                    overflow: hidden;
                }
                .shine::after {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -75%;
                    width: 50%;
                    height: 200%;
                    background: linear-gradient(to right, transparent, rgba(255,255,255,0.04), transparent);
                    transform: skewX(-20deg);
                    animation: sweep 4s ease-in-out infinite;
                }
                @keyframes sweep {
                    0% { left: -75%; }
                    60%, 100% { left: 150%; }
                }

                .row-hover {
                    transition: background 0.15s;
                }
                .row-hover:hover { background: rgba(245,158,11,0.04); }
            `}</style>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 flex items-center justify-center text-black font-bold text-sm shadow-lg shadow-amber-500/25">
                            {name.charAt(0).toUpperCase()}
                        </div>
                        <span className="glow-dot absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#080600]" />
                    </div>
                    <div>
                        <h1 className="text-white font-bold text-lg tracking-tight leading-none mb-0.5">{name}</h1>
                        <p className="text-[11px]" style={{ color: "#4a3a00" }}>
                            {user?.email || "User Trial/Demo"} •&nbsp;
                            <span className="px-1.5 py-0.5 rounded-md text-[9px] font-semibold uppercase tracking-widest"
                                style={{ background: "#f59e0b18", color: "#f59e0b" }}>{role}</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={selectedPlan}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                        className="h-9 rounded-xl border px-3 text-xs outline-none"
                        style={{ background: "#0d0b00", borderColor: "#1e1600", color: "#78650a" }}
                    >
                        <option value="">Upgrade Plan</option>
                        {plans.map(plan => (
                            <option key={plan.id} value={plan.id}>{plan.name}</option>
                        ))}
                    </select>
                    <button
                        onClick={handleUpgrade}
                        disabled={!selectedPlan}
                        className="h-9 rounded-xl px-4 text-xs font-bold text-black transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                        style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
                    >
                        Upgrade ↗
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-5">
                <div className="shine relative rounded-2xl overflow-hidden col-span-1 row-span-2 p-5 card-hover"
                    style={{ background: "linear-gradient(145deg, #14100a, #0d0b00)", border: "1px solid #1e1600" }}
                >
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl" style={{ background: "#f59e0b" }} />
                        <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full blur-3xl" style={{ background: "#f97316" }} />
                    </div>

                    <div className="relative z-10 h-full flex flex-col justify-between" style={{ minHeight: 180 }}>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[9px] uppercase tracking-[0.2em] mb-1" style={{ color: "#78650a" }}>Payment Card</p>
                                <p className="text-white font-semibold text-sm">User Example</p>
                            </div>
                            <svg width="44" height="16" viewBox="0 0 60 20">
                                <ellipse cx="22" cy="10" rx="18" ry="10" fill="#eb001b" opacity="0.85" />
                                <ellipse cx="38" cy="10" rx="18" ry="10" fill="#f79e1b" opacity="0.85" />
                            </svg>
                        </div>

                        <div>
                            <div className="mb-4 mt-6">
                                <p className="text-[9px] uppercase tracking-widest mb-1.5" style={{ color: "#4a3a00" }}>Card Number</p>
                                <p className="text-gray-300 tracking-[0.22em] text-sm font-mono">•••• •••• •••• 1234</p>
                            </div>
                            <div className="flex gap-6 text-[9px] uppercase tracking-widest" style={{ color: "#78650a" }}>
                                <div>
                                    <div className="mb-0.5">Expires</div>
                                    <div className="text-white font-semibold text-xs">12/28</div>
                                </div>
                                <div>
                                    <div className="mb-0.5">CVV</div>
                                    <div className="text-white font-semibold text-xs">•••</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <StatCard icon={icons.chart} label="Total Earnings" value="$example" color="#f59e0b" sparkUp={true} />
                <StatCard icon={icons.activity} label="Expenses" value="$example" color="#ff4d6d" sparkUp={false} />
                <StatCard icon={icons.goal} label="Total Goals" value="$example" color="#f97316" sparkUp={true} />
                <div className="rounded-2xl border p-4 flex items-center justify-between card-hover transition-all hover:scale-[1.02] cursor-default"
                    style={{ background: "#0d0b00", borderColor: "#1e1600" }}
                >
                    <div className="flex items-center gap-3">
                        <DonutRing pct={72} color="#fbbf24" size={44} />
                        <div>
                            <p className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: "#4a3a00" }}>Weekly Stats</p>
                            <p className="text-white font-bold text-base">$example</p>
                        </div>
                    </div>
                    <div className="text-[10px] font-medium" style={{ color: "#78650a" }}>+12%</div>
                </div>
            </div>
            <div className="grid grid-cols-5 gap-4 items-start">
                <div className="col-span-2 rounded-2xl border card-hover p-5"
                    style={{ background: "#0d0b00", borderColor: "#1e1600" }}
                >
                    <div className="flex gap-1 bg-[#080600] rounded-xl p-1 mb-5">
                        {["activity", "spending", "income"].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setSummaryTab(tab)}
                                className={`flex-1 px-3 py-1.5 rounded-lg text-[10px] font-semibold capitalize transition-all ${summaryTab === tab ? "tab-active text-white" : "text-gray-600 hover:text-gray-400"}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="mb-4">
                        <p className="text-[9px] uppercase tracking-widest mb-1" style={{ color: "#4a3a00" }}>Activity Graph</p>
                        <p className="text-white font-extrabold text-2xl tracking-tight">$example</p>
                        <div className="flex items-center gap-1.5 mt-1">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#f59e0b" }} />
                            <p className="text-[9px]" style={{ color: "#4a3a00" }}>Sep 9 – Sep 27, 2026</p>
                        </div>
                    </div>

                    <AnimatedBarChart />
                </div>
                <div
                    className="col-span-3 rounded-2xl border card-hover flex flex-col overflow-hidden"
                    style={{ height: "480px", background: "#0d0b00", borderColor: "#1e1600" }}
                >
                    <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b flex-shrink-0"
                        style={{ borderColor: "#1a1400" }}
                    >
                        <div className="flex gap-1 bg-[#080600] rounded-xl p-1">
                            {["history", "upcoming", "watchlist"].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-1.5 rounded-lg text-[10px] font-semibold capitalize transition-all ${activeTab === tab ? "tab-active text-white" : "text-gray-600 hover:text-gray-400"}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-[9px] px-2.5 py-1.5 rounded-lg border"
                                style={{ background: "#080600", borderColor: "#1a1400", color: "#4a3a00" }}
                            >
                                Sep 6 – Sep 13
                            </span>
                            <button className="w-7 h-7 rounded-lg border flex items-center justify-center text-gray-600 hover:text-white transition-colors"
                                style={{ background: "#080600", borderColor: "#1a1400" }}>
                                <Icon d={icons.settings} size={12} />
                            </button>
                            <button className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:brightness-110"
                                style={{ background: "#f59e0b18", border: "1px solid #f59e0b30", color: "#f59e0b" }}>
                                <Icon d={icons.plus} size={12} />
                            </button>
                        </div>
                    </div>

                    <div className="tx-scroll overflow-y-auto flex-1 px-4 py-3">
                        {activeTab === "watchlist" ? (
                            <WatchlistCoinList watchlists={watchlists} loading={watchlistLoading} />
                        ) : (
                            <div className="flex flex-col gap-4 pr-1">
                                {transactions.map(({ date, items }) => (
                                    <div key={date}>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "#4a3a00" }}>
                                                {activeTab === "history" ? date : "Upcoming"}
                                            </span>
                                            <div className="flex-1 h-px" style={{ background: "#1a1400" }} />
                                            <span className="text-[9px] px-1.5 py-0.5 rounded-md" style={{ color: "#4a3a00", background: "#ffffff06" }}>
                                                {items.length} items
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-0.5">
                                            {items.map(({ icon, label, tag, color, amount, neg, time }, index) => (
                                                <div
                                                    key={index}
                                                    className="row-hover flex items-center justify-between py-2.5 px-3 rounded-xl group cursor-pointer"
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                                                            style={{ backgroundColor: color + "18" }}>
                                                            <Icon d={icon} size={13} style={{ color }} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-white text-xs font-medium truncate">{label}</p>
                                                            <p className="text-[9px] mt-0.5" style={{ color: "#4a3a00" }}>{time}</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                                                        <span className="text-[9px] px-2 py-0.5 rounded-md font-semibold"
                                                            style={{ backgroundColor: color + "18", color }}>
                                                            {tag}
                                                        </span>
                                                        <button className="w-6 h-6 rounded-lg flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                                                            style={{ background: "#ffffff08", color: "#4a3a00" }}
                                                            onMouseEnter={e => e.currentTarget.style.color = "#f59e0b"}
                                                            onMouseLeave={e => e.currentTarget.style.color = "#4a3a00"}
                                                        >
                                                            <Icon d={icons.eye} size={11} />
                                                        </button>
                                                        <span className="text-xs font-bold tabular-nums w-24 text-right"
                                                            style={{ color: neg ? "#ff4d6d" : "#f59e0b" }}>
                                                            {amount}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="flex-shrink-0 h-10 relative pointer-events-none">
                        <div className="absolute inset-0"
                            style={{ background: "linear-gradient(to top, #0d0b00, rgba(13,11,0,0.5), transparent)" }} />
                    </div>
                </div>
            </div>
        </main>
    )
}

function WatchlistCoinList({ watchlists, loading }) {
    const items = watchlists.flatMap(watchlist =>
        getWatchlistItems(watchlist).map(item => normalizeWatchlistCoin(item, watchlist))
    )

    if (loading) {
        return (
            <div className="flex flex-col gap-2">
                {[0, 1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between rounded-xl px-3 py-3" style={{ background: "#ffffff06" }}>
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 animate-pulse rounded-xl" style={{ background: "#ffffff10" }} />
                            <div>
                                <div className="h-3 w-20 animate-pulse rounded mb-2" style={{ background: "#ffffff10" }} />
                                <div className="h-2 w-12 animate-pulse rounded" style={{ background: "#ffffff10" }} />
                            </div>
                        </div>
                        <div className="h-4 w-16 animate-pulse rounded" style={{ background: "#ffffff10" }} />
                    </div>
                ))}
            </div>
        )
    }

    if (items.length === 0) {
        return (
            <div className="flex h-full min-h-[280px] items-center justify-center rounded-2xl border p-5 text-center"
                style={{ borderColor: "#1a1400", background: "#ffffff04" }}
            >
                <div>
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl" style={{ background: "#f59e0b12" }}>
                        <Icon d={icons.star} size={18} style={{ color: "#f59e0b" }} />
                    </div>
                    <p className="text-sm font-semibold text-white">Watchlist kosong</p>
                    <p className="mt-1 text-[10px]" style={{ color: "#4a3a00" }}>Klik bintang di Right Content untuk menambahkan coin.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-1.5 pr-1">
            {items.map((item, index) => (
                <div key={`${item.symbol}-${index}`}
                    className="row-hover flex items-center justify-between rounded-xl px-3 py-2.5 cursor-pointer"
                >
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl text-xs font-bold"
                            style={{ backgroundColor: item.color + "18", color: item.color }}>
                            {item.label}
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white">{item.name}</p>
                            <p className="mt-0.5 text-[9px]" style={{ color: "#4a3a00" }}>
                                {item.symbol} • {item.watchlistName}
                            </p>
                        </div>
                    </div>
                    <div className="ml-2 flex flex-shrink-0 items-center gap-2">
                        <span className="rounded-md px-2 py-0.5 text-[9px] font-semibold" style={{ background: "#f59e0b12", color: "#f59e0b" }}>
                            Favorite
                        </span>
                        <span className="w-24 text-right text-xs font-bold tabular-nums text-white">{item.priceText}</span>
                    </div>
                </div>
            ))}
        </div>
    )
}

function readWatchlists(data) {
    const value = unwrapData(data)
    if (!value) return []
    if (Array.isArray(value)) return value
    if (Array.isArray(value.watchlists)) return value.watchlists
    if (Array.isArray(value.data)) return value.data
    if (Array.isArray(value.result)) return value.result
    if (value.watchlist) return [value.watchlist]
    return []
}

function unwrapData(data) {
    if (!data) return null
    if (data.data !== undefined) return data.data
    if (data.result !== undefined) return data.result
    if (data.watchlists !== undefined) return data.watchlists
    return data
}

function getWatchlistItems(watchlist) {
    if (!watchlist) return []
    return watchlist.items || watchlist.coins || watchlist.assets || watchlist.watchlist_items || watchlist.watchlistItems || []
}

function normalizeWatchlistCoin(item, watchlist) {
    const symbol = String(
        item?.symbol || item?.ticker || item?.coin || item?.asset ||
        item?.coin_symbol || item?.coinSymbol || item?.item?.symbol || "COIN"
    ).replace("USDT", "").toUpperCase()

    const name = item?.name || item?.coinName || item?.coin_name || item?.item?.name || symbol
    const price = toNumber(item?.usd, item?.priceUsd, item?.price_usd, item?.price, item?.current_price, item?.lastPrice, item?.item?.price)
    const color = getCoinColor(symbol)

    return {
        symbol, name,
        label: symbol[0] || "?",
        color,
        watchlistName: watchlist?.name || watchlist?.title || watchlist?.label || "Watchlist",
        priceText: price != null
            ? new Intl.NumberFormat("id-ID", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(price)
            : "—",
        raw: item,
    }
}

function getCoinColor(symbol) {
    const colors = { BTC: "#f7931a", ETH: "#627eea", BNB: "#f3ba2f", SOL: "#14f195", XRP: "#cfd9e7", ADA: "#0033ad", DOGE: "#c2a633" }
    return colors[symbol] || "#f59e0b"
}

function toNumber(...values) {
    for (const value of values) {
        if (value === null || value === undefined || value === "") continue
        const cleaned = typeof value === "string"
            ? value.replaceAll(",", "").replaceAll("$", "").replaceAll("Rp", "").trim()
            : value
        const number = Number(cleaned)
        if (!Number.isNaN(number)) return number
    }
    return null
}

export default HomePage