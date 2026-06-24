import { useState, useEffect, useCallback } from "react"
import API_URL from "../../service/apiUrl"
import axios from "axios"

const COIN_META = {
    BTC: { id: "bitcoin", name: "Bitcoin", ticker: "BTC", color: "#f7931a", label: "B" },
    ETH: { id: "ethereum", name: "Ethereum", ticker: "ETH", color: "#627eea", label: "E" },
    BNB: { id: "bnb", name: "BNB", ticker: "BNB", color: "#f3ba2f", label: "B" },
    SOL: { id: "solana", name: "Solana", ticker: "SOL", color: "#14f195", label: "S" },
    XRP: { id: "ripple", name: "XRP", ticker: "XRP", color: "#cfd9e7", label: "X" },
    ADA: { id: "cardano", name: "Cardano", ticker: "ADA", color: "#0033ad", label: "A" },
    DOGE: { id: "dogecoin", name: "Dogecoin", ticker: "DOGE", color: "#c2a633", label: "D" },
}

const DEFAULT_META = {
    id: "coin", name: "Unknown Coin", ticker: "COIN", color: "#f59e0b", label: "?",
}

function getAuthHeaders() {
    const token = localStorage.getItem("token")

    return {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }
}

async function fetchJson(path) {
    const res = await axios.get(`${API_URL}${path}`, {
        headers: getAuthHeaders(),
    })

    return res.data
}

async function postJson(path, payload) {
    const res = await axios.post(`${API_URL}${path}`, payload, {
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
        },
    })

    return res.data
}

async function deleteJson(path) {
    const res = await axios.delete(`${API_URL}${path}`, {
        headers: getAuthHeaders(),
    })

    return res.data
}

