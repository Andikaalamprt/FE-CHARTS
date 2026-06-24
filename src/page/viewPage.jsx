import { useEffect } from "react"

import Navbar from "../components/viewPage/Navbar"
import Hero from "../components/viewPage/hero"
import TrustedBy from "../components/viewPage/trustedBy"
import { BrokerTicker } from "../components/viewPage/brokerTicker"
import Stats from "../components/viewPage/stats"
import { BrokerIntegrations } from "../components/viewPage/brokerIntegrations"
import HowItWorks from "../components/viewPage/howItWorks"
import { ElevateFutures } from "../components/viewPage/elevateFutures"
import Pricing from "../components/viewPage/pricing"
import CTABanner from "../components/viewPage/ctaBanner"
import Features from "../components/viewPage/featuresComponents"
import Footer from "../components/viewPage/footer"

import "../styles/animation.css"

export default function ViewPage() {
    useEffect(() => {
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href =
            "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap"

        document.head.appendChild(link)

        return () => {
            document.head.removeChild(link)
        }
    }, [])

    return (
        <div className="relative w-full overflow-x-hidden bg-[#080600]">
            <Navbar />
            <Hero />
            <TrustedBy />
            <Stats />
            <Features />
            <BrokerTicker />
            <BrokerIntegrations />
            <HowItWorks />
            <ElevateFutures />
            <Pricing />
            <CTABanner />
            <Footer />
        </div>
    )
}