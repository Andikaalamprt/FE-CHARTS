import { useState, useEffect, useCallback } from "react"
import API_URL from "../../../service/apiUrl"
import {
  NewspaperIcon,
  GlobeAltIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BoltIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  ChevronRightIcon,
  ClockIcon,
  TagIcon,
  FireIcon,
  SignalIcon,
} from "@heroicons/react/24/outline"
import {
  ArrowTrendingUpIcon as ArrowTrendingUpSolid,
  ArrowTrendingDownIcon as ArrowTrendingDownSolid,
} from "@heroicons/react/24/solid"

const FILTER_TABS = [
  { key: "all",     label: "All News",  icon: NewspaperIcon,         endpoint: "/news?filter=all" },
  { key: "macro",   label: "Macro",     icon: GlobeAltIcon,          endpoint: "/news?filter=macro" },
  { key: "crypto",  label: "Crypto",    icon: CurrencyDollarIcon,    endpoint: "/news?filter=crypto" },
  { key: "forex",   label: "Forex",     icon: ChartBarIcon,          endpoint: "/news?filter=forex" },
  { key: "bullish", label: "Bullish",   icon: ArrowTrendingUpIcon,   endpoint: "/news?filter=bullish" },
  { key: "bearish", label: "Bearish",   icon: ArrowTrendingDownIcon, endpoint: "/news?filter=bearish" },
]

const SYMBOL_SHORTCUTS = ["BTC", "ETH", "EURUSD", "XAUUSD", "GBPUSD"]

const getToken = () =>
  localStorage.getItem("token") ||
  localStorage.getItem("accessToken") ||
  localStorage.getItem("authToken")

const apiGet = async (endpoint) => {
  const token = getToken()
  const res = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  })
  if (!res.ok) {
    if (res.status === 401) throw new Error("Token invalid atau expired. Silakan login ulang.")
    throw new Error(`HTTP ${res.status}`)
  }
  return await res.json()
}

function normalizeNewsResponse(data) {
  const raw =
    Array.isArray(data) ? data
    : Array.isArray(data?.data) ? data.data
    : Array.isArray(data?.news) ? data.news
    : Array.isArray(data?.articles) ? data.articles
    : Array.isArray(data?.results) ? data.results
    : Array.isArray(data?.events) ? data.events
    : Array.isArray(data?.data?.news) ? data.data.news
    : Array.isArray(data?.data?.articles) ? data.data.articles
    : Array.isArray(data?.data?.events) ? data.data.events
    : []

  return raw.map((item, index) => ({
    id: item.id || item._id || item.uuid || `${index}-${item.title || "news"}`,
    title: item.title || item.name || item.headline || item.event || item.currency || "Tanpa judul",
    description: item.description || item.summary || item.content || item.snippet || item.impact || "",
    summary: item.summary || item.description || item.content || "",
    source: item.source?.name || item.source || item.author || item.publisher || item.provider || "Market News",
    url: item.url || item.link || item.source_url || item.news_url || "#",
    image: item.image || item.image_url || item.thumbnail || item.urlToImage || item.banner_image || null,
    publishedAt: item.publishedAt || item.published_at || item.createdAt || item.created_at || item.date || item.time || item.pubDate || item.updatedAt || null,
    tags: item.tags || item.keywords || [],
    sentiment_score: item.sentiment_score ?? item.sentiment ?? null,
    event: item.event || item.title || null,
    currency: item.currency || item.country || null,
    time: item.time || null,
    forecast: item.forecast || null,
    previous: item.previous || null,
    actual: item.actual || null,
    impact: item.impact || null,
  }))
}

function normalizeSentimentResponse(data, coin = "btc") {
  const payload = data?.data || data?.sentiment || data || {}
  const score = payload.score ?? payload.sentiment_score ?? payload.value ?? payload.result ?? null
  return {
    coin: payload.coin || payload.symbol || coin,
    score: typeof score === "number" ? score : Number(score) || 0,
    label: payload.label || payload.sentiment || payload.status || null,
  }
}

function sentimentLabel(score) {
  if (score === null || score === undefined) return "Neutral"
  if (score >= 0.6) return "Very Bullish"
  if (score >= 0.3) return "Bullish"
  if (score <= -0.6) return "Very Bearish"
  if (score <= -0.3) return "Bearish"
  return "Neutral"
}