export function RightContent() {
    const getInitialRightOpen = () => {
        const saved = localStorage.getItem("rightContentOpen")
        return saved === null ? true : saved === "true"
    }

    const [rightOpen, setRightOpen] = useState(getInitialRightOpen)
    const [prices, setPrices] = useState([])
    const [stats, setStats] = useState(null)
    const [selectedCoin, setSelectedCoin] = useState(null)
    const [loading, setLoading] = useState(true)
    const [detailLoading, setDetailLoading] = useState(false)
    const [error, setError] = useState(null)
    const [lastUpdated, setLastUpdated] = useState(null)
    const [refreshing, setRefreshing] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [watchlists, setWatchlists] = useState([])
    const [watchlistLoading, setWatchlistLoading] = useState(false)
    const [favoriteLoading, setFavoriteLoading] = useState({})

    const priceHistory = usePriceHistory(prices)

    const toggleRightContent = (open) => {
        setRightOpen(open)
        localStorage.setItem("rightContentOpen", String(open))
        window.dispatchEvent(new CustomEvent("right-content-toggle", { detail: { open } }))
    }

    useEffect(() => {
        window.dispatchEvent(new CustomEvent("right-content-toggle", { detail: { open: rightOpen } }))
    }, [rightOpen])

    const fetchWatchlists = useCallback(async () => {
        try {
            setWatchlistLoading(true)

            const data = await fetchJson("/watchlists")
            setWatchlists(readWatchlists(data))
        } catch (err) {
            console.error("FETCH WATCHLISTS ERROR:", err)
        } finally {
            setWatchlistLoading(false)
        }
    }, [])

    const fetchPrices = useCallback(async (isManual = false) => {
        if (isManual) setRefreshing(true)

        try {
            const [pricesResult, watchlistResult] = await Promise.allSettled([
                fetchJson("/market/prices"),
                fetchJson("/market/watchlist-prices"),
            ])

            const pricesData =
                pricesResult.status === "fulfilled" ? pricesResult.value : null

            const watchlistData =
                watchlistResult.status === "fulfilled" ? watchlistResult.value : null

            const rawWatchlist = readArray(watchlistData)
            const rawPrices = readArray(pricesData)

            const sourceData = rawWatchlist.length > 0 ? rawWatchlist : rawPrices

            const normalizedCoins = sourceData
                .map(normalizeCoin)
                .filter((coin) => coin.ticker && coin.usd != null)

            if (normalizedCoins.length === 0) {
                throw new Error("Data harga kosong atau format response belum cocok.")
            }

            setPrices(normalizedCoins)
            setStats(null)
            setLastUpdated(new Date())
            setError(null)
        } catch (err) {
            console.error("FETCH PRICES ERROR:", err)
            setError("Gagal memuat harga dari API backend. Coba refresh lagi.")
        } finally {
            setLoading(false)
            setRefreshing(false)
        }
    }, [])

    const fetchSymbolPrice = async (symbol) => {
        try {
            setDetailLoading(true)

            const cleanSymbol = String(symbol).toUpperCase().replace(/USDT$/, "")
            const data = await fetchJson(`/market/prices/${cleanSymbol}USDT`)

            const normalized = normalizeCoin(unwrapData(data))

            setSelectedCoin((prev) => ({
                ...(prev || {}),
                ...normalized,
            }))
        } catch (err) {
            console.error("FETCH SYMBOL ERROR:", err)
            setError(`Gagal memuat detail ${symbol}.`)
        } finally {
            setDetailLoading(false)
        }
    }

    useEffect(() => {
        fetchPrices()
        fetchWatchlists()

        const interval = setInterval(() => {
            fetchPrices()
            fetchWatchlists()
        }, 60_000)

        return () => clearInterval(interval)
    }, [fetchPrices, fetchWatchlists])

    const coins = prices.map((coin) => ({ ...coin, points: priceHistory[coin.ticker] || [] }))

    const filteredCoins = coins.filter((coin) => {
        const query = searchQuery.trim().toLowerCase()
        if (!query) return true
        return (
            coin.id.toLowerCase().includes(query) ||
            coin.name.toLowerCase().includes(query) ||
            coin.ticker.toLowerCase().includes(query)
        )
    })

    const avgChange =
        filteredCoins.length > 0
            ? filteredCoins.reduce((t, c) => t + (c.change24h || 0), 0) / filteredCoins.length
            : 0

    const wsText = getWsStatsText(stats)

    const activeWatchlist = watchlists[0] || null
    const activeWatchlistId = getWatchlistId(activeWatchlist)

    const getFavoriteItem = (coin) => {
        if (!activeWatchlist) return null

        return getWatchlistItems(activeWatchlist).find((item) => {
            return getItemSymbol(item) === coin.ticker
        })
    }

    const isFavoriteCoin = (coin) => {
        return Boolean(getFavoriteItem(coin))
    }

    const toggleFavorite = async (event, coin) => {
        event.stopPropagation()

        if (!activeWatchlistId) {
            setError("Watchlist belum tersedia. Buat watchlist dulu atau cek endpoint GET /watchlists.")
            return
        }

        const favoriteItem = getFavoriteItem(coin)
        const loadingKey = coin.ticker

        try {
            setFavoriteLoading((prev) => ({
                ...prev,
                [loadingKey]: true,
            }))

            if (favoriteItem) {
                const itemId = getWatchlistItemId(favoriteItem)

                if (!itemId) {
                    throw new Error("Item ID watchlist tidak ditemukan.")
                }

                await deleteJson(`/watchlists/${activeWatchlistId}/items/${itemId}`)
            } else {
                await postJson(`/watchlists/${activeWatchlistId}/items`, {
                    symbol: coin.ticker,
                    ticker: coin.ticker,
                    name: coin.name,
                    coin_id: coin.id,
                    coinId: coin.id,
                })
            }

            await fetchWatchlists()
        } catch (err) {
            console.error("TOGGLE FAVORITE ERROR:", err)
            setError("Gagal update favorite coin.")
        } finally {
            setFavoriteLoading((prev) => ({
                ...prev,
                [loadingKey]: false,
            }))
        }
    }

    const fmt = (value, currency = "USD") =>
        value != null
            ? new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency,
                maximumFractionDigits: currency === "USD" ? 2 : 0,
            }).format(value)
            : "—"

    const fmtPercent = (value) => {
        if (value == null || Number.isNaN(value)) return "—"
        return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`
    }

    const fmtTime = (date) =>
        date
            ? date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
            : null

    const getSessionChange = (ticker) => {
        const hist = priceHistory[ticker]
        if (!hist || hist.length < 2 || !hist[0]) return { pct: null, positive: true }
        const pct = ((hist[hist.length - 1] - hist[0]) / hist[0]) * 100
        return { pct, positive: pct >= 0 }
    }

    const handleCoinClick = async (coin) => {
        setSelectedCoin(coin)
        await fetchSymbolPrice(coin.ticker)
    }

    return (
        <>
            {!rightOpen && (
                <button
                    onClick={() => toggleRightContent(true)}
                    title="Buka sidebar"
                    className="fixed right-0 top-1/2 z-50 flex h-14 w-10 -translate-y-1/2 items-center justify-center rounded-l-2xl border border-r-0 border-yellow-900/40 bg-[#100d00]/95 text-amber-500 shadow-lg shadow-black/40 backdrop-blur-xl transition-all duration-300 hover:w-12 hover:border-yellow-700/70 hover:bg-[#181100]"
                >
                    <Icon d={icons.chevronLeft} size={18} />
                </button>
            )}

            <aside
                className={`fixed right-0 top-0 z-40 flex h-screen max-h-screen w-72 flex-col border-l border-yellow-900/20 bg-[#060400] transition-transform duration-500 ease-in-out ${rightOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <button
                    onClick={() => toggleRightContent(false)}
                    title="Tutup sidebar"
                    className="absolute -left-10 top-1/2 z-50 flex h-14 w-10 -translate-y-1/2 items-center justify-center rounded-l-2xl border border-r-0 border-yellow-900/40 bg-[#100d00]/95 text-amber-500 shadow-lg shadow-black/40 backdrop-blur-xl transition-all duration-300 hover:-left-12 hover:w-12 hover:border-yellow-700/70 hover:bg-[#181100]"
                >
                    <Icon d={icons.chevronRight} size={18} />
                </button>

                <div className="shrink-0 border-b border-yellow-900/20 px-5 py-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-semibold tracking-tight text-white">Market Prices</h2>
                            <p className="mt-0.5 text-[10px] text-yellow-700">Powered by Corex Journal</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => fetchPrices(true)}
                                title="Refresh harga"
                                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition-all hover:bg-white/10 hover:text-amber-500 ${refreshing ? "text-amber-500" : ""}`}
                            >
                                <Icon d={icons.refresh} size={14} className={refreshing ? "animate-spin" : ""} />
                            </button>
                            <button
                                onClick={() => setSearchOpen((p) => !p)}
                                title="Cari coin"
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition-all hover:bg-white/10 hover:text-white"
                            >
                                <Icon d={icons.search} size={15} />
                            </button>
                            <button className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition-all hover:bg-white/10 hover:text-white">
                                <Icon d={icons.bell} size={15} />
                                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
                            </button>
                        </div>
                    </div>

                    {searchOpen && (
                        <div className="mt-4 flex items-center gap-2 rounded-xl border border-yellow-900/25 bg-white/5 px-3 py-2">
                            <Icon d={icons.search} size={14} className="text-gray-500" />
                            <input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari BTC, ETH, Bitcoin..."
                                className="w-full bg-transparent text-xs text-white outline-none placeholder:text-gray-600"
                                autoFocus
                            />
                        </div>
                    )}
                </div>

                <div
                    className="right-content-scroll flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-4 pb-10"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    <div className="rounded-2xl border border-yellow-900/25 bg-gradient-to-br from-[#150f00] to-[#0e0a00] p-4">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-[10px] font-medium uppercase tracking-wide text-yellow-700">Market Overview</span>
                        </div>
                        <div className="mb-3 flex items-end justify-between">
                            <span className="text-2xl font-bold tracking-tight text-white">{filteredCoins.length}</span>
                            <span className={`rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold ${avgChange >= 0 ? "text-amber-500" : "text-rose-500"}`}>
                                {avgChange >= 0 ? "▲" : "▼"} {Math.abs(avgChange).toFixed(2)}%
                            </span>
                        </div>
                        {wsText && <p className="mt-2 text-[9px] text-yellow-900">WS Stats: {wsText}</p>}
                        {lastUpdated && <p className="mt-2 text-[9px] text-yellow-900">Last update {fmtTime(lastUpdated)}</p>}
                    </div>

                    {selectedCoin && (
                        <div className="rounded-2xl border border-yellow-900/25 bg-[#100d00] p-4">
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-[10px] font-medium uppercase tracking-wide text-yellow-700">Selected Coin</span>
                                <button onClick={() => setSelectedCoin(null)} className="text-[10px] text-gray-500 transition hover:text-white">Close</button>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold"
                                    style={{ backgroundColor: selectedCoin.color + "30", color: selectedCoin.color }}>
                                    {selectedCoin.label}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="truncate text-sm font-semibold text-white">{selectedCoin.name}</div>
                                    <div className="text-[10px] text-yellow-900">{selectedCoin.ticker}</div>
                                </div>
                                {detailLoading && <Icon d={icons.refresh} size={14} className="animate-spin text-amber-500" />}
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-2">
                                <div className="rounded-xl bg-white/5 p-3">
                                    <div className="text-[9px] text-yellow-900">USD</div>
                                    <div className="mt-1 text-xs font-bold text-white">{fmt(selectedCoin.usd, "USD")}</div>
                                </div>
                                <div className="rounded-xl bg-white/5 p-3">
                                    <div className="text-[9px] text-yellow-900">IDR</div>
                                    <div className="mt-1 text-xs font-bold text-white">{fmt(selectedCoin.idr, "IDR")}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div>
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-sm font-semibold text-white">Favorites</span>
                            <span className="text-[10px] text-yellow-700">24h Change</span>
                        </div>

                        {error && (
                            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-center text-xs text-rose-500">{error}</div>
                        )}

                        {loading && !error && (
                            <div className="grid grid-cols-2 gap-2">
                                {[0, 1].map((i) => (
                                    <div key={i} className="flex flex-col gap-2 rounded-xl border border-yellow-900/20 bg-[#100d00] p-3">
                                        <Skeleton className="h-4 w-16" />
                                        <Skeleton className="h-8 w-full" />
                                        <Skeleton className="h-3 w-12" />
                                    </div>
                                ))}
                            </div>
                        )}

                        {!loading && !error && filteredCoins.length > 0 && (
                            <div className="grid grid-cols-2 gap-2">
                                {filteredCoins.map((coin) => {
                                    const session = getSessionChange(coin.ticker)
                                    const positive24h = (coin.change24h || 0) >= 0
                                    return (
                                        <div
                                            key={coin.ticker}
                                            onClick={() => handleCoinClick(coin)}
                                            className="cursor-pointer rounded-xl border border-yellow-900/20 bg-[#100d00] p-3 text-left transition-all hover:border-yellow-700/40"
                                        >
                                            <div className="mb-2 flex items-start justify-between gap-2">
                                                <div className="flex min-w-0 items-center gap-1.5">
                                                    <div
                                                        className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[9px] font-bold"
                                                        style={{
                                                            backgroundColor: coin.color + "30",
                                                            color: coin.color,
                                                        }}
                                                    >
                                                        {coin.label}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <div className="text-[10px] font-semibold text-white">
                                                            {coin.ticker}
                                                        </div>
                                                        <div className="truncate text-[9px] text-yellow-900">
                                                            {coin.name}
                                                        </div>
                                                    </div>
                                                </div>

                                                <FavoriteButton
                                                    active={isFavoriteCoin(coin)}
                                                    loading={favoriteLoading[coin.ticker]}
                                                    onClick={(event) => toggleFavorite(event, coin)}
                                                />
                                            </div>

                                            <Sparkline
                                                points={coin.points.length >= 2 ? coin.points : [coin.usd, coin.usd]}
                                                color={positive24h ? "#f59e0b" : "#ff4d6d"}
                                                negative={!positive24h}
                                            />

                                            <div className="mt-1.5">
                                                <div className="tabular-nums text-[11px] font-bold text-white">
                                                    {fmt(coin.usd, "USD")}
                                                </div>

                                                <div className="tabular-nums text-[9px] text-yellow-900">
                                                    {fmt(coin.idr, "IDR")}
                                                </div>

                                                <div
                                                    className={`mt-0.5 text-[9px] font-semibold ${positive24h ? "text-amber-500" : "text-rose-500"
                                                        }`}
                                                >
                                                    {positive24h ? "▲" : "▼"} {fmtPercent(Math.abs(coin.change24h || 0))}
                                                </div>

                                                {session.pct != null && (
                                                    <div className="mt-0.5 text-[9px] text-yellow-900">
                                                        Session {session.positive ? "+" : ""}
                                                        {session.pct.toFixed(3)}%
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}

                        {!loading && !error && filteredCoins.length === 0 && (
                            <div className="rounded-xl border border-yellow-900/20 bg-[#100d00] p-4 text-center text-xs text-yellow-700">
                                Coin tidak ditemukan.
                            </div>
                        )}
                    </div>

                    <div>
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-sm font-semibold text-white">Live Prices</span>
                            <span className="rounded-full border border-yellow-900/20 bg-white/5 px-2 py-0.5 text-[10px] text-yellow-700">Auto</span>
                        </div>

                        {loading && !error && (
                            <div className="flex flex-col gap-3">
                                {[0, 1].map((i) => (
                                    <div key={i} className="flex items-center justify-between py-2">
                                        <div className="flex items-center gap-2.5">
                                            <Skeleton className="h-7 w-7 rounded-full" />
                                            <div className="flex flex-col gap-1">
                                                <Skeleton className="h-3 w-16" />
                                                <Skeleton className="h-2 w-8" />
                                            </div>
                                        </div>
                                        <Skeleton className="h-8 w-16" />
                                        <div className="flex flex-col items-end gap-1">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-2 w-10" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {!loading && !error && filteredCoins.length > 0 && (
                            <div className="flex flex-col gap-0.5">
                                {filteredCoins.map((coin) => {
                                    const positive24h = (coin.change24h || 0) >= 0
                                    return (
                                        <div
                                            key={coin.ticker}
                                            onClick={() => handleCoinClick(coin)}
                                            className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border-b border-[#1e1600] px-2 py-2.5 text-left transition-all hover:bg-white/5"
                                        >
                                            <div className="flex min-w-0 items-center gap-2.5">
                                                <div
                                                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border text-[10px] font-bold"
                                                    style={{
                                                        background: `linear-gradient(135deg, ${coin.color}30, ${coin.color}15)`,
                                                        color: coin.color,
                                                        borderColor: "#2a1a00",
                                                    }}
                                                >
                                                    {coin.label}
                                                </div>

                                                <div className="min-w-0">
                                                    <div className="truncate text-xs font-semibold text-white">
                                                        {coin.name}
                                                    </div>
                                                    <div className="text-[10px] text-yellow-900">
                                                        {coin.ticker}
                                                    </div>
                                                </div>
                                            </div>

                                            <Sparkline
                                                points={coin.points.length >= 2 ? coin.points : [coin.usd, coin.usd]}
                                                color={positive24h ? "#f59e0b" : "#ff4d6d"}
                                                negative={!positive24h}
                                            />

                                            <div className="flex-shrink-0 text-right">
                                                <div className="tabular-nums text-[11px] font-bold text-white">
                                                    {fmt(coin.usd, "USD")}
                                                </div>
                                                <div className="tabular-nums text-[9px] text-yellow-900">
                                                    {fmt(coin.idr, "IDR")}
                                                </div>
                                                <div
                                                    className={`text-[9px] font-semibold ${positive24h ? "text-amber-500" : "text-rose-500"
                                                        }`}
                                                >
                                                    {positive24h ? "+" : ""}
                                                    {(coin.change24h || 0).toFixed(2)}%
                                                </div>
                                            </div>

                                            <FavoriteButton
                                                active={isFavoriteCoin(coin)}
                                                loading={favoriteLoading[coin.ticker]}
                                                onClick={(event) => toggleFavorite(event, coin)}
                                            />
                                        </div>
                                    )
                                })}
                            </div>
                        )}

                        {!loading && !error && (
                            <div className="mt-3 flex items-center gap-1.5 px-1">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                                <span className="text-[9px] text-yellow-900">Auto-refresh setiap 60 detik</span>
                            </div>
                        )}
                    </div>

                    <div className="h-4" />
                </div>
            </aside>

            <style>{`.right-content-scroll::-webkit-scrollbar { display: none }`}</style>
        </>
    )
}

function unwrapData(data) {
    if (!data) return null
    if (data.data != null) return data.data
    if (data.result != null) return data.result
    if (data.price != null && typeof data.price === "object") return data.price
    return data
}

function readArray(data) {
    const value = unwrapData(data)

    if (!value) return []

    if (Array.isArray(value)) return value

    if (Array.isArray(value.prices)) return value.prices
    if (Array.isArray(value.watchlist)) return value.watchlist
    if (Array.isArray(value.items)) return value.items
    if (Array.isArray(value.data)) return value.data
    if (Array.isArray(value.result)) return value.result

    if (value.price && typeof value.price === "object") {
        return [value.price]
    }

    if (typeof value === "object") {
        return Object.entries(value)
            .filter(([, item]) => item && typeof item === "object")
            .map(([key, item]) => ({
                symbol: item.symbol || item.ticker || key,
                ...item,
            }))
    }

    return []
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

function getWatchlistId(watchlist) {
    return (
        watchlist?.id ||
        watchlist?._id ||
        watchlist?.watchlist_id ||
        watchlist?.watchlistId ||
        null
    )
}

function getWatchlistItems(watchlist) {
    if (!watchlist) return []

    return (
        watchlist.items ||
        watchlist.coins ||
        watchlist.assets ||
        watchlist.watchlist_items ||
        watchlist.watchlistItems ||
        []
    )
}

function getWatchlistItemId(item) {
    return (
        item?.id ||
        item?._id ||
        item?.item_id ||
        item?.itemId ||
        item?.watchlist_item_id ||
        item?.watchlistItemId ||
        null
    )
}

function getItemSymbol(item) {
    const raw =
        item?.symbol ||
        item?.ticker ||
        item?.coin ||
        item?.asset ||
        item?.coin_symbol ||
        item?.coinSymbol ||
        item?.item?.symbol ||
        ""

    return String(raw).replace("USDT", "").toUpperCase()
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

function normalizeCoin(item) {
    const rawSymbol =
        item?.symbol ||
        item?.ticker ||
        item?.baseAsset ||
        item?.asset ||
        item?.coin ||
        item?.id ||
        ""

    const ticker = String(rawSymbol)
        .toUpperCase()
        .replace(/USDT$/, "")

    const meta = COIN_META[ticker] || {
        ...DEFAULT_META,
        ticker,
        label: ticker?.[0] || "?",
        name: ticker || DEFAULT_META.name,
    }

    const usd = toNumber(
        item?.usd,
        item?.priceUsd,
        item?.price_usd,
        item?.price,
        item?.lastPrice,
        item?.current_price,
        item?.close,
        item?.last,
        item?.markPrice
    )

    const idr = toNumber(
        item?.idr,
        item?.priceIdr,
        item?.price_idr,
        item?.priceIDR,
        item?.idrPrice
    )

    const change24h = toNumber(
        item?.change24h,
        item?.change_24h,
        item?.priceChangePercent,
        item?.price_change_percentage_24h,
        item?.percentChange24h,
        item?.changePercent
    )

    return {
        id: String(item?.id || meta.id || ticker).toLowerCase(),
        name: item?.name || item?.coinName || meta.name || ticker,
        ticker,
        color: item?.color || meta.color,
        label: item?.label || meta.label || ticker?.[0] || "?",
        usd,
        idr,
        change24h: change24h || 0,
        raw: item,
    }
}

function getWsStatsText(stats) {
    if (!stats || typeof stats !== "object") return null
    const connected = toNumber(stats.connected, stats.clients, stats.connectedClients, stats.totalClients, stats.connections)
    const messages = toNumber(stats.messages, stats.messageCount, stats.totalMessages, stats.updates, stats.totalUpdates)
    const uptime = stats.uptime || stats.uptimeText || stats.status
    const parts = []
    if (connected != null) parts.push(`${connected} clients`)
    if (messages != null) parts.push(`${messages} updates`)
    if (uptime) parts.push(String(uptime))
    return parts.length > 0 ? parts.join(" · ") : null
}


const Icon = ({ d, size = 20, className = "", fill = "none" }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d={d} />
    </svg>
)

const icons = {
    bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
    search: "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
    refresh: "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15",
    chevronLeft: "M15 18l-6-6 6-6",
    chevronRight: "M9 18l6-6-6-6",
    star: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z",
}

function FavoriteButton({ active, loading, onClick, className = "" }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={loading}
            title={active ? "Remove from watchlist" : "Add to watchlist"}
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all ${active
                ? "border-amber-500/40 bg-amber-500/15 text-amber-500"
                : "border-yellow-900/20 bg-white/5 text-gray-600 hover:border-amber-500/40 hover:text-amber-500"
                } ${loading ? "cursor-wait opacity-60" : ""} ${className}`}
        >
            {loading ? (
                <Icon d={icons.refresh} size={12} className="animate-spin" />
            ) : (
                <Icon d={icons.star} size={14} fill={active ? "currentColor" : "none"} />
            )}
        </button>
    )
}

function Sparkline({ color = "#f59e0b", points = [], negative = false }) {
    const w = 72, h = 32
    if (!points || points.length < 2) return <svg width={w} height={h} />
    const safePoints = points.filter((p) => p != null && !Number.isNaN(p))
    if (safePoints.length < 2) return <svg width={w} height={h} />
    const min = Math.min(...safePoints)
    const max = Math.max(...safePoints)
    const range = max - min || 1
    const coords = safePoints.map((p, i) => {
        const x = (i / (safePoints.length - 1)) * w
        const y = h - ((p - min) / range) * (h - 6) - 3
        return `${x},${y}`
    }).join(" ")
    const stroke = negative ? "#ff4d6d" : color
    const gradId = `grad-${stroke.replace("#", "")}-${safePoints.length}-${Math.round(safePoints[0])}`
    const areaPts = `${coords} ${w},${h} 0,${h}`
    return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
            <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={stroke} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={stroke} stopOpacity="0" />
                </linearGradient>
            </defs>
            <polygon points={areaPts} fill={`url(#${gradId})`} />
            <polyline points={coords} fill="none" stroke={stroke} strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function Skeleton({ className = "" }) {
    return <div className={`animate-pulse rounded bg-white/8 ${className}`} />
}

function usePriceHistory(coins) {
    const [history, setHistory] = useState({})
    useEffect(() => {
        if (!coins || coins.length === 0) return
        setHistory((prev) => {
            const next = { ...prev }
            coins.forEach((coin) => {
                if (!coin.ticker || coin.usd == null) return
                const existing = prev[coin.ticker] || []
                next[coin.ticker] = [...existing, coin.usd].slice(-12)
            })
            return next
        })
    }, [coins])
    return history
}

export default RightContent