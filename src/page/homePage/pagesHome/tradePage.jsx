import { useState, useEffect } from "react"
import axios from "axios"
import API_URL from "../../../service/apiUrl"
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
    XMarkIcon,
    MagnifyingGlassIcon,
    ArrowPathIcon,
    ArrowTrendingUpIcon,
    ArrowTrendingDownIcon,
    ChartBarIcon,
    BanknotesIcon,
    ScaleIcon,
    BriefcaseIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon,
} from "@heroicons/react/24/outline"

const emptyForm = {
    pair: "", type: "buy", status: "open",
    entryPrice: "", exitPrice: "", volume: "",
    stopLoss: "", takeProfit: "", profitLoss: "",
    date: "", notes: "",
}

const getId = (trade) => trade?._id || trade?.id

const formatDate = (value) => {
    if (!value) return "-"
    const d = new Date(value)
    if (isNaN(d.getTime())) return "-"
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
}

const formatNumber = (value) => {
    if (value === null || value === undefined || value === "") return "-"
    const num = Number(value)
    if (isNaN(num)) return "-"
    return num.toLocaleString("id-ID", { maximumFractionDigits: 5 })
}

function TypeBadge({ type }) {
    const isBuy = (type || "").toLowerCase() === "buy"
    return (
        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold
            ${isBuy ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"}`}>
            {isBuy ? <ArrowTrendingUpIcon className="h-3 w-3" /> : <ArrowTrendingDownIcon className="h-3 w-3" />}
            {isBuy ? "Buy" : "Sell"}
        </span>
    )
}

function StatusBadge({ status }) {
    const isOpen = (status || "").toLowerCase() === "open"
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold
            ${isOpen ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-gray-500/10 text-gray-400 border-gray-500/20"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${isOpen ? "bg-amber-400 animate-pulse" : "bg-gray-500"}`} />
            {isOpen ? "Open" : "Closed"}
        </span>
    )
}

function PLValue({ value, size = "sm" }) {
    const num = Number(value) || 0
    const isPos = num >= 0
    return (
        <span className={`font-bold tabular-nums ${isPos ? "text-emerald-400" : "text-rose-400"} ${size === "lg" ? "text-xl" : "text-sm"}`}>
            {isPos ? "+" : ""}{num.toLocaleString("id-ID", { maximumFractionDigits: 2 })}
        </span>
    )
}

function CountUp({ value, prefix = "", suffix = "" }) {
    const [display, setDisplay] = useState(0)
    useEffect(() => {
        const start = Date.now(), dur = 900
        const tick = () => {
            const pct = Math.min((Date.now() - start) / dur, 1)
            const eased = 1 - Math.pow(1 - pct, 3)
            setDisplay(Math.round(eased * value))
            if (pct < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }, [value])
    return <>{prefix}{display}{suffix}</>
}

function WinRing({ pct }) {
    const r = 18, c = 2 * Math.PI * r
    const [filled, setFilled] = useState(0)
    useEffect(() => { const t = setTimeout(() => setFilled(pct), 400); return () => clearTimeout(t) }, [pct])
    const color = pct >= 60 ? "#34d399" : pct >= 40 ? "#f59e0b" : "#f43f5e"
    return (
        <svg width="48" height="48" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r={r} fill="none" stroke="#1e1600" strokeWidth="4" />
            <circle cx="22" cy="22" r={r} fill="none" stroke={color} strokeWidth="4"
                strokeDasharray={`${(filled / 100) * c} ${c}`}
                strokeLinecap="round" transform="rotate(-90 22 22)"
                style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.34,1.56,0.64,1)" }} />
            <text x="22" y="25" textAnchor="middle" fontSize="8" fill={color} fontWeight="700">{pct}%</text>
        </svg>
    )
}

function StatCard({ icon, label, value, numeric, accent = "#f59e0b", ring }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.02]"
            style={{ background: "#0a0700", borderColor: "#1e1600" }}>
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-30"
                style={{ background: accent }} />
            <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] uppercase tracking-widest" style={{ color: "#4a3a00" }}>{label}</p>
                {ring ? ring : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ background: accent + "18" }}>
                        {icon}
                    </div>
                )}
            </div>
            <div className="text-2xl font-extrabold tracking-tight text-white">
                {numeric !== undefined ? <CountUp value={numeric} /> : value}
            </div>
        </div>
    )
}

