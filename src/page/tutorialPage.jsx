import {tutorials, faqs} from "../constants/tuto"

export default function TutorialFAQPage() {
  return (
    <div className="min-h-screen bg-[#050400] text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-yellow-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-600/10 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-6">
            Tutorials & FAQ
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
            Learn How To
            <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
              {" "}Master Crypto Analytics
            </span>
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">
            Step-by-step guides, tutorials, and answers to help you unlock the full power of your trading dashboard.
          </p>

          <div className="mt-10 max-w-xl mx-auto relative">
            <input
              type="text"
              placeholder="Search tutorials or questions..."
              className="w-full bg-[#0c0902] border border-yellow-900/20 rounded-2xl px-5 py-4 text-sm outline-none focus:border-yellow-500/40 transition-all"
            />

            <button className="absolute right-2 top-2 bottom-2 px-5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-sm hover:opacity-90 transition">
              Search
            </button>
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-yellow-500 text-sm font-semibold uppercase tracking-widest mb-2">
                Tutorials
              </p>

              <h2 className="text-3xl font-bold">
                Popular Guides
              </h2>
            </div>

            <button className="hidden md:block px-5 py-3 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 text-sm font-semibold hover:bg-yellow-500/20 transition">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tutorials.map((item) => (
              <div
                key={item.title}
                className="group bg-[#0b0903] border border-yellow-900/20 rounded-3xl p-7 hover:border-yellow-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-bold">
                    {item.badge}
                  </div>

                  <span className="text-xs text-gray-500">
                    {item.time}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-yellow-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {item.desc}
                </p>

                <button className="flex items-center gap-2 text-yellow-400 font-semibold text-sm hover:gap-3 transition-all">
                  Read Tutorial
                  <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {[
            {
              title: "API Documentation",
              desc: "Developer docs for integrations and webhooks.",
            },
            {
              title: "Trading Strategies",
              desc: "Learn how pro traders use AI-driven analytics.",
            },
            {
              title: "Community Support",
              desc: "Join our Discord community and get help fast.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-gradient-to-br from-yellow-500/10 to-amber-600/5 border border-yellow-500/10 rounded-3xl p-6"
            >
              <h3 className="text-xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {item.desc}
              </p>

              <button className="text-yellow-400 text-sm font-semibold hover:text-yellow-300 transition">
                Explore →
              </button>
            </div>
          ))}
        </div>

        <div>
          <div className="text-center mb-12">
            <p className="text-yellow-500 text-sm font-semibold uppercase tracking-widest mb-3">
              FAQ
            </p>

            <h2 className="text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto">
              Everything you need to know about subscriptions, wallet connections, security, and analytics.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-5">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-[#0b0903] border border-yellow-900/20 rounded-3xl p-6 hover:border-yellow-500/20 transition"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h3 className="text-lg font-bold mb-3">
                      {faq.q}
                    </h3>

                    <p className="text-gray-400 leading-relaxed text-sm">
                      {faq.a}
                    </p>
                  </div>

                  <div className="w-8 h-8 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold flex-shrink-0">
                    +
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 rounded-[32px] border border-yellow-500/10 bg-gradient-to-br from-yellow-500/10 to-amber-600/5 p-10 md:p-14 text-center overflow-hidden relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-yellow-500/10 blur-3xl rounded-full" />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-black mb-5 leading-tight">
              Still Need Help?
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              Our support team and trading community are available 24/7 to help you get the most out of the platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold hover:opacity-90 transition">
                Contact Support
              </button>

              <button className="px-8 py-4 rounded-2xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 font-semibold hover:bg-yellow-500/20 transition">
                Join Community
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
