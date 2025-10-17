export default function Page() {
  return (
    <main className="min-h-screen bg-black">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm backdrop-blur-sm">
            <span className="text-2xl">🚀</span>
            <span className="text-white/80">Marketplace AI hàng đầu Việt Nam</span>
          </div>
          
          <h1 className="max-w-5xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Tạo ra điều{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              không thể
            </span>{" "}
            với AI Agents
          </h1>
          
          <p className="max-w-3xl text-lg text-white/60 md:text-xl">
            Khám phá, mua và bán AI agents trong marketplace lớn nhất Việt Nam. Hơn
            15,000 agents chất lượng cao từ cộng đồng developer toàn cầu.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="/agent"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105"
            >
              <span className="relative z-10">Duyệt AI Agents</span>
            </a>
            
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10">
              Đăng AI Agent
            </button>
            
            <a
              href="/agent"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              AI Automation Agency
            </a>
          </div>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      </section>
    </main>
  )
}