function PnLBar({ trades }) {
    if (!trades.length) return null
    const closed = trades.filter(t => (t.status || "").toLowerCase() === "closed")
    if (!closed.length) return null

    const maxAbs = Math.max(...closed.map(t => Math.abs(Number(t.profitLoss) || 0)), 1)
    const last12 = closed.slice(-12)

    return (
        <div className="flex items-end gap-0.5 h-6 mb-0">
            {last12.map((t, i) => {
                const pl = Number(t.profitLoss) || 0
                const pct = (Math.abs(pl) / maxAbs) * 100
                return (
                    <div key={i} title={`${t.pair}: ${pl >= 0 ? "+" : ""}${pl.toFixed(2)}`}
                        className="flex-1 rounded-sm transition-all cursor-pointer hover:opacity-100 opacity-75"
                        style={{
                            height: `${Math.max(pct, 8)}%`,
                            background: pl >= 0 ? "#34d399" : "#f43f5e",
                            minHeight: 3,
                            alignSelf: "flex-end",
                        }}
                    />
                )
            })}
        </div>
    )
}

function Modal({ onClose, children, maxW = "max-w-lg" }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}>
            <div className={`max-h-[90vh] w-full ${maxW} overflow-y-auto rounded-2xl border p-6 shadow-2xl t-scroll`}
                style={{ background: "#0a0700", borderColor: "#1e1600" }}>
                {children}
            </div>
        </div>
    )
}

const inputClass = "w-full rounded-xl border px-3 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-amber-500/40"
const inputStyle = { background: "#0d0a00", borderColor: "#1e1600" }
const labelClass = "mb-1.5 block text-[10px] font-semibold uppercase tracking-widest"
const labelStyle = { color: "#4a3a00" }

