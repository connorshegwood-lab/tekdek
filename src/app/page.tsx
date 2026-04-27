export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B2A1D] font-[family-name:var(--font-geist-sans)]">
      <main className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-16 sm:px-10">
        <div className="relative w-full">
          <div className="pointer-events-none absolute -inset-8 opacity-60 blur-2xl">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D1F853]/20" />
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F1E8]/10" />
          </div>

          <div className="relative mx-auto flex max-w-3xl flex-col items-center rounded-2xl border border-[#F5F1E8]/10 bg-[#0B2A1D]/60 p-10 text-center shadow-[0_20px_70px_-30px_rgba(0,0,0,0.9)] backdrop-blur sm:p-14">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#D1F853]/25 bg-[#0B2A1D]/40 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D1F853] shadow-[0_0_0_6px_rgba(209,248,83,0.12)]" />
              <span className="text-sm font-semibold tracking-wide text-[#F5F1E8]/90">
                Tekdek
              </span>
            </div>

            <h1 className="text-balance text-5xl font-extrabold tracking-tight text-[#D1F853] sm:text-6xl">
              Hello Connor
            </h1>

            <div className="mt-8 h-px w-24 bg-[#D1F853]/60" />

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-[#F5F1E8]/85 sm:text-lg">
              Welcome to Tekdek. A focused, modern workspace—built with clarity, speed, and
              craft.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
