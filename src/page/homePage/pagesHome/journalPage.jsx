import { useState, useEffect, useRef } from "react"
import axios from "axios"
import API_URL from "../../../service/apiUrl"
import {
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
    XMarkIcon,
    MagnifyingGlassIcon,
    ArrowPathIcon,
    BookOpenIcon,
    CalendarDaysIcon,
    TagIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon,
    FaceSmileIcon,
    FaceFrownIcon,
    MinusCircleIcon,
    SparklesIcon,
    ArrowsUpDownIcon,
    ArrowTrendingUpIcon,
    ArrowTrendingDownIcon,
    CurrencyDollarIcon,
    PlusIcon,
} from "@heroicons/react/24/outline"

const emptyForm = { title: "", content: "", mood: "neutral", tags: "", date: "" }

const moodConfig = {
    great:   { label: "Great",    icon: SparklesIcon,    color: "text-emerald-400", bg: "bg-emerald-500/10",  border: "border-emerald-500/20", dot: "#34d399" },
    good:    { label: "Good",     icon: FaceSmileIcon,   color: "text-amber-400",   bg: "bg-amber-500/10",    border: "border-amber-500/20",   dot: "#f59e0b" },
    neutral: { label: "Neutral",  icon: MinusCircleIcon, color: "text-gray-400",    bg: "bg-gray-500/10",     border: "border-gray-500/20",    dot: "#6b7280" },
    bad:     { label: "Bad",      icon: FaceFrownIcon,   color: "text-orange-400",  bg: "bg-orange-500/10",   border: "border-orange-500/20",  dot: "#fb923c" },
    terrible:{ label: "Terrible", icon: FaceFrownIcon,   color: "text-rose-400",    bg: "bg-rose-500/10",     border: "border-rose-500/20",    dot: "#f43f5e" },
}

const getId = (item) => item?._id || item?.id

const formatDate = (value) => {
    if (!value) return "-"
    const d = new Date(value)
    if (isNaN(d.getTime())) return "-"
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
}

const parseTags = (tags) => {
    if (Array.isArray(tags)) return tags
    if (typeof tags === "string") return tags.split(",").map(t => t.trim()).filter(Boolean)
    return []
}

function CountUp({ value }) {
    const [display, setDisplay] = useState(0)
    useEffect(() => {
        const start = Date.now()
        const duration = 900
        const tick = () => {
            const pct = Math.min((Date.now() - start) / duration, 1)
            const eased = 1 - Math.pow(1 - pct, 3)
            setDisplay(Math.round(eased * value))
            if (pct < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }, [value])
    return <>{display}</>
}

function MoodBadge({ mood }) {
    const config = moodConfig[mood] || moodConfig.neutral
    const Icon = config.icon
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${config.bg} ${config.color} ${config.border}`}>
            <Icon className="h-3 w-3" />
            {config.label}
        </span>
    )
}

function TradeChip({ trade }) {
    const isProfit = (trade.pnlAmount ?? 0) >= 0
    const Icon = isProfit ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
    return (
        <div className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${isProfit ? "border-emerald-900/30 bg-emerald-500/5" : "border-rose-900/30 bg-rose-500/5"}`}>
            <Icon className={`h-3.5 w-3.5 flex-shrink-0 ${isProfit ? "text-emerald-400" : "text-rose-400"}`} />
            <span className="font-semibold text-white">{trade.symbol}</span>
            <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${trade.tradeType === "BUY" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}>
                {trade.tradeType}
            </span>
            <span className={`ml-auto font-bold ${isProfit ? "text-emerald-400" : "text-rose-400"}`}>
                {isProfit ? "+" : ""}${trade.pnlAmount?.toFixed(2) ?? "0.00"}
            </span>
        </div>
    )
}

function StatCard({ icon, label, value, numeric, accent = "#f59e0b" }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.02]"
            style={{ background: "#0a0700", borderColor: "#1e1600" }}
        >
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-30"
                style={{ background: accent }} />

            <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] uppercase tracking-widest" style={{ color: "#4a3a00" }}>{label}</p>
                <div className="flex h-8 w-8 items-center justify-center rounded-xl" style={{ background: accent + "18" }}>
                    {icon}
                </div>
            </div>
            <div className="text-2xl font-extrabold tracking-tight text-white">
                {numeric !== undefined ? <CountUp value={numeric} /> : value}
            </div>
        </div>
    )
}