export default function TradePage() {
    const [trades, setTrades] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)

    const [search, setSearch] = useState("")
    const [filterStatus, setFilterStatus] = useState("all")

    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState(emptyForm)
    const [submitting, setSubmitting] = useState(false)

    const [detailTrade, setDetailTrade] = useState(null)
    const [detailLoading, setDetailLoading] = useState(false)

    const [deleteTarget, setDeleteTarget] = useState(null)
    const [deleting, setDeleting] = useState(false)

    const getAuthConfig = () => {
        const token = localStorage.getItem("token")
        if (!token) { setError("Token tidak ditemukan, silakan login ulang."); return null }
        return { headers: { Authorization: `Bearer ${token}` } }
    }

    useEffect(() => { fetchTrades() }, [])

    useEffect(() => {
        if (!successMsg) return
        const t = setTimeout(() => setSuccessMsg(null), 3000)
        return () => clearTimeout(t)
    }, [successMsg])

    const fetchTrades = async () => {
        setLoading(true); setError(null)
        const config = getAuthConfig()
        if (!config) { setLoading(false); return }
        try {
            const res = await axios.get(`${API_URL}/trades`, config)
            const data = res.data?.data ?? res.data ?? []
            setTrades(Array.isArray(data) ? data : [])
        } catch { setError("Gagal memuat data trade. Coba lagi.") }
        finally { setLoading(false) }
    }

    const openAddForm = () => { setForm(emptyForm); setEditingId(null); setShowForm(true) }
    const openEditForm = (trade) => {
        setForm({
            pair: trade.pair || "", type: trade.type || "buy", status: trade.status || "open",
            entryPrice: trade.entryPrice ?? "", exitPrice: trade.exitPrice ?? "",
            volume: trade.volume ?? "", stopLoss: trade.stopLoss ?? "",
            takeProfit: trade.takeProfit ?? "", profitLoss: trade.profitLoss ?? "",
            date: trade.date ? String(trade.date).slice(0, 10) : "", notes: trade.notes || "",
        })
        setEditingId(getId(trade)); setShowForm(true)
    }
    const closeForm = () => { setShowForm(false); setEditingId(null); setForm(emptyForm) }

    const handleChange = (e) => { const { name, value } = e.target; setForm(p => ({ ...p, [name]: value })) }

    const handleSubmit = async (e) => {
        e.preventDefault(); setSubmitting(true); setError(null)
        const numericFields = ["entryPrice", "exitPrice", "volume", "stopLoss", "takeProfit", "profitLoss"]
        const payload = { ...form }
        numericFields.forEach(f => { payload[f] = payload[f] === "" ? null : Number(payload[f]) })
        const config = getAuthConfig()
        if (!config) { setSubmitting(false); return }
        try {
            if (editingId) { await axios.put(`${API_URL}/trades/${editingId}`, payload, config); setSuccessMsg("Trade berhasil diperbarui") }
            else { await axios.post(`${API_URL}/trades`, payload, config); setSuccessMsg("Trade berhasil ditambahkan") }
            closeForm(); fetchTrades()
        } catch { setError("Gagal menyimpan trade.") }
        finally { setSubmitting(false) }
    }

    const openDetail = async (trade) => {
        setDetailTrade(trade); setDetailLoading(true)
        const config = getAuthConfig()
        if (!config) { setDetailLoading(false); return }
        try {
            const res = await axios.get(`${API_URL}/trades/${getId(trade)}`, config)
            const data = res.data?.data ?? res.data
            if (data) setDetailTrade(data)
        } catch { setError("Gagal memuat detail trade.") }
        finally { setDetailLoading(false) }
    }

    const handleDelete = async () => {
        if (!deleteTarget) return
        setDeleting(true)
        const config = getAuthConfig()
        if (!config) { setDeleting(false); return }
        try {
            await axios.delete(`${API_URL}/trades/${getId(deleteTarget)}`, config)
            setTrades(prev => prev.filter(t => getId(t) !== getId(deleteTarget)))
            setSuccessMsg("Trade berhasil dihapus"); setDeleteTarget(null)
        } catch { setError("Gagal menghapus trade.") }
        finally { setDeleting(false) }
    }

    const filteredTrades = trades.filter(t => {
        const matchSearch = (t.pair || "").toLowerCase().includes(search.toLowerCase())
        const matchStatus = filterStatus === "all" || (t.status || "").toLowerCase() === filterStatus
        return matchSearch && matchStatus
    })

    const totalTrades = trades.length
    const totalPL = trades.reduce((sum, t) => sum + (Number(t.profitLoss) || 0), 0)
    const closedTrades = trades.filter(t => (t.status || "").toLowerCase() === "closed")
    const winCount = closedTrades.filter(t => Number(t.profitLoss) > 0).length
    const winRateNum = closedTrades.length > 0 ? Math.round((winCount / closedTrades.length) * 100) : 0
    const openCount = trades.filter(t => (t.status || "").toLowerCase() === "open").length

    return (
        <div className="min-h-screen px-6 py-8 text-white md:px-10" style={{ background: "#060400" }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
                * { font-family: 'Inter', sans-serif; }

                .t-scroll::-webkit-scrollbar { width: 3px; }
                .t-scroll::-webkit-scrollbar-thumb { background: #2a2010; border-radius: 99px; }
                .t-scroll::-webkit-scrollbar-thumb:hover { background: #f59e0b; }
                .t-scroll { scrollbar-width: thin; scrollbar-color: #2a2010 transparent; }

                .row-in {
                    animation: rowFade 0.3s ease both;
                }
                @keyframes rowFade {
                    from { opacity: 0; transform: translateX(-6px); }
                    to   { opacity: 1; transform: translateX(0); }
                }

                .toast-in {
                    animation: toastSlide 0.35s cubic-bezier(0.34,1.56,0.64,1) both;
                }
                @keyframes toastSlide {
                    from { opacity: 0; transform: translateY(-6px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                tr.trade-row td { transition: background 0.15s; }
                tr.trade-row:hover td { background: rgba(245,158,11,0.03); }
            `}</style>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">Trade Journal</h1>
                    <p className="mt-1 text-xs" style={{ color: "#4a3a00" }}>Kelola dan pantau semua aktivitas trading kamu</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={fetchTrades} title="Refresh"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border text-gray-500 transition-colors hover:text-white"
                        style={{ borderColor: "#1e1600", background: "#0a0700" }}>
                        <ArrowPathIcon className={`h-4 w-4 ${loading ? "animate-spin text-amber-400" : ""}`} />
                    </button>
                    <button onClick={openAddForm}
                        className="flex items-center gap-2 rounded-xl px-4 h-9 text-xs font-bold text-black transition-all hover:brightness-110"
                        style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                        <PlusIcon className="h-4 w-4" />
                        Tambah Trade
                    </button>
                </div>
            </div>

            {error && (
                <div className="toast-in mb-5 flex items-center gap-2 rounded-xl border border-rose-900/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-400">
                    <ExclamationTriangleIcon className="h-4 w-4 flex-shrink-0" />{error}
                </div>
            )}
            {successMsg && (
                <div className="toast-in mb-5 flex items-center gap-2 rounded-xl border border-emerald-900/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-400">
                    <CheckCircleIcon className="h-4 w-4 flex-shrink-0" />{successMsg}
                </div>
            )}

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-5">
                <StatCard label="Total Trade" numeric={totalTrades}
                    icon={<BriefcaseIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />} />
                <StatCard label="Total Profit / Loss"
                    value={
                        <span className={totalPL >= 0 ? "text-emerald-400" : "text-rose-400"}>
                            {totalPL >= 0 ? "+" : ""}{formatNumber(totalPL)}
                        </span>
                    }
                    icon={<BanknotesIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />}
                    accent={totalPL >= 0 ? "#34d399" : "#f43f5e"}
                />
                <StatCard label="Win Rate"
                    value={`${winRateNum}%`}
                    ring={<WinRing pct={winRateNum} />}
                    accent={winRateNum >= 60 ? "#34d399" : winRateNum >= 40 ? "#f59e0b" : "#f43f5e"}
                />
                <StatCard label="Posisi Terbuka" numeric={openCount}
                    icon={<ChartBarIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />}
                    accent="#f59e0b"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <div className="relative w-full sm:max-w-xs">
                    <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600" />
                    <input type="text" placeholder="Cari pair..."
                        value={search} onChange={e => setSearch(e.target.value)}
                        className={`${inputClass} pl-9`} style={inputStyle} />
                </div>
                <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: "#0a0700" }}>
                    {[{ id: "all", label: "Semua" }, { id: "open", label: "Open" }, { id: "closed", label: "Closed" }].map(tab => (
                        <button key={tab.id} onClick={() => setFilterStatus(tab.id)}
                            className="rounded-lg px-4 py-1.5 text-[10px] font-semibold transition-all"
                            style={filterStatus === tab.id
                                ? { background: "#1e1600", color: "#f59e0b", boxShadow: "0 1px 0 #f59e0b30" }
                                : { color: "#4a3a00" }
                            }>
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border" style={{ background: "#0a0700", borderColor: "#1e1600" }}>
                {loading ? (
                    <div className="flex flex-col items-center justify-center gap-3 py-16">
                        <ArrowPathIcon className="h-6 w-6 animate-spin text-amber-500" />
                        <p className="text-xs" style={{ color: "#4a3a00" }}>Memuat data trade...</p>
                    </div>
                ) : filteredTrades.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-3 py-20">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "#1e1600" }}>
                            <ChartBarIcon className="h-7 w-7" style={{ color: "#4a3a00" }} />
                        </div>
                        <p className="text-sm font-medium text-white">Belum ada data trade</p>
                        <p className="text-xs" style={{ color: "#4a3a00" }}>Mulai catat trade pertamamu</p>
                        <button onClick={openAddForm}
                            className="mt-2 flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-black"
                            style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                            <PlusIcon className="h-3.5 w-3.5" />
                            Tambah Trade Pertama
                        </button>
                    </div>
                ) : (
                    <>
                        {trades.length > 0 && (
                            <div className="px-5 pt-4 pb-2">
                                <p className="text-[9px] uppercase tracking-widest mb-2" style={{ color: "#4a3a00" }}>
                                    Recent P/L (last {Math.min(trades.filter(t => (t.status||"").toLowerCase()==="closed").length, 12)} closed)
                                </p>
                                <PnLBar trades={trades} />
                            </div>
                        )}

                        <div className="overflow-x-auto t-scroll">
                            <table className="w-full min-w-[800px] text-left">
                                <thead>
                                    <tr className="border-y" style={{ borderColor: "#1a1400", background: "#0d0a00" }}>
                                        {["Pair", "Tipe", "Entry", "Exit", "Volume", "P/L", "Status", "Tanggal", "Aksi"].map(h => (
                                            <th key={h} className="px-4 py-3 text-[9px] font-bold uppercase tracking-widest"
                                                style={{ color: "#4a3a00" }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTrades.map((trade, i) => (
                                        <tr key={getId(trade)}
                                            className="trade-row row-in border-b cursor-default"
                                            style={{ borderColor: "#0f0c00", animationDelay: `${i * 0.03}s` }}>
                                            <td className="px-4 py-3.5">
                                                <span className="font-bold text-white text-sm">{trade.pair || "-"}</span>
                                            </td>
                                            <td className="px-4 py-3.5"><TypeBadge type={trade.type} /></td>
                                            <td className="px-4 py-3.5 text-xs tabular-nums" style={{ color: "#a07820" }}>
                                                {formatNumber(trade.entryPrice)}
                                            </td>
                                            <td className="px-4 py-3.5 text-xs tabular-nums" style={{ color: "#a07820" }}>
                                                {formatNumber(trade.exitPrice)}
                                            </td>
                                            <td className="px-4 py-3.5 text-xs tabular-nums" style={{ color: "#a07820" }}>
                                                {formatNumber(trade.volume)}
                                            </td>
                                            <td className="px-4 py-3.5"><PLValue value={trade.profitLoss} /></td>
                                            <td className="px-4 py-3.5"><StatusBadge status={trade.status} /></td>
                                            <td className="px-4 py-3.5 text-xs" style={{ color: "#4a3a00" }}>
                                                {formatDate(trade.date)}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center justify-end gap-1">
                                                    {[
                                                        { icon: EyeIcon, title: "Lihat detail", action: () => openDetail(trade), hover: "hover:text-amber-400 hover:bg-amber-500/10" },
                                                        { icon: PencilSquareIcon, title: "Edit trade", action: () => openEditForm(trade), hover: "hover:text-amber-400 hover:bg-amber-500/10" },
                                                        { icon: TrashIcon, title: "Hapus trade", action: () => setDeleteTarget(trade), hover: "hover:text-rose-400 hover:bg-rose-500/10" },
                                                    ].map(({ icon: Icon, title, action, hover }) => (
                                                        <button key={title} onClick={action} title={title}
                                                            className={`flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 transition-all ${hover}`}>
                                                            <Icon className="h-3.5 w-3.5" />
                                                        </button>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex items-center justify-between px-5 py-3 border-t" style={{ borderColor: "#1a1400" }}>
                            <p className="text-[10px]" style={{ color: "#4a3a00" }}>
                                Menampilkan {filteredTrades.length} dari {trades.length} trade
                            </p>
                            <div className="flex items-center gap-3 text-[10px]" style={{ color: "#4a3a00" }}>
                                <span>Win: <span className="text-emerald-400 font-semibold">{winCount}</span></span>
                                <span>Loss: <span className="text-rose-400 font-semibold">{closedTrades.length - winCount}</span></span>
                                <span>Open: <span className="text-amber-400 font-semibold">{openCount}</span></span>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {showForm && (
                <Modal onClose={closeForm}>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-base font-bold text-white">{editingId ? "Edit Trade" : "Tambah Trade"}</h2>
                        <button onClick={closeForm}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 transition-colors hover:text-white">
                            <XMarkIcon className="h-4 w-4" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className={labelClass} style={labelStyle}>Pair</label>
                                <input type="text" name="pair" value={form.pair} onChange={handleChange}
                                    placeholder="cth: EUR/USD" required className={inputClass} style={inputStyle} />
                            </div>
                            <div>
                                <label className={labelClass} style={labelStyle}>Tipe</label>
                                <select name="type" value={form.type} onChange={handleChange} className={inputClass} style={inputStyle}>
                                    <option value="buy">Buy</option>
                                    <option value="sell">Sell</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass} style={labelStyle}>Status</label>
                                <select name="status" value={form.status} onChange={handleChange} className={inputClass} style={inputStyle}>
                                    <option value="open">Open</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                            {[
                                { name: "entryPrice", label: "Harga Entry" },
                                { name: "exitPrice", label: "Harga Exit" },
                                { name: "volume", label: "Volume / Lot" },
                                { name: "profitLoss", label: "Profit / Loss" },
                                { name: "stopLoss", label: "Stop Loss" },
                                { name: "takeProfit", label: "Take Profit" },
                            ].map(({ name, label }) => (
                                <div key={name}>
                                    <label className={labelClass} style={labelStyle}>{label}</label>
                                    <input type="number" step="any" name={name} value={form[name]} onChange={handleChange}
                                        placeholder="0.00" className={inputClass} style={inputStyle} />
                                </div>
                            ))}
                            <div className="col-span-2">
                                <label className={labelClass} style={labelStyle}>Tanggal</label>
                                <input type="date" name="date" value={form.date} onChange={handleChange}
                                    className={inputClass} style={inputStyle} />
                            </div>
                            <div className="col-span-2">
                                <label className={labelClass} style={labelStyle}>Catatan</label>
                                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
                                    placeholder="Tambahkan catatan / analisa..."
                                    className={`${inputClass} resize-none t-scroll`} style={inputStyle} />
                            </div>
                        </div>
                        <div className="flex items-center justify-end gap-2 pt-1">
                            <button type="button" onClick={closeForm}
                                className="rounded-xl border px-4 py-2.5 text-xs font-semibold text-gray-500 transition-colors hover:text-white"
                                style={{ borderColor: "#1e1600", background: "#0a0700" }}>
                                Batal
                            </button>
                            <button type="submit" disabled={submitting}
                                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-black transition-all hover:brightness-110 disabled:opacity-50"
                                style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                                {submitting && <ArrowPathIcon className="h-3.5 w-3.5 animate-spin" />}
                                {editingId ? "Simpan Perubahan" : "Tambah Trade"}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {detailTrade && (
                <Modal onClose={() => setDetailTrade(null)} maxW="max-w-md">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-base font-bold text-white">Detail Trade</h2>
                        <button onClick={() => setDetailTrade(null)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 hover:text-white transition-colors">
                            <XMarkIcon className="h-4 w-4" />
                        </button>
                    </div>

                    {detailLoading ? (
                        <div className="flex items-center justify-center gap-2 py-10 text-xs" style={{ color: "#4a3a00" }}>
                            <ArrowPathIcon className="h-4 w-4 animate-spin text-amber-500" />Memuat detail...
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-2xl font-extrabold text-white tracking-tight">{detailTrade.pair || "-"}</p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <TypeBadge type={detailTrade.type} />
                                        <StatusBadge status={detailTrade.status} />
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[9px] uppercase tracking-widest mb-1" style={{ color: "#4a3a00" }}>Profit / Loss</p>
                                    <PLValue value={detailTrade.profitLoss} size="lg" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 rounded-xl border p-4"
                                style={{ background: "#0d0a00", borderColor: "#1e1600" }}>
                                {[
                                    { label: "Harga Entry", val: formatNumber(detailTrade.entryPrice) },
                                    { label: "Harga Exit", val: formatNumber(detailTrade.exitPrice) },
                                    { label: "Volume / Lot", val: formatNumber(detailTrade.volume) },
                                    { label: "Tanggal", val: formatDate(detailTrade.date) },
                                    { label: "Stop Loss", val: formatNumber(detailTrade.stopLoss) },
                                    { label: "Take Profit", val: formatNumber(detailTrade.takeProfit) },
                                ].map(({ label, val }) => (
                                    <div key={label}>
                                        <p className="text-[9px] uppercase tracking-widest mb-1" style={{ color: "#4a3a00" }}>{label}</p>
                                        <p className="text-sm font-semibold text-white tabular-nums">{val}</p>
                                    </div>
                                ))}
                            </div>

                            {detailTrade.notes && (
                                <div>
                                    <p className="text-[9px] uppercase tracking-widest mb-1.5" style={{ color: "#4a3a00" }}>Catatan</p>
                                    <p className="rounded-xl border p-3 text-xs leading-relaxed" style={{ background: "#0d0a00", borderColor: "#1e1600", color: "#a07820" }}>
                                        {detailTrade.notes}
                                    </p>
                                </div>
                            )}

                            <div className="flex justify-end pt-2 border-t" style={{ borderColor: "#1a1400" }}>
                                <button onClick={() => { openEditForm(detailTrade); setDetailTrade(null) }}
                                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-black transition-all hover:brightness-110"
                                    style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                                    <PencilSquareIcon className="h-3.5 w-3.5" />
                                    Edit Trade
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            )}

            {deleteTarget && (
                <Modal onClose={() => setDeleteTarget(null)} maxW="max-w-sm">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-rose-500/10">
                            <ExclamationTriangleIcon className="h-5 w-5 text-rose-400" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-white">Hapus Trade?</h2>
                            <p className="mt-0.5 text-xs" style={{ color: "#4a3a00" }}>
                                Trade <span className="text-white font-semibold">{deleteTarget.pair}</span> akan dihapus permanen.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center justify-end gap-2">
                        <button onClick={() => setDeleteTarget(null)}
                            className="rounded-xl border px-4 py-2 text-xs font-semibold text-gray-500 transition-colors hover:text-white"
                            style={{ borderColor: "#1e1600", background: "#0a0700" }}>
                            Batal
                        </button>
                        <button onClick={handleDelete} disabled={deleting}
                            className="flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white transition-all hover:brightness-110 disabled:opacity-60">
                            {deleting && <ArrowPathIcon className="h-3.5 w-3.5 animate-spin" />}
                            Hapus
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    )
}