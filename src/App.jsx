import { Routes, Route, useLocation, useNavigate } from "react-router-dom"
import Sidebar from "./components/sidebar/sideBar"
import HomePage from "./page/homePage/homePage"
import RightContent from "./components/home/rightContent"
import ViewPage from "./page/viewPage"
import PaymentPage from "./page/paymentPage"
import TutorialFAQPage from "./page/tutorialPage"
import AiSignal from "./page/feature/aiSignal"
import BacktestPage from "./page/feature/tradeBacktesting"
import AutoSyncPage from "./page/feature/autoSync"
import AIAnalyticsPage from "./page/feature/aiAnalytics"
import AdvancedChartingPage from "./page/feature/advanceChart"
import CalculateRiskPage from "./page/feature/calculateRisk"
import LoginPage from "./page/authPage/loginPage"
import RegisterPage from "./page/authPage/registerPage"
import NewsPage from "./page/homePage/pagesHome/newsPage"
import TradePage from "./page/homePage/pagesHome/tradePage"
import JournalPage from "./page/homePage/pagesHome/journalPage"
import ChartPage from "./page/homePage/pagesHome/chartPage"

function App() {
    const location = useLocation()
    const navigate = useNavigate()

    const showSidebar =
        location.pathname.startsWith("/demo") ||
        location.pathname.startsWith("/news") ||
        location.pathname.startsWith("/trade") ||
        location.pathname.startsWith("/journal") ||
        location.pathname.startsWith("/chart")

    const showRightContent = location.pathname.startsWith("/demo")

    const activeNav = location.pathname.startsWith("/news")
        ? "news"
        : location.pathname.startsWith("/trade")
        ? "messages"
        : location.pathname.startsWith("/journal")
        ? "journal"
        : location.pathname.startsWith("/chart")
        ? "stats"
        : "home"

    const handleNavChange = (id) => {
        if (id === "home") {
            navigate("/demo")
        } else if (id === "stats") {
            navigate("/chart")
        }
    }

    return (
        <div className="relative w-full overflow-x-hidden bg-[#080600]">
            {showSidebar && (
                <Sidebar activeNav={activeNav} onNavChange={handleNavChange} />
            )}

            <div className={showSidebar ? "pl-16" : ""}>
                <Routes>
                    <Route path="/demo" element={<HomePage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/trade" element={<TradePage />} />
                    <Route path="/journal" element={<JournalPage />} />
                    <Route path="/chart" element={<ChartPage />} />
                    <Route path="/" element={<ViewPage />} />
                    <Route path="/payment/:planId/:planSlug" element={<PaymentPage />} />
                    <Route path="/aisignal" element={<AiSignal />} />
                    <Route path="/tutorial" element={<TutorialFAQPage />} />
                    <Route path="/backtest" element={<BacktestPage />} />
                    <Route path="/autosync" element={<AutoSyncPage />} />
                    <Route path="/aianalyst" element={<AIAnalyticsPage />} />
                    <Route path="/advchart" element={<AdvancedChartingPage />} />
                    <Route path="/calculate-risk" element={<CalculateRiskPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Routes>
            </div>

            {showRightContent && <RightContent />}
        </div>
    )
}

export default App