function MoodBar({ journals }) {
    const total = journals.length || 1
    const counts = journals.reduce((acc, j) => {
        const m = j.mood || "neutral"
        acc[m] = (acc[m] || 0) + 1
        return acc
    }, {})

    const order = ["great", "good", "neutral", "bad", "terrible"]
    const [animated, setAnimated] = useState(false)
    useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t) }, [])

    return (
        <div className="rounded-2xl border p-5" style={{ background: "#0a0700", borderColor: "#1e1600" }}>
            <p className="text-[10px] uppercase tracking-widest mb-3" style={{ color: "#4a3a00" }}>Mood Distribution</p>
            <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
                {order.map(m => {
                    const pct = ((counts[m] || 0) / total) * 100
                    if (!pct) return null
                    return (
                        <div key={m}
                            title={`${moodConfig[m].label}: ${counts[m] || 0}`}
                            className="rounded-full transition-all duration-1000"
                            style={{
                                width: animated ? `${pct}%` : "0%",
                                background: moodConfig[m].dot,
                                transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
                            }}
                        />
                    )
                })}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
                {order.map(m => (counts[m] ? (
                    <div key={m} className="flex items-center gap-1.5 text-[10px]" style={{ color: "#4a3a00" }}>
                        <span className="w-2 h-2 rounded-full" style={{ background: moodConfig[m].dot }} />
                        <span style={{ color: moodConfig[m].dot }}>{moodConfig[m].label}</span>
                        <span>({counts[m]})</span>
                    </div>
                ) : null))}
            </div>
        </div>
    )
}

const inputClass = "w-full rounded-xl border px-3 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-amber-500/40"
const inputStyle = { background: "#0d0a00", borderColor: "#1e1600" }
const labelClass = "mb-1.5 block text-[10px] font-semibold uppercase tracking-widest"
const labelStyle = { color: "#4a3a00" }

function Modal({ onClose, children, maxW = "max-w-lg" }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}>
            <div className={`max-h-[90vh] w-full ${maxW} overflow-y-auto rounded-2xl border p-6 shadow-2xl`}
                style={{ background: "#0a0700", borderColor: "#1e1600" }}>
                {children}
            </div>
        </div>
    )
}

