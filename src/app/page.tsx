import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#050505] text-white">
      <div className="container flex flex-col items-center justify-center gap-8 px-4 py-16 text-center">
        
        {/* Studio Header */}
        <header className="space-y-2">
          <h1 className="text-6xl font-black tracking-[0.2em] text-white sm:text-[5rem]">
            RAUDRA <span className="text-orange-500">STUDIOS</span>
          </h1>
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />
        </header>

        {/* Game Feature */}
        <section className="mt-12 max-w-2xl space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
          <h2 className="text-3xl font-bold tracking-widest text-orange-400">
            ASTRA: ASCENDANCE
          </h2>
          <p className="text-xl leading-relaxed text-gray-300">
            A new era of <span className="text-white font-semibold">Voxel-based MOBA</span> combat is unfolding.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-1 text-sm font-mono text-orange-500 border border-orange-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            System Status: Forging in Progress
          </div>
        </section>

        {/* Action Button */}
        <div className="mt-8">
          <Link
            href="/api/auth/signin"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-md bg-orange-600 px-8 py-3 font-bold text-white transition-all hover:bg-orange-500"
          >
            <span className="relative">JOIN THE ALPHA</span>
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Raudra Studios. All rights reserved.</p>
          <a 
            href="mailto:ceo@raudrastudios.com" 
            className="transition-colors hover:text-orange-400"
          >
            Contact: <span className="font-mono">ceo@raudrastudios.com</span>
          </a>
        </footer>

      </div>
    </main>
  );
}