function timeAgo(dateStr) {
  if (!dateStr) return ""
  const diff = (Date.now() - new Date(dateStr)) / 1000
  if (diff < 60) return `${Math.floor(diff)}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

function openNews(url) {
  if (!url || url === "#") return
  window.open(url, "_blank", "noopener,noreferrer")
}

function SentimentBadge({ score }) {
  const isPositive = score >= 0.3
  const isNegative = score <= -0.3
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide border
      ${isPositive ? "bg-emerald-500/12 text-emerald-400 border-emerald-500/20"
        : isNegative ? "bg-rose-500/12 text-rose-400 border-rose-500/20"
        : "bg-amber-500/10 text-amber-400/80 border-amber-500/15"}`}>
      {isPositive ? <ArrowTrendingUpSolid className="w-2.5 h-2.5" /> : isNegative ? <ArrowTrendingDownSolid className="w-2.5 h-2.5" /> : null}
      {sentimentLabel(score)}
    </span>
  )
}

function NewsCard({ article, compact = false, index = 0 }) {
  const score = article.sentiment_score

  return (
    <article
      onClick={() => openNews(article.url)}
      className="news-card group relative overflow-hidden rounded-xl border cursor-pointer transition-all duration-200"
      style={{
        background: "#090600",
        borderColor: "#1a1400",
        animationDelay: `${index * 0.04}s`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "#2e2200"
        e.currentTarget.style.background = "#0f0b00"
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "#1a1400"
        e.currentTarget.style.background = "#090600"
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(to right, transparent, #f59e0b50, transparent)" }} />

      <div className={`flex gap-3 ${compact ? "p-3" : "p-4"}`}>
        {article.image && !compact && (
          <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden" style={{ background: "#1e1600" }}>
            <img src={article.image} alt=""
              className="w-full h-full object-cover opacity-75 group-hover:opacity-95 transition-opacity duration-200"
              onError={e => { e.target.style.display = "none" }} />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
            {article.source && (
              <span className="text-[9px] uppercase tracking-widest font-bold" style={{ color: "#f59e0b90" }}>
                {article.source}
              </span>
            )}
            <span style={{ color: "#2e2200" }}>·</span>
            <span className="flex items-center gap-1 text-[9px]" style={{ color: "#4a3a00" }}>
              <ClockIcon className="w-2.5 h-2.5" />
              {timeAgo(article.publishedAt)}
            </span>
            {score !== null && (
              <>
                <span style={{ color: "#2e2200" }}>·</span>
                <SentimentBadge score={score} />
              </>
            )}
          </div>

          <h3 className={`font-semibold leading-snug text-gray-300 group-hover:text-white transition-colors line-clamp-2
            ${compact ? "text-[11px]" : "text-sm"}`}>
            {article.title}
          </h3>

          {!compact && article.summary && (
            <p className="mt-1.5 text-xs line-clamp-2 leading-relaxed" style={{ color: "#4a3a00" }}>
              {article.summary}
            </p>
          )}

          {article.tags?.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {article.tags.slice(0, 3).map(tag => (
                <span key={tag} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full border text-[9px] font-medium"
                  style={{ background: "#1e1600", borderColor: "#2e2200", color: "#78650a" }}>
                  <TagIcon className="w-2 h-2" />{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <ChevronRightIcon className="w-4 h-4 flex-shrink-0 self-center transition-all duration-150 group-hover:translate-x-0.5"
          style={{ color: "#2e2200" }} />
      </div>
    </article>
  )
}

function MacroEventCard({ event }) {
  const impact = event.impact?.toLowerCase()
  const impactStyle =
    impact === "high"   ? { color: "#f87171", background: "#f4343418", border: "1px solid #f8717140" }
    : impact === "medium" ? { color: "#f59e0b", background: "#f59e0b18", border: "1px solid #f59e0b40" }
    : { color: "#6b7280", background: "#6b728018", border: "1px solid #6b728040" }

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b last:border-0 transition-colors"
      style={{ borderColor: "#1a1400" }}
      onMouseEnter={e => e.currentTarget.style.background = "#0d0a00"}
      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
      <div className="flex-shrink-0 w-14 text-center">
        <div className="text-[9px] uppercase tracking-wide font-bold" style={{ color: "#78650a" }}>{event.currency}</div>
        <div className="text-[11px] font-mono mt-0.5" style={{ color: "#f59e0b80" }}>{event.time || "—"}</div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-gray-300 truncate">{event.event}</div>
        {(event.forecast || event.previous || event.actual) && (
          <div className="flex gap-3 mt-0.5 text-[9px]" style={{ color: "#4a3a00" }}>
            {event.forecast && <span>Fcst: <span style={{ color: "#f59e0b90" }}>{event.forecast}</span></span>}
            {event.previous && <span>Prev: <span style={{ color: "#78650a" }}>{event.previous}</span></span>}
            {event.actual && <span>Act: <span className="text-emerald-400 font-semibold">{event.actual}</span></span>}
          </div>
        )}
      </div>
      {impact && (
        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide flex-shrink-0"
          style={impactStyle}>
          {impact}
        </span>
      )}
    </div>
  )
}

function SentimentGauge({ data }) {
  const score = data?.score ?? 0
  const pct = Math.round(((score + 1) / 2) * 100)
  const color = score >= 0.3 ? "#34d399" : score <= -0.3 ? "#f87171" : "#f59e0b"
  const [animPct, setAnimPct] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setAnimPct(pct), 150)
    return () => clearTimeout(t)
  }, [pct])

  return (
    <div className="rounded-xl border p-4" style={{ background: "#090600", borderColor: "#1a1400" }}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-[9px] font-bold tracking-widest uppercase" style={{ color: "#78650a" }}>
          Sentiment · {data?.coin?.toUpperCase() || "—"}
        </span>
        <SignalIcon className="w-4 h-4" style={{ color: "#4a3a00" }} />
      </div>
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-28 h-16 overflow-hidden">
          <svg viewBox="0 0 120 60" className="w-full h-full">
            <path d="M10,58 A50,50 0 0,1 110,58" fill="none" stroke="#1e1600" strokeWidth="8" strokeLinecap="round" />
            <path d="M10,58 A50,50 0 0,1 110,58" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
              strokeDasharray={`${(animPct / 100) * 157} 157`}
              style={{ transition: "stroke-dasharray 1s cubic-bezier(0.34,1.56,0.64,1)", filter: `drop-shadow(0 0 6px ${color}80)` }} />
          </svg>
          <div className="absolute inset-0 flex items-end justify-center pb-0">
            <div className="text-center">
              <span className="text-xl font-black font-mono" style={{ color }}>{score > 0 ? "+" : ""}{(score * 100).toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative h-1.5 rounded-full overflow-hidden mb-1.5" style={{ background: "#1e1600" }}>
        <div className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000"
          style={{ width: `${animPct}%`, background: color, boxShadow: `0 0 8px ${color}60` }} />
      </div>
      <div className="flex justify-between text-[9px] mb-3" style={{ color: "#4a3a00" }}>
        <span>Bearish</span><span>Neutral</span><span>Bullish</span>
      </div>

      <div className="text-center text-xs font-semibold" style={{ color }}>{sentimentLabel(score)}</div>
    </div>
  )
}

function SkeletonList({ n = 4, compact = false }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className={`rounded-xl border animate-pulse ${compact ? "h-14" : "h-20"}`}
          style={{ background: "#090600", borderColor: "#1a1400" }} />
      ))}
    </>
  )
}

function Empty({ label }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-2">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "#1e1600" }}>
        <NewspaperIcon className="w-6 h-6" style={{ color: "#4a3a00" }} />
      </div>
      <span className="text-xs" style={{ color: "#4a3a00" }}>{label}</span>
    </div>
  )
}

export default function NewsPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const [symbolInput, setSymbolInput] = useState("")
  const [activeSymbol, setActiveSymbol] = useState(null)
  const [sentimentCoin, setSentimentCoin] = useState("btc")

  const [newsFeed, setNewsFeed] = useState([])
  const [macroEvents, setMacroEvents] = useState([])
  const [symbolNews, setSymbolNews] = useState([])
  const [sentimentData, setSentimentData] = useState(null)

  const [loadingFeed, setLoadingFeed] = useState(false)
  const [loadingMacro, setLoadingMacro] = useState(false)
  const [loadingSymbol, setLoadingSymbol] = useState(false)
  const [loadingSentiment, setLoadingSentiment] = useState(false)
  const [error, setError] = useState(null)

  const fetchFeed = useCallback(async (filter) => {
    setLoadingFeed(true); setError(null)
    try {
      const tab = FILTER_TABS.find(t => t.key === filter)
      const data = await apiGet(tab?.endpoint || `/news?filter=${filter}`)
      setNewsFeed(normalizeNewsResponse(data))
    } catch (e) { setError(e.message || "Gagal memuat berita."); setNewsFeed([]) }
    finally { setLoadingFeed(false) }
  }, [])

  const fetchMacro = useCallback(async () => {
    setLoadingMacro(true)
    try { const data = await apiGet("/news/macro"); setMacroEvents(normalizeNewsResponse(data)) }
    catch { setMacroEvents([]) }
    finally { setLoadingMacro(false) }
  }, [])

  const fetchSymbol = useCallback(async (symbol) => {
    if (!symbol) return
    setLoadingSymbol(true)
    try { const data = await apiGet(`/news/symbol/${symbol.toUpperCase()}`); setSymbolNews(normalizeNewsResponse(data)) }
    catch { setSymbolNews([]) }
    finally { setLoadingSymbol(false) }
  }, [])

  const fetchSentiment = useCallback(async (coin) => {
    setLoadingSentiment(true)
    try { const data = await apiGet(`/news/sentiment?coin=${coin.toLowerCase()}`); setSentimentData(normalizeSentimentResponse(data, coin)) }
    catch { setSentimentData(null) }
    finally { setLoadingSentiment(false) }
  }, [])

  useEffect(() => { fetchFeed(activeFilter) }, [activeFilter, fetchFeed])
  useEffect(() => { fetchMacro() }, [fetchMacro])
  useEffect(() => { fetchSentiment(sentimentCoin) }, [sentimentCoin, fetchSentiment])
  useEffect(() => { if (activeSymbol) fetchSymbol(activeSymbol) }, [activeSymbol, fetchSymbol])

  const handleSymbolSearch = () => {
    const s = symbolInput.trim().toUpperCase()
    if (s) { setActiveSymbol(s); setSymbolInput("") }
  }

  return (
    <div className="min-h-screen text-amber-50" style={{ background: "#060400", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        .news-card {
          animation: cardIn 0.35s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .n-scroll::-webkit-scrollbar { width: 3px; }
        .n-scroll::-webkit-scrollbar-thumb { background: #2a2010; border-radius: 99px; }
        .n-scroll { scrollbar-width: thin; scrollbar-color: #2a2010 transparent; }
      `}</style>

      <header className="sticky top-0 z-30 border-b" style={{ background: "#060400f5", borderColor: "#1a1400", backdropFilter: "blur(12px)" }}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}>
              <NewspaperIcon className="w-4 h-4 text-black" />
            </div>
            <span className="text-sm font-black tracking-[0.15em] uppercase" style={{ color: "#f59e0b" }}>
              Corex News
            </span>
          </div>
          <button onClick={() => { fetchFeed(activeFilter); fetchMacro() }}
            className="flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-semibold transition-all"
            style={{ background: "#0a0700", borderColor: "#1e1600", color: "#4a3a00" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#f59e0b40"; e.currentTarget.style.color = "#f59e0b" }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#1e1600"; e.currentTarget.style.color = "#4a3a00" }}>
            <ArrowPathIcon className={`w-3.5 h-3.5 ${loadingFeed ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6">
          <div className="space-y-5">
            <div className="flex gap-1.5 flex-wrap p-1 rounded-2xl" style={{ background: "#0a0700" }}>
              {FILTER_TABS.map(({ key, label, icon: Icon }) => (
                <button key={key} onClick={() => setActiveFilter(key)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold transition-all duration-150"
                  style={activeFilter === key
                    ? { background: "#1e1600", color: "#f59e0b", boxShadow: "0 1px 0 #f59e0b30" }
                    : { color: "#4a3a00" }
                  }>
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative flex-1 min-w-48 max-w-xs">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: "#4a3a00" }} />
                <input value={symbolInput} onChange={e => setSymbolInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSymbolSearch()}
                  placeholder="BTC, EURUSD, XAUUSD…"
                  className="w-full pl-8 pr-3 py-2 rounded-xl border text-xs text-gray-200 placeholder-gray-700 outline-none transition-colors"
                  style={{ background: "#0a0700", borderColor: "#1e1600" }}
                  onFocus={e => e.target.style.borderColor = "#f59e0b40"}
                  onBlur={e => e.target.style.borderColor = "#1e1600"} />
              </div>
              <button onClick={handleSymbolSearch}
                className="h-9 px-3 rounded-xl border text-[10px] font-bold transition-all"
                style={{ background: "#0a0700", borderColor: "#1e1600", color: "#78650a" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#f59e0b"; e.currentTarget.style.borderColor = "#f59e0b30" }}
                onMouseLeave={e => { e.currentTarget.style.color = "#78650a"; e.currentTarget.style.borderColor = "#1e1600" }}>
                Search
              </button>
              <div className="flex gap-1">
                {SYMBOL_SHORTCUTS.map(s => (
                  <button key={s} onClick={() => setActiveSymbol(s)}
                    className="h-9 px-2.5 rounded-xl border text-[10px] font-bold transition-all"
                    style={activeSymbol === s
                      ? { background: "#1e1600", color: "#f59e0b", borderColor: "#f59e0b30" }
                      : { background: "#0a0700", color: "#4a3a00", borderColor: "#1e1600" }
                    }>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {activeSymbol && (
              <section className="rounded-2xl border overflow-hidden" style={{ background: "#080500", borderColor: "#1e1600" }}>
                <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "#1a1400" }}>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: "#f59e0b18" }}>
                      <BoltIcon className="w-3 h-3 text-amber-500" />
                    </div>
                    <span className="text-xs font-bold" style={{ color: "#f59e0b" }}>
                      {activeSymbol} · Latest News
                    </span>
                  </div>
                  <button onClick={() => setActiveSymbol(null)}
                    className="text-[10px] font-medium transition-colors"
                    style={{ color: "#4a3a00" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#f59e0b"}
                    onMouseLeave={e => e.currentTarget.style.color = "#4a3a00"}>
                    ✕ Clear
                  </button>
                </div>
                <div className="p-3 space-y-2">
                  {loadingSymbol ? <SkeletonList n={3} compact />
                    : symbolNews.length > 0 ? symbolNews.slice(0, 6).map((a, i) => <NewsCard key={a.id} article={a} compact index={i} />)
                    : <Empty label={`No news for ${activeSymbol}`} />}
                </div>
              </section>
            )}

            <section>
              <div className="flex items-center gap-2 mb-4">
                <FireIcon className="w-4 h-4 text-amber-500" />
                <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "#78650a" }}>
                  {FILTER_TABS.find(t => t.key === activeFilter)?.label}
                </h2>
                {newsFeed.length > 0 && (
                  <span className="ml-auto text-[9px] px-2 py-0.5 rounded-full border"
                    style={{ background: "#0a0700", borderColor: "#1e1600", color: "#4a3a00" }}>
                    {newsFeed.length} articles
                  </span>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl border text-xs text-rose-400 mb-4"
                  style={{ background: "#2d0a0a", borderColor: "#7f1d1d50" }}>
                  ⚠ {error}
                </div>
              )}

              <div className="space-y-2">
                {loadingFeed ? <SkeletonList n={6} />
                  : newsFeed.length > 0 ? newsFeed.map((a, i) => <NewsCard key={a.id} article={a} index={i} />)
                  : !error ? <Empty label="No articles found" />
                  : null}
              </div>
            </section>
          </div>

          <aside className="space-y-5">

            <div>
              <div className="flex items-center gap-2 mb-3">
                <SignalIcon className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "#78650a" }}>Sentiment Score</span>
              </div>
              <div className="flex gap-1 mb-3 p-1 rounded-xl" style={{ background: "#0a0700" }}>
                {["btc", "eth", "sol", "bnb"].map(c => (
                  <button key={c} onClick={() => setSentimentCoin(c)}
                    className="flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all"
                    style={sentimentCoin === c
                      ? { background: "#1e1600", color: "#f59e0b", boxShadow: "0 1px 0 #f59e0b30" }
                      : { color: "#4a3a00" }
                    }>
                    {c}
                  </button>
                ))}
              </div>
              {loadingSentiment
                ? <div className="h-40 rounded-xl border animate-pulse" style={{ background: "#090600", borderColor: "#1a1400" }} />
                : sentimentData ? <SentimentGauge data={sentimentData} /> : <Empty label="Sentiment unavailable" />}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <GlobeAltIcon className="w-4 h-4 text-amber-500" />
                <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "#78650a" }}>Macro Calendar</span>
                <button onClick={fetchMacro} className="ml-auto transition-colors"
                  style={{ color: "#4a3a00" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#f59e0b"}
                  onMouseLeave={e => e.currentTarget.style.color = "#4a3a00"}>
                  <ArrowPathIcon className={`w-3.5 h-3.5 ${loadingMacro ? "animate-spin" : ""}`} />
                </button>
              </div>
              <div className="rounded-xl border overflow-hidden" style={{ background: "#090600", borderColor: "#1a1400" }}>
                {loadingMacro ? (
                  <div className="p-3 space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="h-10 rounded-lg animate-pulse" style={{ background: "#1e1600" }} />
                    ))}
                  </div>
                ) : macroEvents.length > 0 ? (
                  macroEvents.slice(0, 8).map(e => <MacroEventCard key={e.id} event={e} />)
                ) : (
                  <div className="px-4 py-6 text-center text-xs" style={{ color: "#4a3a00" }}>No upcoming events</div>
                )}
              </div>
            </div>

          </aside>
        </div>
      </main>
    </div>
  )
}