export default function JournalPage() {
    const [journals, setJournals] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)

    const [search, setSearch] = useState("")
    const [filterMood, setFilterMood] = useState("all")
    const [sortOrder, setSortOrder] = useState("newest")

    const [showForm, setShowForm] = useState(false)
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState(emptyForm)
    const [submitting, setSubmitting] = useState(false)

    const [detailEntry, setDetailEntry] = useState(null)
    const [detailLoading, setDetailLoading] = useState(false)
    const [deleteTarget, setDeleteTarget] = useState(null)
    const [deleting, setDeleting] = useState(false)

    const getAuthConfig = () => {
        const token = localStorage.getItem("token")
        if (!token) { setError("Token tidak ditemukan, silakan login ulang."); return null }
        return { headers: { Authorization: `Bearer ${token}` } }
    }

    useEffect(() => { fetchJournals() }, [])

    useEffect(() => {
        if (!successMsg) return
        const t = setTimeout(() => setSuccessMsg(null), 3000)
        return () => clearTimeout(t)
    }, [successMsg])

    const fetchJournals = async () => {
        setLoading(true); setError(null)
        const config = getAuthConfig()
        if (!config) { setLoading(false); return }
        try {
            const res = await axios.get(`${API_URL}/journals/me/list`, config)
            const data = res.data?.data?.journals || res.data?.data || res.data?.journals || res.data || []
            setJournals(Array.isArray(data) ? data : [])
        } catch (err) {
            console.log("FETCH JOURNALS ERROR:", err)
            setError("Gagal memuat data jurnal. Coba lagi.")
        } finally { setLoading(false) }
    }

    const openCreateForm = () => { setForm(emptyForm); setEditingId(null); setShowForm(true) }
    const openEditForm = (entry) => {
        setForm({ title: entry.title || "", content: entry.content || "", mood: entry.mood || "neutral", tags: parseTags(entry.tags).join(", "), date: entry.date ? String(entry.date).slice(0, 10) : "" })
        setEditingId(getId(entry)); setShowForm(true)
    }
    const closeForm = () => { setShowForm(false); setEditingId(null); setForm(emptyForm) }

    const handleChange = (e) => { const { name, value } = e.target; setForm(p => ({ ...p, [name]: value })) }

    const handleSubmit = async (e) => {
        e.preventDefault(); setSubmitting(true); setError(null)
        const config = getAuthConfig()
        if (!config) { setSubmitting(false); return }
        const payload = { title: form.title, content: form.content, mood: form.mood, tags: parseTags(form.tags), date: form.date || undefined }
        try {
            if (editingId) { await axios.patch(`${API_URL}/journals/${editingId}`, payload, config); setSuccessMsg("Jurnal berhasil diperbarui") }
            else { await axios.post(`${API_URL}/journals`, payload, config); setSuccessMsg("Jurnal berhasil ditambahkan") }
            closeForm(); fetchJournals()
        } catch (err) { console.log("SAVE JOURNAL ERROR:", err); setError("Gagal menyimpan jurnal.") }
        finally { setSubmitting(false) }
    }

    const openDetail = async (entry) => {
        setDetailEntry(entry); setDetailLoading(true)
        const config = getAuthConfig()
        if (!config) { setDetailLoading(false); return }
        try {
            const res = await axios.get(`${API_URL}/journals/${getId(entry)}`, config)
            const data = res.data?.data?.journal || res.data?.data || res.data?.journal || res.data
            if (data) setDetailEntry(data)
        } catch (err) { console.log("DETAIL ERROR:", err); setError("Gagal memuat detail jurnal.") }
        finally { setDetailLoading(false) }
    }

    const handleDelete = async () => {
        if (!deleteTarget) return
        setDeleting(true)
        const config = getAuthConfig()
        if (!config) { setDeleting(false); return }
        try {
            await axios.delete(`${API_URL}/journals/${getId(deleteTarget)}`, config)
            setJournals(prev => prev.filter(j => getId(j) !== getId(deleteTarget)))
            setSuccessMsg("Jurnal berhasil dihapus"); setDeleteTarget(null)
        } catch (err) { console.log("DELETE ERROR:", err); setError("Gagal menghapus jurnal.") }
        finally { setDeleting(false) }
    }

    const filteredJournals = journals
        .filter(j => {
            const text = `${j.title || ""} ${j.content || ""}`.toLowerCase()
            return text.includes(search.toLowerCase()) && (filterMood === "all" || (j.mood || "neutral") === filterMood)
        })
        .sort((a, b) => {
            const dA = new Date(a.date || a.createdAt || 0).getTime()
            const dB = new Date(b.date || b.createdAt || 0).getTime()
            return sortOrder === "newest" ? dB - dA : dA - dB
        })

    const totalEntries = journals.length
    const now = new Date()
    const thisMonthCount = journals.filter(j => {
        const d = new Date(j.date || j.createdAt)
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    }).length
    const moodCounts = journals.reduce((acc, j) => { const m = j.mood || "neutral"; acc[m] = (acc[m] || 0) + 1; return acc }, {})
    const mostFrequentMood = Object.keys(moodCounts).length ? Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0][0] : null
    const totalPnl = journals.reduce((sum, j) => sum + (j.trades ?? []).reduce((s, t) => s + (t.pnlAmount ?? 0), 0), 0)

    return (
        <div className="min-h-screen px-6 py-8 text-white md:px-10" style={{ background: "#060400" }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
                * { font-family: 'Inter', sans-serif; }

                .card-enter {
                    animation: cardIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
                }
                @keyframes cardIn {
                    from { opacity: 0; transform: translateY(12px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0)   scale(1);    }
                }

                .toast-enter {
                    animation: toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both;
                }
                @keyframes toastIn {
                    from { opacity: 0; transform: translateY(-8px); }
                    to   { opacity: 1; transform: translateY(0); }
                }

                .j-scroll::-webkit-scrollbar { width: 3px; }
                .j-scroll::-webkit-scrollbar-thumb { background: #2a2010; border-radius: 99px; }
                .j-scroll::-webkit-scrollbar-thumb:hover { background: #f59e0b; }
                .j-scroll { scrollbar-width: thin; scrollbar-color: #2a2010 transparent; }
            `}</style>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">Trading Journal</h1>
                    <p className="mt-1 text-xs" style={{ color: "#4a3a00" }}>Catat refleksi, ide, dan evaluasi trading harianmu</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={fetchJournals} title="Refresh"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border text-gray-500 transition-colors hover:text-white"
                        style={{ borderColor: "#1e1600", background: "#0a0700" }}>
                        <ArrowPathIcon className={`h-4 w-4 ${loading ? "animate-spin text-amber-400" : ""}`} />
                    </button>
                    <button onClick={openCreateForm}
                        className="flex h-9 items-center gap-2 rounded-xl px-4 text-xs font-bold text-black transition-all hover:brightness-110"
                        style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                        <PlusIcon className="h-4 w-4" />
                        Tambah Jurnal
                    </button>
                </div>
            </div>

            {error && (
                <div className="toast-enter mb-5 flex items-center gap-2 rounded-xl border border-rose-900/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-400">
                    <ExclamationTriangleIcon className="h-4 w-4 flex-shrink-0" />{error}
                </div>
            )}
            {successMsg && (
                <div className="toast-enter mb-5 flex items-center gap-2 rounded-xl border border-emerald-900/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-400">
                    <CheckCircleIcon className="h-4 w-4 flex-shrink-0" />{successMsg}
                </div>
            )}

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-5">
                <StatCard label="Total Entri" numeric={totalEntries}
                    icon={<BookOpenIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />} />
                <StatCard label="Entri Bulan Ini" numeric={thisMonthCount}
                    icon={<CalendarDaysIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />} />
                <StatCard label="Mood Terbanyak"
                    value={mostFrequentMood ? <MoodBadge mood={mostFrequentMood} /> : <span className="text-gray-600 text-sm">—</span>}
                    icon={<FaceSmileIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />} />
                <StatCard label="Total PnL"
                    value={
                        <span className={totalPnl >= 0 ? "text-emerald-400" : "text-rose-400"}>
                            {totalPnl >= 0 ? "+" : ""}${totalPnl.toFixed(2)}
                        </span>
                    }
                    icon={<CurrencyDollarIcon className="h-4 w-4" style={{ color: "#f59e0b" }} />}
                    accent={totalPnl >= 0 ? "#34d399" : "#f43f5e"}
                />
            </div>
            {journals.length > 0 && <MoodBar journals={journals} />}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-xs">
                    <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600" />
                    <input type="text" placeholder="Cari judul atau isi jurnal..."
                        value={search} onChange={e => setSearch(e.target.value)}
                        className={`${inputClass} pl-9`} style={inputStyle} />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: "#0a0700" }}>
                        {[{ id: "all", label: "Semua" }, ...Object.entries(moodConfig).map(([id, cfg]) => ({ id, label: cfg.label }))].map(tab => (
                            <button key={tab.id} onClick={() => setFilterMood(tab.id)}
                                className="whitespace-nowrap rounded-lg px-3 py-1.5 text-[10px] font-semibold transition-all"
                                style={filterMood === tab.id
                                    ? { background: "#1e1600", color: "#f59e0b", boxShadow: "0 1px 0 #f59e0b30" }
                                    : { color: "#4a3a00" }
                                }>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <button onClick={() => setSortOrder(p => p === "newest" ? "oldest" : "newest")}
                        className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[10px] font-semibold transition-all hover:text-white"
                        style={{ background: "#0a0700", borderColor: "#1e1600", color: "#4a3a00" }}>
                        <ArrowsUpDownIcon className="h-3.5 w-3.5" />
                        {sortOrder === "newest" ? "Terbaru" : "Terlama"}
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border py-16"
                    style={{ background: "#0a0700", borderColor: "#1e1600" }}>
                    <ArrowPathIcon className="h-6 w-6 animate-spin text-amber-500" />
                    <p className="text-xs" style={{ color: "#4a3a00" }}>Memuat jurnal...</p>
                </div>
            ) : filteredJournals.length === 0 ? (
                <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border py-20"
                    style={{ background: "#0a0700", borderColor: "#1e1600" }}>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: "#1e1600" }}>
                        <BookOpenIcon className="h-7 w-7" style={{ color: "#4a3a00" }} />
                    </div>
                    <p className="text-sm font-medium text-white">Belum ada catatan jurnal</p>
                    <p className="text-xs" style={{ color: "#4a3a00" }}>Klik "Tambah Jurnal" untuk mulai mencatat</p>
                    <button onClick={openCreateForm}
                        className="mt-2 flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-black"
                        style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                        <PlusIcon className="h-3.5 w-3.5" />
                        Tambah Jurnal
                    </button>
                </div>
            ) : (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredJournals.map((entry, i) => {
                        const tags = parseTags(entry.tags)
                        const trades = entry.trades ?? []
                        const entryPnl = trades.reduce((s, t) => s + (t.pnlAmount ?? 0), 0)
                        const hasTrades = trades.length > 0
                        const moodCfg = moodConfig[entry.mood || "neutral"] || moodConfig.neutral

                        return (
                            <div key={getId(entry)}
                                className="card-enter group relative flex flex-col rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.015] hover:shadow-lg"
                                style={{
                                    background: "#0a0700",
                                    borderColor: "#1e1600",
                                    animationDelay: `${i * 0.04}s`,
                                }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = "#2e2200"}
                                onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1600"}
                            >
                                <div className="absolute top-0 left-5 right-5 h-px rounded-full" style={{ background: moodCfg.dot + "60" }} />

                                <div className="flex items-start justify-between gap-2 mt-1">
                                    <div className="flex items-center gap-1.5 text-[10px]" style={{ color: "#4a3a00" }}>
                                        <CalendarDaysIcon className="h-3 w-3" />
                                        {formatDate(entry.date || entry.createdAt)}
                                    </div>
                                    <MoodBadge mood={entry.mood || "neutral"} />
                                </div>

                                <h3 className="mt-3 line-clamp-1 text-sm font-bold text-white">
                                    {entry.title || "Tanpa Judul"}
                                </h3>
                                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed" style={{ color: "#6b5a1a" }}>
                                    {entry.content || "Tidak ada catatan."}
                                </p>

                                {hasTrades && (
                                    <div className="mt-3 space-y-1.5">
                                        {trades.slice(0, 2).map((trade, idx) => <TradeChip key={idx} trade={trade} />)}
                                        {trades.length > 2 && (
                                            <p className="text-center text-[10px]" style={{ color: "#4a3a00" }}>
                                                +{trades.length - 2} trade lainnya
                                            </p>
                                        )}
                                        <div className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-xs font-bold ${entryPnl >= 0 ? "bg-emerald-500/8 text-emerald-400" : "bg-rose-500/8 text-rose-400"}`}>
                                            <span className="font-normal" style={{ color: "#4a3a00" }}>Total PnL</span>
                                            {entryPnl >= 0 ? "+" : ""}${entryPnl.toFixed(2)}
                                        </div>
                                    </div>
                                )}

                                {tags.length > 0 && (
                                    <div className="mt-3 flex flex-wrap gap-1">
                                        {tags.slice(0, 3).map((tag, idx) => (
                                            <span key={idx} className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                                                style={{ background: "#1e1600", color: "#78650a" }}>
                                                <TagIcon className="h-2.5 w-2.5" />
                                                {tag}
                                            </span>
                                        ))}
                                        {tags.length > 3 && (
                                            <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px]"
                                                style={{ background: "#1e1600", color: "#4a3a00" }}>
                                                +{tags.length - 3}
                                            </span>
                                        )}
                                    </div>
                                )}

                                <div className="mt-4 flex items-center justify-end gap-1 border-t pt-3"
                                    style={{ borderColor: "#1a1400" }}>
                                    {[
                                        { icon: EyeIcon, title: "Baca jurnal", action: () => openDetail(entry), hover: "hover:text-amber-400" },
                                        { icon: PencilSquareIcon, title: "Edit jurnal", action: () => openEditForm(entry), hover: "hover:text-amber-400" },
                                        { icon: TrashIcon, title: "Hapus jurnal", action: () => setDeleteTarget(entry), hover: "hover:text-rose-400", danger: true },
                                    ].map(({ icon: Icon, title, action, hover, danger }) => (
                                        <button key={title} onClick={action} title={title}
                                            className={`flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 transition-all ${hover} ${danger ? "hover:bg-rose-500/10" : "hover:bg-white/5"}`}>
                                            <Icon className="h-3.5 w-3.5" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {showForm && (
                <Modal onClose={closeForm}>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-base font-bold text-white">{editingId ? "Edit Jurnal" : "Tambah Jurnal"}</h2>
                        <button onClick={closeForm}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-white/5 hover:text-white">
                            <XMarkIcon className="h-4 w-4" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className={labelClass} style={labelStyle}>Judul</label>
                            <input type="text" name="title" value={form.title} onChange={handleChange}
                                placeholder="cth: Evaluasi trading hari ini" required className={inputClass} style={inputStyle} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass} style={labelStyle}>Tanggal</label>
                                <input type="date" name="date" value={form.date} onChange={handleChange} className={inputClass} style={inputStyle} />
                            </div>
                            <div>
                                <label className={labelClass} style={labelStyle}>Mood</label>
                                <select name="mood" value={form.mood} onChange={handleChange} className={inputClass} style={inputStyle}>
                                    {Object.entries(moodConfig).map(([id, cfg]) => (
                                        <option key={id} value={id}>{cfg.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className={labelClass} style={labelStyle}>Catatan</label>
                            <textarea name="content" value={form.content} onChange={handleChange} rows={6}
                                placeholder="Tulis refleksi, analisa, atau pelajaran dari trading kamu..." required
                                className={`${inputClass} resize-none j-scroll`} style={inputStyle} />
                        </div>
                        <div>
                            <label className={labelClass} style={labelStyle}>Tag (pisahkan dengan koma)</label>
                            <input type="text" name="tags" value={form.tags} onChange={handleChange}
                                placeholder="cth: forex, disiplin, evaluasi" className={inputClass} style={inputStyle} />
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
                                {editingId ? "Simpan Perubahan" : "Tambah Jurnal"}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {detailEntry && (
                <Modal onClose={() => setDetailEntry(null)}>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-base font-bold text-white">Detail Jurnal</h2>
                        <button onClick={() => setDetailEntry(null)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-500 transition-colors hover:text-white">
                            <XMarkIcon className="h-4 w-4" />
                        </button>
                    </div>

                    {detailLoading ? (
                        <div className="flex items-center justify-center gap-2 py-10 text-xs" style={{ color: "#4a3a00" }}>
                            <ArrowPathIcon className="h-4 w-4 animate-spin text-amber-500" />Memuat detail...
                        </div>
                    ) : (
                        <div className="space-y-4 j-scroll">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-lg font-bold text-white">{detailEntry.title || "Tanpa Judul"}</h3>
                                    <div className="mt-1 flex items-center gap-1.5 text-[10px]" style={{ color: "#4a3a00" }}>
                                        <CalendarDaysIcon className="h-3 w-3" />
                                        {formatDate(detailEntry.date || detailEntry.createdAt)}
                                    </div>
                                </div>
                                <MoodBadge mood={detailEntry.mood || "neutral"} />
                            </div>

                            <div className="rounded-xl border p-4" style={{ background: "#0d0a00", borderColor: "#1e1600" }}>
                                <p className="whitespace-pre-wrap text-xs leading-relaxed" style={{ color: "#a07820" }}>
                                    {detailEntry.content || "Tidak ada catatan."}
                                </p>
                            </div>

                            {(detailEntry.trades ?? []).length > 0 && (
                                <div>
                                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#4a3a00" }}>Trades</p>
                                    <div className="space-y-2">
                                        {detailEntry.trades.map((trade, idx) => {
                                            const isProfit = (trade.pnlAmount ?? 0) >= 0
                                            return (
                                                <div key={idx} className={`rounded-xl border p-3 text-xs ${isProfit ? "border-emerald-900/30 bg-emerald-500/5" : "border-rose-900/30 bg-rose-500/5"}`}>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-bold text-white">{trade.symbol}</span>
                                                            <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${trade.tradeType === "BUY" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}>
                                                                {trade.tradeType}
                                                            </span>
                                                            <span style={{ color: "#4a3a00" }}>{trade.lotSize} lot</span>
                                                        </div>
                                                        <span className={`font-bold ${isProfit ? "text-emerald-400" : "text-rose-400"}`}>
                                                            {isProfit ? "+" : ""}${trade.pnlAmount?.toFixed(2)}
                                                        </span>
                                                    </div>
                                                    <div className="mt-2 flex gap-4 text-[10px]" style={{ color: "#4a3a00" }}>
                                                        <span>Entry <span className="text-gray-300 font-medium">{trade.entryPrice}</span></span>
                                                        <span>Exit <span className="text-gray-300 font-medium">{trade.exitPrice}</span></span>
                                                        <span className="ml-auto">{formatDate(trade.tradeDate)}</span>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            )}

                            {parseTags(detailEntry.tags).length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                    {parseTags(detailEntry.tags).map((tag, idx) => (
                                        <span key={idx} className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium"
                                            style={{ background: "#1e1600", color: "#78650a" }}>
                                            <TagIcon className="h-3 w-3" />{tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="flex items-center justify-end gap-2 pt-2 border-t" style={{ borderColor: "#1a1400" }}>
                                <button onClick={() => { openEditForm(detailEntry); setDetailEntry(null) }}
                                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-black transition-all hover:brightness-110"
                                    style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
                                    <PencilSquareIcon className="h-3.5 w-3.5" />
                                    Edit Jurnal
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
                            <h2 className="text-sm font-bold text-white">Hapus Jurnal?</h2>
                            <p className="mt-0.5 text-xs" style={{ color: "#4a3a00" }}>
                                Jurnal <span className="text-white font-semibold">"{deleteTarget.title}"</span> akan dihapus permanen.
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