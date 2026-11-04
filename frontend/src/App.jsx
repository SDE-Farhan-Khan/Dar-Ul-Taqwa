export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-800 font-sans">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl border border-slate-200/80 p-8 sm:p-10 text-center transition-all">
        {/* Status Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold tracking-wide uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Frontend Foundation Initialized
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
          Dar-ul-Taqwa — Development Environment Ready
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base text-slate-600 mb-8 leading-relaxed">
          Integrated Orphan School Management System frontend foundation is active. React, Vite, and Tailwind CSS are fully configured and verified.
        </p>

        {/* Tech Stack Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-slate-100">
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 text-center">
            <span className="block text-xs text-slate-400 font-medium">Core</span>
            <span className="text-xs font-semibold text-slate-700">React 19</span>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 text-center">
            <span className="block text-xs text-slate-400 font-medium">Bundler</span>
            <span className="text-xs font-semibold text-slate-700">Vite</span>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 text-center">
            <span className="block text-xs text-slate-400 font-medium">Styling</span>
            <span className="text-xs font-semibold text-slate-700">Tailwind v4</span>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 text-center">
            <span className="block text-xs text-slate-400 font-medium">Language</span>
            <span className="text-xs font-semibold text-slate-700">JS / JSX</span>
          </div>
        </div>
      </div>
    </main>
  )
}
