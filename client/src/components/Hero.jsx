function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white mb-10 shadow-lg border border-slate-800">
      {/* Decorative ambient gradients with Indigo accent */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-600/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-12 sm:py-16 md:py-20 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-xl text-center md:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-indigo-300 text-xs font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            NEW SEASON • PREMIUM QUALITY
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Find Your Style.{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-white bg-clip-text text-transparent">
              Shop With Ease.
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
            Discover curated collections, unmatched value, and lightning-fast delivery right to your door.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a
              href="#products"
              className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore Products ↓
            </a>

            <div className="flex items-center gap-2 text-xs text-slate-400 pl-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Free shipping on orders over ₹499
            </div>
          </div>
        </div>

        {/* Feature Highlights Pills */}
        <div className="grid grid-cols-2 gap-3.5 w-full md:w-auto shrink-0 max-w-sm">
          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/60 p-4 rounded-2xl">
            <span className="text-2xl mb-1 block">⚡</span>
            <h4 className="text-sm font-bold text-white">Fast Delivery</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">Dispatched in 24 hours</p>
          </div>

          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/60 p-4 rounded-2xl">
            <span className="text-2xl mb-1 block">🛡️</span>
            <h4 className="text-sm font-bold text-white">Secure Pay</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">Cash on delivery & more</p>
          </div>

          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/60 p-4 rounded-2xl">
            <span className="text-2xl mb-1 block">⭐</span>
            <h4 className="text-sm font-bold text-white">Top Rated</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">4.8+ customer review</p>
          </div>

          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700/60 p-4 rounded-2xl">
            <span className="text-2xl mb-1 block">🔄</span>
            <h4 className="text-sm font-bold text-white">Easy Returns</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">7-day hassle free return</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero